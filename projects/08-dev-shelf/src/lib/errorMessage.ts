import type { ApiError } from "../types/api";

function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${value}`);
}

export function errorMessage(error: ApiError): string {
  switch (error.type) {
    case "network":
      return "No se pudo conectar con el servidor"
    case "http":
      return `Error HTTP: ${error.status}`
    case "parse":
      return "La respuesta del servidor no es JSON valido"
    case "validation":
      return "Los datos recibidos tienen una estructura invalida"
    default:
      return assertNever(error);
  }
}