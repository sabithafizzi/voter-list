import { Redis } from '@upstash/redis'
const redis = Redis.fromEnv()
export default async function handler(req, res) {
  const day = new Date().toISOString().slice(0,10)
  await redis.hincrby('views_by_day', day, 1)
  await redis.incr('views_total')
  const total = Number(await redis.get('views_total')) || 0
  res.setHeader('Access-Control-Allow-Origin','*')
  res.status(200).json({ total })
}
