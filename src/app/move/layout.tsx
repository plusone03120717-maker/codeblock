import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '記録のひっこし',
  robots: { index: false, follow: false },
}

export default function MoveLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-sky-50 px-4 py-10 text-slate-800">
      <div className="mx-auto max-w-lg space-y-4 rounded-2xl bg-white p-6 shadow">{children}</div>
    </main>
  )
}
