import { NextRequest, NextResponse } from 'next/server'
import { createErrorFrame, createSuccessFrame, createInfoFrame } from '@/lib/errors'

// Test endpoint that simulates frame behavior without external dependencies
export async function POST(request: NextRequest) {
  try {
    // Validate request method and content type
    const contentType = request.headers.get('content-type')
    if (!contentType || !contentType.includes('application/json')) {
      const imageUrl = createErrorFrame('Invalid content type\\nExpected application/json')
      return NextResponse.json(
        { image: imageUrl, buttons: [] },
        { status: 400 }
      )
    }

    // Parse and validate request body
    let payload: any
    try {
      payload = await request.json()
    } catch (error) {
      const imageUrl = createErrorFrame('Invalid JSON payload')
      return NextResponse.json(
        { image: imageUrl, buttons: [] },
        { status: 400 }
      )
    }

    // Test different scenarios based on payload content
    if (payload.test === 'invalid_payload') {
      const imageUrl = createErrorFrame('Missing required payload fields')
      return NextResponse.json(
        { image: imageUrl, buttons: [] },
        { status: 400 }
      )
    }

    if (payload.test === 'unauthorized') {
      const imageUrl = createErrorFrame('Unauthorized\\nOnly alice or bob can verify this friendship')
      return NextResponse.json(
        { image: imageUrl, buttons: [] },
        { status: 403 }
      )
    }

    if (payload.test === 'already_verified') {
      const imageUrl = createInfoFrame('Already Verified!\\nalice & bob are friends')
      return NextResponse.json({ image: imageUrl, buttons: [] })
    }

    if (payload.test === 'success') {
      const imageUrl = createSuccessFrame('Friendship Verified!\\nalice & bob are friends')
      return NextResponse.json({ image: imageUrl, buttons: [] })
    }

    // Default test response
    const imageUrl = createInfoFrame('Test endpoint working\\nSend different test payloads')
    return NextResponse.json({ image: imageUrl, buttons: [] })

  } catch (error) {

    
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