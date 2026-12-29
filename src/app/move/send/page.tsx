'use client'

// 前のサイトで、このブラウザーの記録を新しいサイトへ送る画面
import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { NEW_ORIGINS, OLD_ORIGINS } from '@/lib/sites'
import { collectItems } from '@/lib/move/merge'
import { Account, LoginForm, Summary, accountName, button, subButton, useLocation } from '../parts'

export default function MoveSendPage() {
  const { user, loading } = useAuth()
  const href = useLocation()
  const [message, setMessage] = useState('')

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (NEW_ORIGINS.includes(event.origin) && event.data?.type === 'codeblock-move-done') {
        setMessage('ひっこしできました。この画面は閉じてだいじょうぶです。')
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  if (loading || !href) return <p>読みこみ中…</p>

  const url = new URL(href)
  if (!OLD_ORIGINS.includes(url.origin)) {
    return (
      <>
        <h1 className="text-xl font-bold">記録のひっこし</h1>
        <p>このページは、前のサイト（codeblock.jp）で使います。</p>
      </>
    )
  }
  const to = url.searchParams.get('to') ?? ''
  const nonce = url.searchParams.get('nonce') ?? ''
  const canSend = NEW_ORIGINS.includes(to) && !!nonce

  const payload = () => ({ type: 'codeblock-move-data', nonce, uid: user!.uid, items: collectItems(localStorage) })

  const send = () => {
    if (!window.opener) return setMessage('新しいサイトとつながりが切れました。下の「ファイルに保存する」を使ってね。')
    window.opener.postMessage(payload(), to)
    setMessage('送りました。新しいサイトの画面を見てね。')
  }

  const save = () => {
    const blob = new Blob([JSON.stringify(payload())], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `codeblock-記録-${accountName(user!)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
    setMessage('ファイルに保存しました。新しいサイトの「ファイルから読みこむ」で選んでね。')
  }

  return (
    <>
      <h1 className="text-xl font-bold">記録を新しいサイトへ</h1>
      <p className="text-sm">ほかのタブで開いている学習の画面は、とじてから始めてね。</p>
      {!user ? (
        <LoginForm />
      ) : (
        <>
          <Account user={user} />
          <Summary title="このパソコンにある記録" items={collectItems(localStorage)} />
          <p>ほかの人の記録がまざっていないか確かめてね。ちがうときは、送らずに先生に伝えてね。</p>
          {canSend && (
            <button type="button" className={button} onClick={send}>新しいサイトに送る</button>
          )}
          <button type="button" className={subButton} onClick={save}>ファイルに保存する</button>
        </>
      )}
      {message && <p className="font-bold" role="status">{message}</p>}
    </>
  )
}
