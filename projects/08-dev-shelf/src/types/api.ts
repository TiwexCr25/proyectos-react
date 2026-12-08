export type ApiError =
  | { type: "network"; message: string }
  | { type: "http"; status: number }
  | { type: "parse"; message: string }
  | { type: "validation"; message: string };

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: ApiError };