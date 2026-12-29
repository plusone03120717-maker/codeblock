// Python を実行するサーバー（Render）のアドレス。
// NEXT_PUBLIC_API_URL の指定がないときの知らないホストと、本番で https でない指定のときは null（ログインの情報を、知らない相手に送らない）
import { PRODUCTION_HOSTS } from './sites'

const RENDER_URL = 'https://codeblock-api.onrender.com'
const LOCAL_URL = 'http://localhost:8000'

export function execApiUrl(): string | null {
  if (typeof window === 'undefined') return null
  const host = window.location.hostname
  const production = PRODUCTION_HOSTS.includes(host)
  const fromEnv = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '')
  if (fromEnv) return production && !fromEnv.startsWith('https://') ? null : fromEnv
  if (production) return RENDER_URL
  if (host === 'localhost' || host === '127.0.0.1') return LOCAL_URL
  return null
}
