export interface FrameActionPayload {
  untrustedData: {
    fid: number
    url: string
    messageHash: string
    timestamp: number
    network: number
    buttonIndex: number
    inputText?: string
    castId?: {
      fid: number
      hash: string
    }
  }
  trustedData: {
    messageBytes: string
  }
}

export interface NeynarValidationResponse {
  valid: boolean
  action: {
    object: string
    interactor: {
      object: string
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
    tapped_button: {
      index: number
    }
    url: string
    cast?: {
      object: string
      hash: string
      thread_hash: string
      parent_hash: string | null
      parent_url: string | null
      root_parent_url: string | null
      parent_author: {
        fid: number | null
      }
      author: {
        object: string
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
      text: string
      timestamp: string
      embeds: any[]
      reactions: {
        likes_count: number
        recasts_count: number
        likes: any[]
        recasts: any[]
      }
      replies: {
        count: number
      }
      mentioned_profiles: any[]
    }
    timestamp: string
  }
}

export interface FriendshipRecord {
  userA_fid: number
  userA_username: string
  userB_fid: number
  userB_username: string
  timestamp: string
}