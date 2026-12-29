'use client'

import { useState, useSyncExternalStore } from 'react'
import type { User } from 'firebase/auth'
import { loginWithGoogle, loginWithUsername, logout } from '@/lib/auth'
import { summarize, type Items } from '@/lib/move/merge'
import { setAside } from '@/lib/move/aside'

export const button = 'w-full rounded-xl bg-sky-600 px-4 py-3 font-bold text-white disabled:opacity-50'
export const subButton = 'w-full rounded-xl border-2 border-slate-300 px-4 py-2 font-bold'

// 画面の住所（サーバーでの組み立て中は null）
const noop = () => () => {}
export const useLocation = () => useSyncExternalStore(noop, () => window.location.href, () => null)

export const accountName = (user: User) => (user.email?.endsWith('@codeblock.local') ? user.email.split('@')[0] : user.email ?? user.uid)

export function Account({ user }: { user: User }) {
  const [error, setError] = useState('')
  // 前の人の画面の表示を残さないよう、ログアウトのあとは読み直す
  const leave = async () => {
    if (!setAside(user.uid)) return setError('記録の控えが書けないので、ログアウトできません。先生に伝えてね。')
    await logout()
    window.location.reload()
  }
  return (
    <p className="rounded-xl bg-slate-100 p-3">
      ログインしているのは <strong>{accountName(user)}</strong> です。
      <button type="button" className="ml-2 underline" onClick={leave}>
        ちがう人はログアウト
      </button>
      {error && <span className="block font-bold text-red-700">{error}</span>}
    </p>
  )
}

export function Summary({ title, items }: { title: string; items: Items }) {
  const s = summarize(items)
  return (
    <div className="rounded-xl border-2 border-sky-200 p-3">
      <p className="font-bold">{title}</p>
      <ul className="list-disc pl-5">
        <li>Python ナビ：{s.step === null ? '記録なし' : `ステップ ${s.step}（クリア ${s.stepsDone} こ）`}</li>
        <li>レッスン：{s.lessonsDone} こ クリア・{s.xp} XP</li>
      </ul>
    </div>
  )
}

export function LoginForm() {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const run = async (login: () => Promise<unknown>) => {
    setBusy(true)
    setError('')
    try {
      await login()
    } catch (e) {
      setError((e as { code?: string }).code === 'codeblock/no-account' ? (e as Error).message : 'ログインできませんでした。ID とパスワードを確かめてね。')
    }
    setBusy(false)
  }

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault()
        run(() => loginWithUsername(name.trim(), password))
      }}
    >
      <p>いつもの ID とパスワードでログインしてね。</p>
      <input className="w-full rounded-lg border-2 border-slate-300 p-2" placeholder="ID" value={name} onChange={(e) => setName(e.target.value)} autoComplete="username" />
      <input className="w-full rounded-lg border-2 border-slate-300 p-2" placeholder="パスワード" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
      <button type="submit" className={button} disabled={busy || !name || !password}>
        ログイン
      </button>
      <button type="button" className={subButton} disabled={busy} onClick={() => run(loginWithGoogle)}>
        Google でログイン
      </button>
      {error && <p className="font-bold text-red-700">{error}</p>}
    </form>
  )
}
