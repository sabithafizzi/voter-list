import { Redis } from '@upstash/redis'
const redis = Redis.fromEnv()
export default async function handler(req, res) {
  const t = req.query.t || 'downloads'
  const map = {
    android: ['🤖','Android','8.0+'],
    release: ['🚀','Release','v1.0.0'],
    license: ['⚖️','License','MIT'],
    signed: ['🛡️','Signed','SHA-256'],
    offline: ['📴','Offline','100%'],
    downloads: ['⬇️','Downloads','0']
  }
  let [icon, label, value] = map[t] || map.downloads
  if (t === 'downloads') {
    const c = Number(await redis.get('downloads_count')) || 0
    value = c >= 1000 ? (c/1000).toFixed(1).replace('.0','') + 'k+' : String(c)
  }
  const w1 = 220, w2 = 110, w = w1 + w2, h = 48
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="24" fill="#7A0000"/><rect x="${w1}" width="${w2}" height="${h}" rx="24" fill="#00C853"/><rect x="${w1}" width="24" height="${h}" fill="#00C853"/><text x="30" y="32" font-family="Arial" font-size="22" fill="white">${icon}</text><text x="68" y="32" font-family="Arial" font-size="20" fill="white">${label}</text><text x="${w1 + w2/2}" y="32" font-family="Arial" font-size="20" font-weight="bold" fill="white" text-anchor="middle">${value}</text></svg>`
  res.setHeader('Content-Type', 'image/svg+xml')
  res.setHeader('Cache-Control', 'no-cache')
  res.status(200).send(svg)
}
