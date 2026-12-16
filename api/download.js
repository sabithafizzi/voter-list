import { Redis } from '@upstash/redis'
const redis = Redis.fromEnv()
export default async function handler(req, res) {
  await redis.incr('downloads_count')
  res.redirect(302, '/app-release.apk')
}
export const config = { runtime: 'edge' }
