'use client'

import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { curatedTracks, fetchItunesTracks, type NowPlayingTrack } from '@/lib/spotify'

export function SpotifyPlayer() {
  const [tracks, setTracks] = useState<NowPlayingTrack[]>(curatedTracks)
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [notice, setNotice] = useState('')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const track = tracks[trackIndex] || curatedTracks[0]

  useEffect(() => {
    let cancelled = false
    fetchItunesTracks()
      .then((nextTracks) => {
        if (!cancelled) setTracks(nextTracks)
      })
      .catch(() => undefined)

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.pause()
    audio.currentTime = 0
    setIsPlaying(false)
    setCurrentTime(0)
    setNotice('')

    const updateProgress = () => {
      setCurrentTime(Math.min(audio.currentTime, 30))
      if (audio.currentTime < 30) return
      audio.pause()
      audio.currentTime = 0
      setCurrentTime(0)
      setIsPlaying(false)
    }
    const stop = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', updateProgress)
    audio.addEventListener('ended', stop)
    audio.addEventListener('pause', stop)
    return () => {
      audio.removeEventListener('timeupdate', updateProgress)
      audio.removeEventListener('ended', stop)
      audio.removeEventListener('pause', stop)
    }
  }, [track.previewUrl])

  async function togglePreview() {
    setNotice('')
    const audio = audioRef.current
    if (!track.previewUrl || !audio) {
      setNotice('Preview unavailable for this track.')
      return
    }

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
    } catch {
      setNotice('This preview could not be played in the current browser.')
    }
  }

  function nextTrack() {
    setTrackIndex((index) => (index + 1) % tracks.length)
  }

  function seek(event: ChangeEvent<HTMLInputElement>) {
    const nextTime = Number(event.target.value)
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  return (
    <section className="player" aria-label="Spotify on repeat player">
      <div className="player__identity">
        <span className="player__label">On repeat</span>
        <span className="player__signal" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="player__track">
        <img src={track.albumArt} alt={`${track.album} cover`} width="52" height="52" />
        <div>
          <p className="player__title">{track.title}</p>
          <p className="player__artist">
            {track.artist} <span>· {track.album}</span>
          </p>
        </div>
      </div>
      <div className="player__controls">
        <button type="button" className="player__button" onClick={togglePreview}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button type="button" className="player__button player__button--next" onClick={nextTrack}>
          Next track <span aria-hidden>↗</span>
        </button>
      </div>
      <div className="player__progress-row">
        <input
          className="player__progress"
          type="range"
          min="0"
          max="30"
          step="0.1"
          value={currentTime}
          onChange={seek}
          disabled={!track.previewUrl}
          aria-label="Preview progress"
        />
        <span>{`0:${String(Math.floor(currentTime)).padStart(2, '0')} / 0:30`}</span>
      </div>
      {notice ? <p className="player__notice">{notice}</p> : null}
      <audio ref={audioRef} src={track.previewUrl} preload="none" />
    </section>
  )
}
