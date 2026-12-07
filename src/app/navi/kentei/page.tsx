import type { Metadata } from 'next'
import { KenteiClient } from './KenteiClient'

export const metadata: Metadata = {
  title: 'Python ナビ 単元1〜4 検定',
  robots: { index: false, follow: false },
}

export default function NaviKenteiPage() {
  return <KenteiClient />
}
