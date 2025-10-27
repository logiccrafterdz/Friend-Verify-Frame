/**
 * Environment variable validation for Friend Verify Frame
 * Ensures all required environment variables are present at runtime
 */

const REQUIRED_ENV_VARS = [
  'NEYNAR_API_KEY',
  'UPSTASH_REDIS_REST_URL', 
  'UPSTASH_REDIS_REST_TOKEN'
] as const

type RequiredEnvVar = typeof REQUIRED_ENV_VARS[number]

/**
 * Validates that all required environment variables are present
 * @param skipValidation - Skip validation during build time
 * @throws {Error} If any required environment variables are missing
 */
export const validateEnv = (skipValidation = false): void => {
  // Skip validation during build time when environment variables contain placeholders
  if (skipValidation || process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV === undefined) {
    return
  }
  
  const missing: RequiredEnvVar[] = []
  
  for (const envVar of REQUIRED_ENV_VARS) {
    const value = process.env[envVar]
    if (!value || value.trim() === '' || value.includes('your_') || value.includes('_here')) {
      missing.push(envVar)
    }
  }
  
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}\n` +
      'Please copy .env.example to .env.local and fill in your values.'
    )
  }
}

/**
 * Gets a validated environment variable
 * @param key - The environment variable key
 * @returns The environment variable value
 * @throws {Error} If the environment variable is not set
 */
export const getEnvVar = (key: RequiredEnvVar): string => {
  const value = process.env[key]
  if (!value || value.trim() === '') {
    throw new Error(`Environment variable ${key} is not set`)
  }
  return value
}