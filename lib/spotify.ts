export type NowPlayingTrack = {
  title: string
  artist: string
  album: string
  albumArt: string
  previewUrl?: string
  source: 'itunes' | 'curated'
}

const ITUNES_ENDPOINT = 'https://itunes.apple.com/search'

const curatedQueries = [
  'Brian Eno An Ending Ascent',
  'Nils Frahm Says',
  'Aphex Twin Avril 14th',
]

export const curatedTracks: NowPlayingTrack[] = [
  {
    title: 'An Ending (Ascent)',
    artist: 'Brian Eno',
    album: 'Apollo',
    albumArt: '/album-art.svg',
    source: 'curated',
  },
  {
    title: 'Says',
    artist: 'Nils Frahm',
    album: 'Spaces',
    albumArt: '/album-art.svg',
    source: 'curated',
  },
  {
    title: 'Avril 14th',
    artist: 'Aphex Twin',
    album: 'drukqs',
    albumArt: '/album-art.svg',
    source: 'curated',
  },
]

export const curatedTrack = curatedTracks[0]

type ItunesResponse = {
  results?: Array<{
    trackName?: string
    artistName?: string
    collectionName?: string
    artworkUrl100?: string
    previewUrl?: string
  }>
}

async function fetchItunesTrack(term: string): Promise<NowPlayingTrack | null> {
  const params = new URLSearchParams({
    term,
    entity: 'song',
    country: 'CA',
    limit: '1',
  })

  const response = await fetch(`${ITUNES_ENDPOINT}?${params.toString()}`)
  if (!response.ok) return null

  const data = (await response.json()) as ItunesResponse
  const result = data.results?.[0]
  if (!result?.trackName || !result.artistName) return null

  return {
    title: result.trackName,
    artist: result.artistName,
    album: result.collectionName || 'On repeat',
    albumArt: result.artworkUrl100?.replace('100x100', '600x600') || curatedTrack.albumArt,
    previewUrl: result.previewUrl,
    source: 'itunes',
  }
}

export async function fetchItunesTracks(): Promise<NowPlayingTrack[]> {
  return Promise.all(
    curatedQueries.map(async (query, index) => {
      try {
        return (await fetchItunesTrack(query)) || curatedTracks[index]
      } catch {
        return curatedTracks[index]
      }
    }),
  )
}
