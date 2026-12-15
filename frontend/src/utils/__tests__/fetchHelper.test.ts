import { fetchHelper } from '../fetchHelper'

describe('fetchHelper', () => {
  const originalFetch = global.fetch

  afterEach(() => {
    global.fetch = originalFetch
    jest.restoreAllMocks()
  })

  it('performs a GET request with default JSON Content-Type and returns parsed JSON', async () => {
    const mockData = { success: true, data: { id: '123' } }
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue(mockData),
    } as unknown as Response)

    const result = await fetchHelper<typeof mockData>('/api/v1/test')

    expect(global.fetch).toHaveBeenCalledWith('/api/v1/test', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      signal: undefined,
    })
    expect(result).toEqual(mockData)
  })

  it('serializes body for POST requests', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({ ok: true }),
    } as unknown as Response)

    await fetchHelper('/api/v1/submit', {
      method: 'POST',
      body: { concept: 'Transformers' },
      headers: { 'X-Trace-Id': 'abc' },
    })

    expect(global.fetch).toHaveBeenCalledWith('/api/v1/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Trace-Id': 'abc',
      },
      body: JSON.stringify({ concept: 'Transformers' }),
      signal: undefined,
    })
  })

  it('throws server error message from JSON when response is not ok', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 400,
      json: jest.fn().mockResolvedValue({ error: 'Invalid prompt' }),
    } as unknown as Response)

    await expect(fetchHelper('/api/v1/fail')).rejects.toThrow('Invalid prompt')
  })

  it('falls back to HTTP status error when error body is not valid JSON', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 502,
      json: jest.fn().mockRejectedValue(new SyntaxError('Unexpected token')),
    } as unknown as Response)

    await expect(fetchHelper('/api/v1/bad-gateway')).rejects.toThrow(
      'HTTP error! status: 502',
    )
  })
})
