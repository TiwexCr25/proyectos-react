import type { Resource } from "../types/resource"

interface ResourceCardProps {
  resource: Resource
}

export function ResourceCard({resource}: ResourceCardProps) {

  function formatTag(value: string | number): string {
    if (typeof value === "string"){
      return "es un string"
    }
    return "es un number"
  }

  function numberOf(r: Resource): number | undefined {
    if ("readingMinutes" in r){
      return r.readingMinutes
    }
    if ("durationSeconds" in r){
      return r.durationSeconds
    }
    return undefined
  }

  function renderResource(resource: Resource) {
    switch (resource.kind) {
      case "article":
        return <p>Minutos de lectura: {numberOf(resource)}</p>
      case "video":
        return <p>Segundos de duracion: {numberOf(resource)}</p>
      case "course":
        return <p>Cursos: {resource.lessons.join(", ")}</p>
    }
  }

  return (
    <article>
      <h2>{resource.title}</h2>
      <p>{resource.author.name}</p>
      <p>{resource.level}</p>
      <p>{resource.notes ?? "Sin notas"}</p>
      {resource.author.url && (
        <p>
          Autor: <a href={resource.author.url}>Ver perfil</a>
        </p>
      )}
      {renderResource(resource)}
    </article>
  )
}