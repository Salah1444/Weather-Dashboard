export class OpenMeteoApiError extends Error {
  readonly status: number
  readonly endpoint: string

  constructor(endpoint: string, status: number, statusText: string) {
    super(`Open-Meteo request failed (${status}: ${statusText || 'unknown error'}).`)
    this.name = 'OpenMeteoApiError'
    this.endpoint = endpoint
    this.status = status
  }
}

export async function fetchOpenMeteo<T>(
  endpoint: string,
  params: URLSearchParams,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`${endpoint}?${params.toString()}`, { signal })

  if (!response.ok) {
    throw new OpenMeteoApiError(endpoint, response.status, response.statusText)
  }

  return (await response.json()) as T
}

export function createCoordinateParams(
  latitude: number,
  longitude: number,
): URLSearchParams {
  return new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
  })
}
