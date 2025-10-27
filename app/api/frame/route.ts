import { NextRequest, NextResponse } from 'next/server'
import { validateFrameAction, extractUserInfo } from '@/lib/neynar'
import { redis, generateFriendshipKey } from '@/lib/redis'
import { resolveUsernamesToFids } from '@/lib/username-resolver'
import { FrameActionPayload, FriendshipRecord } from '@/lib/types'
import { 
  FrameError, 
  ValidationError, 
  AuthenticationError, 
  AuthorizationError,
  createErrorFrame,
  createSuccessFrame,
  createInfoFrame
} from '@/lib/errors'
import { validateEnv } from '@/lib/env'
import { Ratelimit } from '@upstash/ratelimit'

// Validate environment variables on module load (skip during build)
// Skip validation if we're in build mode or if environment variables contain placeholders
const shouldSkipValidation = process.env.NODE_ENV === 'production' && !process.env.VERCEL_ENV ||
  !process.env.NEYNAR_API_KEY || 
  process.env.NEYNAR_API_KEY.includes('your_') ||
  process.env.NEYNAR_API_KEY.includes('_here')

validateEnv(shouldSkipValidation)

// Initialize rate limiter using existing redis instance (skip during build)
const ratelimit = redis ? new Ratelimit({
  redis: redis,
  limiter: Ratelimit.slidingWindow(5, '10 s'), // 5 requests per 10 seconds
}) : null

export async function POST(request: NextRequest) {
  try {
    // Rate limiting (skip during build time)
    if (ratelimit) {
      const ip = request.ip || request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'anonymous'
      const { success } = await ratelimit.limit(`frame_${ip}`)
      
      if (!success) {
        const errorImageUrl = createErrorFrame('Rate limit exceeded\\nPlease try again later')
        return NextResponse.json({
          image: errorImageUrl,
          buttons: []
        }, { status: 429 })
      }
    }

    // Validate request method and content type
    const contentType = request.headers.get('content-type')
    if (!contentType || !contentType.includes('application/json')) {
      throw new ValidationError('Invalid content type. Expected application/json')
    }

    // Parse and validate request body
    let payload: FrameActionPayload
    try {
      payload = await request.json()
    } catch (error) {
      throw new ValidationError('Invalid JSON payload')
    }

    // Validate required payload structure
    if (!payload.untrustedData || !payload.trustedData) {
      throw new ValidationError('Missing required payload fields')
    }

    if (!payload.untrustedData.fid || !payload.trustedData.messageBytes) {
      throw new ValidationError('Missing required untrustedData or trustedData fields')
    }

    // Extract URL parameters to get the friendship pair
    const url = new URL(payload.untrustedData.url)
    const userA = url.searchParams.get('userA')
    const userB = url.searchParams.get('userB')

    if (!userA || !userB) {
      throw new ValidationError('Missing userA or userB parameters in frame URL')
    }

    // Validate the frame action with Neynar
    let validationResponse
    try {
      validationResponse = await validateFrameAction(payload)
    } catch (error) {
      
      throw new AuthenticationError('Failed to validate frame signature')
    }

    if (!validationResponse.valid) {
      throw new AuthenticationError('Invalid frame signature')
    }

    // Extract user information from validated response
    const clickingUser = extractUserInfo(validationResponse)

    // Resolve usernames to FIDs
    const cleanUserA = decodeURIComponent(userA).toLowerCase()
    const cleanUserB = decodeURIComponent(userB).toLowerCase()
    
    const { userA: userAData, userB: userBData } = await resolveUsernamesToFids(cleanUserA, cleanUserB)
    
    if (!userAData || !userBData) {
      const missingUsers = []
      if (!userAData) missingUsers.push(cleanUserA)
      if (!userBData) missingUsers.push(cleanUserB)
      
      const imageUrl = createErrorFrame(`User(s) not found: ${missingUsers.join(', ')}`)
      return NextResponse.json({ image: imageUrl, buttons: [] })
    }

    // Check if the clicking user is one of the intended users
    const clickingUsername = clickingUser.username.toLowerCase()

    if (clickingUsername !== cleanUserA && clickingUsername !== cleanUserB) {
      // Return frame indicating unauthorized user
      const imageUrl = createErrorFrame(`Unauthorized\\nOnly ${userAData.username} or ${userBData.username} can verify this friendship`)
      return NextResponse.json({ image: imageUrl, buttons: [] })
    }

    // Determine the other user's information
    const isUserA = clickingUsername === cleanUserA
    const otherUser = isUserA ? userBData : userAData
    
    // Generate friendship key
    const friendshipKey = generateFriendshipKey(clickingUser.fid, otherUser.fid)

    // Check if friendship already exists
    const existingFriendship = await redis.get(friendshipKey)
    
    if (existingFriendship) {
      // Return frame indicating friendship already verified
      const imageUrl = createInfoFrame(`Already Verified!\\n${userAData.username} & ${userBData.username} are friends`)
      return NextResponse.json({ image: imageUrl, buttons: [] })
    }

    // Store the friendship verification
    const friendshipRecord: FriendshipRecord = {
      userA_fid: Math.min(clickingUser.fid, otherUser.fid),
      userA_username: clickingUser.fid < otherUser.fid ? clickingUser.username : otherUser.username,
      userB_fid: Math.max(clickingUser.fid, otherUser.fid),
      userB_username: clickingUser.fid > otherUser.fid ? clickingUser.username : otherUser.username,
      timestamp: new Date().toISOString(),
    }

    await redis.set(friendshipKey, JSON.stringify(friendshipRecord))

    // Return success frame
    const imageUrl = createSuccessFrame(`Friendship Verified!\\n${userAData.username} & ${userBData.username} are friends`)
    
    return NextResponse.json({
      image: imageUrl,
      buttons: [],
    })

  } catch (error) {

    
    if (error instanceof FrameError) {
      const errorImageUrl = createErrorFrame(error.userMessage || 'Verification failed')
      return NextResponse.json({
        image: errorImageUrl,
        buttons: []
      }, { status: error.statusCode })
    }
    
    const errorImageUrl = createErrorFrame('Internal server error')
    return NextResponse.json({
      image: errorImageUrl,
      buttons: []
    }, { status: 500 })
  }
}

export async function GET() {
  const imageUrl = createErrorFrame('Method not allowed\\nUse POST for frame actions')
  return NextResponse.json(
    { image: imageUrl, buttons: [] },
    { status: 405 }
  )
}