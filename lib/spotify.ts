export type NowPlayingTrack = {
  title: string
  artist: string
  album: string
  albumArt: string
  previewUrl?: string
  source: 'last.fm' | 'curated'
}

export const curatedTrack: NowPlayingTrack = {
  title: 'An Ending (Ascent)',
  artist: 'Brian Eno',
  album: 'Apollo',
  albumArt: '/album-art.svg',
  previewUrl: process.env.NEXT_PUBLIC_FALLBACK_PREVIEW_URL,
  source: 'curated',
}

const LASTFM_ENDPOINT = 'https://ws.audioscrobbler.com/2.0/'

type LastFmResponse = {
  recenttracks?: {
    track?: Array<{
      name?: string
      artist?: { '#text'?: string }
      album?: { '#text'?: string }
      image?: Array<{ '#text'?: string; size?: string }>
      url?: string
    }>
  }
}

export async function fetchRecentTrack(
  username: string,
  apiKey: string,
): Promise<NowPlayingTrack | null> {
  const params = new URLSearchParams({
    method: 'user.getrecenttracks',
    user: username,
    api_key: apiKey,
    format: 'json',
    limit: '1',
  })

  const response = await fetch(`${LASTFM_ENDPOINT}?${params.toString()}`, {
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) return null

  const data = (await response.json()) as LastFmResponse
  const track = data.recenttracks?.track?.[0]
  if (!track?.name || !track.artist?.['#text']) return null

  const albumArt =
    track.image?.find((image) => image.size === 'extralarge')?.['#text'] ||
    track.image?.find((image) => image.size === 'large')?.['#text'] ||
    curatedTrack.albumArt

  return {
    title: track.name,
    artist: track.artist['#text'],
    album: track.album?.['#text'] || 'Recent scrobble',
    albumArt,
    source: 'last.fm',
  }
}
