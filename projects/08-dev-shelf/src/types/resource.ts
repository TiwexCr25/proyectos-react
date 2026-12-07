export type Level = "basico" | "intermedio" | "avanzado"

interface BaseResource {
  id: number
  title: string
  tags: string[]
  level: Level
  favorite: boolean
  notes: string | null
  author: {
    name: string
    url?: string
  }
}

interface Article extends BaseResource {
  kind: "article"
  readingMinutes: number
}

interface Video extends BaseResource {
  kind: "video"
  durationSeconds: number
}

interface Course extends BaseResource {
  kind: "course"
  lessons: string[]
}

interface Podcast extends BaseResource {
  kind: "podcast"
  durationSeconds: number
}

export type Resource = Article | Video | Course | Podcast