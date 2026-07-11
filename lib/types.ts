export type FrontMatter = {
  title: string
  summary: string
  image: string
  publishedAt: string
  slug: string
  by?: string
  readingTime: { text: string }
  wordCount: number
  date?: string
}

export type Project = {
  title: string
  description: string
  image: string
  tech: string[]
  githublink: string
  livelink: string
}

export type NowPlayingSong = {
  isPlaying: boolean
  title?: string
  artist?: string
  album?: string
  albumImageUrl?: string
  songUrl?: string
}
