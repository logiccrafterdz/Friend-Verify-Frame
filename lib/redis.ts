import { Redis } from '@upstash/redis'

// Skip Redis initialization during build time with placeholder values
const isPlaceholder = (value: string | undefined) => 
  !value || value.includes('your_') || value.includes('_here')

if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
  throw new Error('Missing Upstash Redis environment variables')
}

// Only initialize Redis if we have real values (not placeholders)
export const redis = isPlaceholder(process.env.UPSTASH_REDIS_REST_URL) || 
                     isPlaceholder(process.env.UPSTASH_REDIS_REST_TOKEN)
  ? null as any // Placeholder for build time
  : new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })

export function generateFriendshipKey(fidA: number, fidB: number): string {
  // Always use the smaller FID first to ensure consistent keys
  const minFid = Math.min(fidA, fidB)
  const maxFid = Math.max(fidA, fidB)
  return `friendship:${minFid}-${maxFid}`
}