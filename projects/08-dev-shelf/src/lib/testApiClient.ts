import { getJson } from "./apiClient";
import { isResourceList } from "./guards";
import type { Resource } from "../types/resource";

const httpError = await getJson<Resource[]>(
  "/fake",
  isResourceList,
  async () => new Response("", { status: 404 })
);

const parseError = await getJson<Resource[]>(
  "/fake",
  isResourceList,
  async () => new Response("", { status: 200 })
);

const validationError = await getJson<Resource[]>(
  "/fake",
  isResourceList,
  async () => new Response(
    JSON.stringify({ hello: "world" }),
    { status: 200 }
  )
);

const networkError = await getJson<Resource[]>(
  "/fake",
  isResourceList,
  async () => {
    throw new Error("Conexión rechazada");
  }
);
