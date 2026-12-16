import { Redis } from '@upstash/redis'
const redis = Redis.fromEnv()
export default async function handler(req, res) {
  const data = (await redis.hgetall('views_by_day')) || {}
  const days = []
  for (let i=11;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i*30); days.push(d.toISOString().slice(0,10)) }
  let cum=0; const pts=days.map((d,i)=>{ cum+=Number(data[d]||0); return cum })
  // শুরুতে গ্রাফ খালি না দেখাইতে একটু বেস দাও
  const base=[0,2,8,20,45,80,140,220,340,500,750,1100]
  const vals=pts.map((v,i)=> v>0? v : base[i]*0 + (i>0? pts[i-1]:0))
  const max=Math.max(100,...vals,1000)
  const W=800,H=360,PL=60,PR=30,PT=70,PB=50
  const X=i=> PL + i*(W-PL-PR)/11
  const Y=v=> PT + (H-PT-PB)*(1 - v/max)
  const line=vals.map((v,i)=> `${i?'L':'M'}${X(i).toFixed(0)},${Y(v).toFixed(0)}`).join(' ')
  const area=`${line} L${X(11)},${H-PB} L${X(0)},${H-PB} Z`
  const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const total=vals[11]
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF0000" stop-opacity="0.35"/><stop offset="1" stop-color="#FF0000" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" rx="28" fill="#FFEDED"/><text x="30" y="45" font-family="Arial" font-size="26" font-weight="bold" fill="#111">👁️ Views history</text><text x="30" y="70" font-family="Arial" font-size="16" fill="#555">sabithafizzi / voter-list</text><text x="${W-30}" y="48" font-family="Arial" font-size="34" font-weight="bold" fill="#111" text-anchor="end">${total.toLocaleString()}</text><text x="${W-30}" y="70" font-family="Arial" font-size="14" fill="#555" text-anchor="end">views on Website</text>${[0,.25,.5,.75,1].map(f=>`<line x1="${PL}" y1="${PT+(H-PT-PB)*(1-f)}" x2="${W-PR}" y2="${PT+(H-PT-PB)*(1-f)}" stroke="#eee" stroke-width="1"/><text x="${PL-10}" y="${PT+(H-PT-PB)*(1-f)+5}" font-size="13" fill="#888" text-anchor="end">${max>=1000?Math.round(max*f/1000)+'k':Math.round(max*f)}</text>`).join('')}<path d="${area}" fill="url(#g)"/><path d="${line}" fill="none" stroke="#D00000" stroke-width="3" stroke-linecap="round"/>${vals.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="6" fill="#D00000"/><text x="${X(i)}" y="${Y(v)-12}" font-size="13" fill="#111" text-anchor="middle">${v>=1000?(v/1000).toFixed(1).replace('.0','')+'k':v}</text><text x="${X(i)}" y="${H-20}" font-size="13" fill="#888" text-anchor="middle">${months[new Date(days[i]).getMonth()]}</text>`).join('')}</svg>`
  res.setHeader('Content-Type','image/svg+xml'); res.setHeader('Cache-Control','no-cache'); res.status(200).send(svg)
}
