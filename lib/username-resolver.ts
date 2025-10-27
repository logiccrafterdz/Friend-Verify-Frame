import axios from 'axios'

if (!process.env.NEYNAR_API_KEY) {
  throw new Error('Missing NEYNAR_API_KEY environment variable')
}

const NEYNAR_API_BASE = 'https://api.neynar.com/v2'

interface UserByUsernameResponse {
  result: {
    user: {
      fid: number
      username: string
      display_name: string
      pfp_url: string
      profile: {
        bio: {
          text: string
        }
      }
      follower_count: number
      following_count: number
      verifications: string[]
      verified_addresses: {
        eth_addresses: string[]
        sol_addresses: string[]
      }
      active_status: string
      power_badge: boolean
    }
  }
}

export async function getUserByUsername(username: string): Promise<{ fid: number; username: string } | null> {
  try {
    const response = await axios.get(
      `${NEYNAR_API_BASE}/farcaster/user/by_username`,
      {
        params: { username: username.replace('@', '') },
        headers: {
          'Accept': 'application/json',
          'api_key': process.env.NEYNAR_API_KEY,
        },
      }
    )

    const data: UserByUsernameResponse = response.data
    return {
      fid: data.result.user.fid,
      username: data.result.user.username,
    }
  } catch (error) {
    
    return null
  }
}

export async function resolveUsernamesToFids(userA: string, userB: string): Promise<{
  userA: { fid: number; username: string } | null
  userB: { fid: number; username: string } | null
}> {
  const [userAData, userBData] = await Promise.all([
    getUserByUsername(userA),
    getUserByUsername(userB),
  ])

  return {
    userA: userAData,
    userB: userBData,
  }
}