import type {Resource} from './resource.ts'

const testResource: Resource = {
  id: 1,
  title: "Narrowing en la práctica",
  tags: ["typescript"],
  level: "avanzado",
  favorite: true,
  notes: null,
  author: {
    name: "Ana"
  },
  kind: "article",
  readingMinutes: 8
}

console.log(testResource)