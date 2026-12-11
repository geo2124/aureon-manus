import { useEffect, useState } from 'react'

export type MediaManifest = {
  robot: string | null
  introVideo: string | null
  introPoster: string | null
  podcastHost: string | null
  stills: string[]
}

const emptyManifest: MediaManifest = {
  robot: null,
  introVideo: null,
  introPoster: null,
  podcastHost: null,
  stills: [],
}

export function useMediaManifest() {
  const [manifest, setManifest] = useState<MediaManifest>(emptyManifest)

  useEffect(() => {
    let active = true
    fetch('/media/manifest.json', { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : emptyManifest))
      .then((data: Partial<MediaManifest>) => {
        if (!active) return
        setManifest({
          robot: typeof data.robot === 'string' ? data.robot : null,
          introVideo: typeof data.introVideo === 'string' ? data.introVideo : null,
          introPoster: typeof data.introPoster === 'string' ? data.introPoster : null,
          podcastHost: typeof data.podcastHost === 'string' ? data.podcastHost : null,
          stills: Array.isArray(data.stills)
            ? data.stills.filter((item): item is string => typeof item === 'string')
            : [],
        })
      })
      .catch(() => {
        if (active) setManifest(emptyManifest)
      })

    return () => {
      active = false
    }
  }, [])

  return manifest
}
