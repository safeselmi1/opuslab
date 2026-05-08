export function isFileLink(url: string): "file" | "link" {
  return /\.[a-zA-Z0-9]+$/.test(new URL(url).pathname) ? "file" : "link"
}
