'use client'

// 新しいサイトで、前のサイトの記録を受け取る画面
import { useEffect, useRef, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { NEW_ORIGINS, OLD_ORIGINS, OLD_SITE_UNTIL } from '@/lib/sites'
import { collectItems, hasRecords, sanitizeItems, type Items } from '@/lib/move/merge'
import { applyMove } from '@/lib/move/apply'
import { moveOwner } from '@/lib/move/aside'
import { Account, LoginForm, Summary, button, subButton, useLocation } from './parts'

type Received = { items: Items; uid: string; reply?: () => void }

export default function MoveReceivePage() {
  const { user, loading } = useAuth()
  const href = useLocation()
  const [received, setReceived] = useState<Received | null>(null)
  const [done, setDone] = useState<{ result: Items; unreadable: string[] } | null>(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [oldSiteOpen] = useState(() => Date.now() < OLD_SITE_UNTIL)
  const popup = useRef<Window | null>(null)
  const nonce = useRef('')

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      // 開いた前のサイトの画面からの、今回の分だけを受け取る
      if (!OLD_ORIGINS.includes(event.origin) || event.source !== popup.current) return
      const data = event.data
      if (data?.type !== 'codeblock-move-data' || data.nonce !== nonce.current) return
      const items = sanitizeItems(data.items)
      if (!items || typeof data.uid !== 'string') return setMessage('受け取った記録が読めませんでした。先生に伝えてね。')
      const source = event.source as Window
      setDone(null)
      setMessage('')
      setReceived({ items, uid: data.uid, reply: () => source.postMessage({ type: 'codeblock-move-done', nonce: data.nonce }, event.origin) })
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  if (loading || !href) return <p>読みこみ中…</p>

  const origin = new URL(href).origin
  if (!NEW_ORIGINS.includes(origin)) {
    return (
      <>
        <h1 className="text-xl font-bold">記録のひっこし</h1>
        <p>このページは、新しいサイトで使います。</p>
        <a className="underline" href={`${NEW_ORIGINS[0]}/move`}>新しいサイトをひらく</a>
      </>
    )
  }

  const openOld = () => {
    nonce.current = crypto.randomUUID()
    const url = `${OLD_ORIGINS[0]}/move/send?to=${encodeURIComponent(origin)}&nonce=${nonce.current}`
    popup.current = window.open(url, 'codeblock-move', 'width=520,height=760')
    setMessage(popup.current ? '開いた画面で「新しいサイトに送る」を押してね。' : '画面を開けませんでした。ブラウザーの「ポップアップを許可」をして、もう一度押してね。')
  }

  const readFile = async (file: File) => {
    try {
      const data = JSON.parse(await file.text())
      const items = sanitizeItems(data.items)
      if (data.type !== 'codeblock-move-data' || typeof data.uid !== 'string' || !items) throw new Error('bad')
      setDone(null)
      setMessage('')
      setReceived({ items, uid: data.uid })
    } catch {
      setMessage('このファイルは読めませんでした。')
    }
  }

  const apply = async (useCurrent: boolean) => {
    if (!user || !received) return
    setBusy(true)
    setMessage('記録を入れています…')
    try {
      const applied = await applyMove(user.uid, received.items, useCurrent)
      received.reply?.()
      setDone(applied)
      setReceived(null)
      setMessage('')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : '記録を入れられませんでした。')
    }
    setBusy(false)
  }

  return (
    <>
      <h1 className="text-xl font-bold">記録のひっこし</h1>
      <p className="text-sm">ほかのタブで開いている学習の画面は、とじてから始めてね。</p>
      {!user ? (
        <LoginForm />
      ) : (
        <>
          <Account user={user} />
          {done ? (
            <>
              <Summary title="ひっこしできました" items={done.result} />
              {done.unreadable.length > 0 && <p className="font-bold text-red-700">読めない記録が {done.unreadable.length} こありました。先生に伝えてね。</p>}
              {/* 読み直して、クラウドの記録の読みこみ（AuthContext）をやり直す */}
              {/* eslint-disable-next-line @next/next/no-location-assign-relative-destination */}
              <button type="button" className={button} onClick={() => window.location.assign('/')}>ホームへ</button>
            </>
          ) : received ? (
            received.uid !== user.uid ? (
              <p className="font-bold text-red-700">ちがうアカウントの記録です。前のサイトと同じ人でログインしてね。</p>
            ) : (
              <>
                <Summary title="前のサイトの記録" items={received.items} />
                <Summary title="いま、このパソコンの新しいサイトにある記録" items={collectItems(localStorage)} />
                <p>前のサイトの記録が、自分のものか確かめてね。</p>
                <ApplyButtons uid={user.uid} busy={busy} apply={apply} />
              </>
            )
          ) : (
            <>
              {oldSiteOpen ? (
                <>
                  <p>前のサイト（codeblock.jp）でいつも使っているパソコンで、ボタンを押してね。</p>
                  <button type="button" className={button} onClick={openOld}>前のサイトから受け取る</button>
                </>
              ) : (
                <p>前のサイト（codeblock.jp）は終わりました。保存したファイルがあれば、読みこんでね。</p>
              )}
              <label className={`${subButton} block cursor-pointer text-center`}>
                ファイルから読みこむ
                <input type="file" accept=".json,application/json" className="hidden" onChange={(e) => e.target.files?.[0] && readFile(e.target.files[0])} />
              </label>
            </>
          )}
        </>
      )}
      {message && <p className="font-bold" role="status">{message}</p>}
    </>
  )
}

// このサイトに先に記録があって、本人のものと分からないときは、使うかどうかを選ぶ
function ApplyButtons({ uid, busy, apply }: { uid: string; busy: boolean; apply: (useCurrent: boolean) => void }) {
  const owner = moveOwner()
  if (owner === uid || !hasRecords(collectItems(localStorage))) {
    return (
      <button type="button" className={button} disabled={busy} onClick={() => apply(true)}>この記録を入れる</button>
    )
  }
  return (
    <>
      <p className="font-bold text-red-700">
        {owner ? 'このパソコンでは、前にほかの人がひっこしをしました。' : '新しいサイトに、先に記録があります。'}
        いまある記録がだれのものか、先生といっしょに確かめてね。
      </p>
      <button type="button" className={button} disabled={busy} onClick={() => apply(false)}>前のサイトの記録だけを入れる</button>
      <button type="button" className={subButton} disabled={busy} onClick={() => apply(true)}>いまの記録も自分のもの：合わせて入れる</button>
    </>
  )
}
