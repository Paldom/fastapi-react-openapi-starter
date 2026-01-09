// @ts-nocheck
import { beforeEach, describe, expect, it, vi } from 'vitest'

// Mock axios before importing client
vi.mock('axios', () => {
  const mockRequest = vi.fn()
  return {
    default: {
      create: vi.fn(() => ({
        request: mockRequest,
        interceptors: {
          request: {
            use: vi.fn((callback) => {
              // Store callback for testing
              ;(globalThis as Record<string, unknown>).__axiosRequestInterceptor = callback
            }),
          },
        },
      })),
    },
    __mockRequest: mockRequest,
  }
})

describe('API client', () => {
  beforeEach(() => {
    vi.resetModules()
    localStorage.clear()
    // Reset environment variable mock
    vi.stubEnv('VITE_API_BASE_URL', '')
  })

  it('creates axios instance with default config', async () => {
    const axios = await import('axios')
    await import('./client')

    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(axios.default.create).toHaveBeenCalledWith(
      expect.objectContaining({
        baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
        timeout: 10000,
      })
    )
  })

  it('customInstance makes request and returns data', async () => {
    const mockData = { id: 1, name: 'Test' }
    const axios = (await import('axios')) as unknown as {
      default: { create: ReturnType<typeof vi.fn> }
      __mockRequest: ReturnType<typeof vi.fn>
    }

    axios.__mockRequest.mockResolvedValueOnce({ data: mockData })

    const { customInstance } = await import('./client')
    const result = await customInstance({ url: '/test', method: 'GET' })

    expect(result).toEqual(mockData)
    expect(axios.__mockRequest).toHaveBeenCalledWith({ url: '/test', method: 'GET' })
  })

  it('adds auth token from localStorage to requests', async () => {
    await import('./client')

    const interceptor = (globalThis as Record<string, unknown>).__axiosRequestInterceptor as (
      config: { headers: Record<string, string> }
    ) => { headers: Record<string, string> }

    localStorage.setItem('authToken', 'test-token')
    const config = { headers: {} as Record<string, string> }
    const result = interceptor(config)

    expect(result.headers.Authorization).toBe('Bearer test-token')
  })

  it('does not add auth header when no token exists', async () => {
    await import('./client')

    const interceptor = (globalThis as Record<string, unknown>).__axiosRequestInterceptor as (
      config: { headers: Record<string, string> }
    ) => { headers: Record<string, string> }

    const config = { headers: {} as Record<string, string> }
    const result = interceptor(config)

    expect(result.headers.Authorization).toBeUndefined()
  })
})
