'use client'

import { useEffect, useRef, useState } from 'react'
import { curatedTrack, fetchRecentTrack, type NowPlayingTrack } from '@/lib/spotify'

export function SpotifyPlayer() {
  const [track, setTrack] = useState<NowPlayingTrack>(curatedTrack)
  const [isPlaying, setIsPlaying] = useState(false)
  const [notice, setNotice] = useState('')
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const username = process.env.NEXT_PUBLIC_LASTFM_USER
    const apiKey = process.env.NEXT_PUBLIC_LASTFM_API_KEY
    if (!username || !apiKey) return

    let cancelled = false
    fetchRecentTrack(username, apiKey)
      .then((recent) => {
        if (recent && !cancelled) setTrack(recent)
      })
      .catch(() => undefined)

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const stop = () => setIsPlaying(false)
    const stopAtThirtySeconds = () => {
      if (audio.currentTime < 30) return
      audio.pause()
      audio.currentTime = 0
      setIsPlaying(false)
    }

    audio.addEventListener('ended', stop)
    audio.addEventListener('pause', stop)
    audio.addEventListener('timeupdate', stopAtThirtySeconds)
    return () => {
      audio.removeEventListener('ended', stop)
      audio.removeEventListener('pause', stop)
      audio.removeEventListener('timeupdate', stopAtThirtySeconds)
    }
  }, [track.previewUrl])

  async function togglePreview() {
    setNotice('')
    const audio = audioRef.current
    if (!track.previewUrl || !audio) {
      setNotice('Add a public preview URL to enable the 30s clip.')
      return
    }

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    audio.currentTime = 0
    try {
      await audio.play()
      setIsPlaying(true)
    } catch {
      setNotice('This preview could not be played in the current browser.')
    }
  }

  return (
    <section className="player" aria-label="Now playing">
      <div className="player__label">
        <span>Now playing / on repeat</span>
        <span className="player__signal" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="player__track">
        <img src={track.albumArt} alt="" width="56" height="56" />
        <div>
          <p className="player__title">{track.title}</p>
          <p className="player__artist">
            {track.artist} <span>· {track.album}</span>
          </p>
        </div>
      </div>
      <button type="button" className="player__toggle" onClick={togglePreview}>
        {isPlaying ? 'Pause 30s preview' : 'Play 30s preview'}
      </button>
      {notice ? <p className="player__notice">{notice}</p> : null}
      <audio ref={audioRef} src={track.previewUrl} preload="none" />
    </section>
  )
}
