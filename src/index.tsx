import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { renderHomePage } from './routes/home'
import { renderTalentsPage } from './routes/talents'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './' }))

// ===== ROUTES =====
app.get('/', (c) => c.html(renderHomePage()))

app.get('/talents', (c) => c.html(renderTalentsPage()))

// ===== API: Live Status =====
const CHANNELS: Record<string, { twitch?: string; tiktok?: string }> = {
  'virokxy':         { twitch: 'viroxynha',  tiktok: 'virokzynha' },
  'jurakoto-juju':   {                        tiktok: 'jurakoto'   },
  'mora-nightshade': {},
  'carver-grimwick': {},
  'thorn-everbloom': {},
  'hex-dollmaker':   {},
  'sable-lunaris':   {},
  'vex-mirrorborn':  {},
}

let liveCache: { data: Record<string, boolean>; ts: number } | null = null
const CACHE_TTL = 60_000

async function getTwitchToken(clientId: string, clientSecret: string): Promise<string | null> {
  try {
    const res = await fetch('https://id.twitch.tv/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `client_id=${clientId}&client_secret=${clientSecret}&grant_type=client_credentials`
    })
    if (!res.ok) return null
    const json = await res.json() as { access_token?: string }
    return json.access_token ?? null
  } catch { return null }
}

async function checkTwitchLive(logins: string[], clientId: string, token: string): Promise<Set<string>> {
  if (!logins.length) return new Set()
  try {
    const params = logins.map(l => `user_login=${encodeURIComponent(l)}`).join('&')
    const res = await fetch(`https://api.twitch.tv/helix/streams?${params}`, {
      headers: { 'Client-ID': clientId, 'Authorization': `Bearer ${token}` }
    })
    if (!res.ok) return new Set()
    const json = await res.json() as { data: Array<{ user_login: string; type: string }> }
    return new Set(json.data.filter(s => s.type === 'live').map(s => s.user_login.toLowerCase()))
  } catch { return new Set() }
}

async function checkTikTokLive(username: string): Promise<boolean> {
  try {
    const res = await fetch(`https://www.tiktok.com/@${username}/live`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36',
        'Accept-Language': 'pt-BR,pt;q=0.9'
      },
      redirect: 'follow'
    })
    if (!res.ok) return false
    const html = await res.text()
    return html.includes('"isLiveBroadcast":true') || html.includes('isLiveBroadcast&quot;:true')
  } catch { return false }
}

app.get('/api/live-status', async (c) => {
  if (liveCache && Date.now() - liveCache.ts < CACHE_TTL) {
    return c.json({ ok: true, live: liveCache.data, cached: true })
  }

  const env = c.env as { TWITCH_CLIENT_ID?: string; TWITCH_CLIENT_SECRET?: string }
  const clientId     = env.TWITCH_CLIENT_ID     ?? ''
  const clientSecret = env.TWITCH_CLIENT_SECRET ?? ''

  const result: Record<string, boolean> = {}
  for (const slug of Object.keys(CHANNELS)) result[slug] = false

  const twitchLogins = Object.entries(CHANNELS)
    .filter(([, v]) => v.twitch)
    .map(([slug, v]) => ({ slug, login: v.twitch! }))

  if (clientId && clientSecret && twitchLogins.length) {
    const token = await getTwitchToken(clientId, clientSecret)
    if (token) {
      const liveLogins = await checkTwitchLive(twitchLogins.map(t => t.login), clientId, token)
      for (const { slug, login } of twitchLogins) {
        if (liveLogins.has(login.toLowerCase())) result[slug] = true
      }
    }
  }

  const tiktokEntries = Object.entries(CHANNELS).filter(([slug, v]) => v.tiktok && !result[slug])
  await Promise.all(
    tiktokEntries.map(async ([slug, v]) => {
      const isLive = await checkTikTokLive(v.tiktok!)
      if (isLive) result[slug] = true
    })
  )

  liveCache = { data: result, ts: Date.now() }
  return c.json({ ok: true, live: result, cached: false })
})

export default app
