import type { ApiResult } from "../types/api";

export async function getJson<T>(
  url: string,
  guard: (value: unknown) => value is T,
  fetcher: typeof fetch = fetch,
): Promise<ApiResult<T>> {
  let data: unknown
  try {
    const res = await fetcher(url)
    if (!res.ok) return {
      ok: false,
      error: {
        type: "http",
        status: res.status
      }
    }
    try {
      data = await res.json()
      if (!guard(data)) return {
        ok: false,
        error: {
          type: "validation",
          message: "recurso invalido"
        }
      }
      return {
        ok: true,
        data: data
      }
    } catch (_) {
      return {
        ok: false,
        error: {
          type: "parse",
          message: "Json invalido"
        }
      }
    }
  } catch (error) {
    return {
      ok: false,
      error: {
        type: "network",
        message: error instanceof Error
          ? error.message
          : "Error de conexión"
      }
    }
  }
}