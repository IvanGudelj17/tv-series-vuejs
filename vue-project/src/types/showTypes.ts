// src/types/show.ts
export interface Show {
  id: number
  name: string
  genres: string[]
  rating: {
    average: number | null
  },
  summary: string,
  _embedded?: {
    cast: {
      person: {
        id: number
        name: string
      }
      character: {
        name: string
      }
      image: {
        medium: string
        original: string
      } | null
    }[]
  },
  image?: {
    medium: string
    original: string
  }
}
export interface Cast {
  id: number
  person: {
    id: number
    name: string
    gender: string | null
    image: {
      medium: string
      original: string
    } | null
  },
  character: {
    id: number
    name: string
  }
}