import { BASE_PATH } from "@/lib/site";

export function withBasePath(path: string): string {
  if (!path) return BASE_PATH;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith(BASE_PATH)) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
