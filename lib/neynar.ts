import axios from 'axios'
import { FrameActionPayload, NeynarValidationResponse } from './types'

if (!process.env.NEYNAR_API_KEY) {
  throw new Error('Missing NEYNAR_API_KEY environment variable')
}

const NEYNAR_API_BASE = 'https://api.neynar.com/v2'

export async function validateFrameAction(payload: FrameActionPayload): Promise<NeynarValidationResponse> {
  try {
    const response = await axios.post(
      `${NEYNAR_API_BASE}/farcaster/frame/validate`,
      payload,
      {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'api_key': process.env.NEYNAR_API_KEY,
        },
      }
    )

    return response.data
  } catch (error) {

    throw new Error('Failed to validate frame action')
  }
}

export function extractUserInfo(validationResponse: NeynarValidationResponse) {
  if (!validationResponse.valid) {
    throw new Error('Invalid frame action')
  }

  const interactor = validationResponse.action.interactor
  return {
    fid: interactor.fid,
    username: interactor.username,
    displayName: interactor.display_name,
    pfpUrl: interactor.pfp_url,
  }
}