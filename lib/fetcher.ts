export default async function fetcher<T = unknown>(
  ...args: Parameters<typeof fetch>
): Promise<T> {
  const res = await fetch(...args)

  return res.json()
}
