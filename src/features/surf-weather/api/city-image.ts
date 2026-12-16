interface CityImageLocation {
  name: string
  country: string
}

interface WikipediaPage {
  thumbnail?: {
    source?: string
  }
}

interface WikipediaImageResponse {
  query?: {
    pages?: Record<string, WikipediaPage>
  }
}

const WIKIPEDIA_API_ENDPOINT = 'https://en.wikipedia.org/w/api.php'

export async function getCityImage(
  { name, country }: CityImageLocation,
  signal: AbortSignal,
): Promise<string | null> {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `${name} ${country}`,
    gsrlimit: '1',
    prop: 'pageimages',
    piprop: 'thumbnail',
    pithumbsize: '1600',
    format: 'json',
    origin: '*',
  })

  const response = await fetch(`${WIKIPEDIA_API_ENDPOINT}?${params.toString()}`, {
    signal,
  })

  if (!response.ok) {
    throw new Error(`Wikipedia image request failed (${response.status}).`)
  }

  const data = (await response.json()) as WikipediaImageResponse
  const pages = data.query?.pages

  if (!pages) return null

  return Object.values(pages)[0]?.thumbnail?.source ?? null
}
