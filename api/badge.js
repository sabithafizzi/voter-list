import { Redis } from '@upstash/redis'
const redis = Redis.fromEnv()
export default async function handler(req, res) {
  const count = Number(await redis.get('downloads_count')) || 0
  const text = count >= 1000 ? (count/1000).toFixed(1).replace('.0','') + 'k' : String(count)
  const w1 = 105, w2 = 55
  const w = w1 + w2
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="28"><rect width="${w}" height="28" rx="14" fill="#7A0000"/><rect x="${w1}" width="${w2}" height="28" rx="14" fill="#00A651"/><rect x="${w1}" width="20" height="28" fill="#00A651"/><text x="${w1/2}" y="19" font-family="Arial" font-size="13" fill="white" text-anchor="middle">Downloads</text><text x="${w1 + w2/2}" y="19" font-family="Arial" font-size="13" font-weight="bold" fill="white" text-anchor="middle">${text}</text></svg>`
  res.setHeader('Content-Type', 'image/svg+xml')
  res.setHeader('Cache-Control', 'no-cache, no-store')
  res.status(200).send(svg)
}
