export class FrameError extends Error {
  constructor(
    message: string,
    public statusCode: number = 400,
    public userMessage?: string
  ) {
    super(message)
    this.name = 'FrameError'
  }
}

export class ValidationError extends FrameError {
  constructor(message: string, userMessage?: string) {
    super(message, 400, userMessage)
    this.name = 'ValidationError'
  }
}

export class AuthenticationError extends FrameError {
  constructor(message: string, userMessage?: string) {
    super(message, 401, userMessage)
    this.name = 'AuthenticationError'
  }
}

export class AuthorizationError extends FrameError {
  constructor(message: string, userMessage?: string) {
    super(message, 403, userMessage)
    this.name = 'AuthorizationError'
  }
}

export class StorageError extends FrameError {
  constructor(message: string, userMessage?: string) {
    super(message, 500, userMessage)
    this.name = 'StorageError'
  }
}

export function createErrorFrame(message: string, backgroundColor: string = 'ef4444'): string {
  const encodedMessage = encodeURIComponent(`❌ ${message}`)
  return `https://placehold.co/600x315/${backgroundColor}/ffffff/png?text=${encodedMessage}`
}

export function createSuccessFrame(message: string): string {
  const encodedMessage = encodeURIComponent(`✅ ${message}`)
  return `https://placehold.co/600x315/22c55e/ffffff/png?text=${encodedMessage}`
}

export function createInfoFrame(message: string): string {
  const encodedMessage = encodeURIComponent(`ℹ️ ${message}`)
  return `https://placehold.co/600x315/3b82f6/ffffff/png?text=${encodedMessage}`
}