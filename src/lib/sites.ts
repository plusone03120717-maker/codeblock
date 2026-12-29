// このアプリが動くアドレス。Cloudflare（plus-one-naruse.com のサブドメイン）に移すときに、
// 前のサイトの記録を新しいサイトへ渡すために使う（docs/cloudflare-migration.md）
const list = (value: string | undefined) => value?.split(',').map((s) => s.trim()).filter(Boolean)

// 前のサイト。生徒が開く codeblock.jp は www に転送されるので、記録はふつう www の中にある
export const OLD_ORIGINS = list(process.env.NEXT_PUBLIC_MOVE_OLD_ORIGINS) ?? [
  'https://www.codeblock.jp',
  'https://codeblock.jp',
  'https://codeblock-omega.vercel.app',
]

// codeblock.jp の期限。この日からは、新しいサイトで前のサイトの画面を開かない
export const OLD_SITE_UNTIL = Date.parse('2027-01-31T00:00:00+09:00')

// 新しいサイト（候補。決まったら、ここだけ直す）
export const NEW_ORIGINS = list(process.env.NEXT_PUBLIC_MOVE_NEW_ORIGINS) ?? ['https://python.plus-one-naruse.com']

// Python の実行（Render）を使ってよいホスト
export const PRODUCTION_HOSTS = ['codeblock.jp', 'www.codeblock.jp', 'codeblock-omega.vercel.app', 'python.plus-one-naruse.com']
