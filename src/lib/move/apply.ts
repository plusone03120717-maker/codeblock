// 受け取った記録を、このサイトのブラウザーとクラウドに入れる
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { getLocalProgress } from '@/lib/progressSync'
import { OWNER_KEY, moveOwner } from './aside'
import { cloudToItems, collectItems, hasRecords, isRecordKey, mergeItems, type Items } from './merge'

// 値がないキーは消し、ちがうキーは書く
function writeItems(from: Items, to: Items) {
  for (const key of Object.keys(from)) if (to[key] === undefined) localStorage.removeItem(key)
  for (const [key, value] of Object.entries(to)) if (from[key] !== value) localStorage.setItem(key, value)
}

const withTimeout = <T,>(promise: Promise<T>) =>
  Promise.race([promise, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 20000))])

// useCurrent が false のときは、このサイトに今ある記録を使わない（ほかの人の記録のとき。控えは残す）
export async function applyMove(uid: string, incoming: Items, useCurrent = true): Promise<{ result: Items; unreadable: string[] }> {
  // 先にクラウドを読む。読めなければ何も書かない（少ない記録で上書きしないように）
  const ref = doc(db, 'users', uid, 'data', 'progress')
  const snapshot = await withTimeout(getDoc(ref)).catch(() => {
    throw new Error('クラウドの記録を読めませんでした。インターネットを確かめて、もう一度ためしてね。')
  })

  const current = collectItems(localStorage)
  const owner = moveOwner()
  const base = useCurrent ? current : Object.fromEntries(Object.entries(current).filter(([k]) => !isRecordKey(k)))
  // この人の控えがまだないときが、このブラウザーで「はじめて」の引っ越し
  const backupKey = `codeblock_move_backup_${uid}`
  const oldBackup = localStorage.getItem(backupKey)
  const first = mergeItems(base, incoming, { firstTime: oldBackup === null })
  const result = snapshot.exists() ? mergeItems(first.result, cloudToItems(snapshot.data())).result : first.result

  // 控え：この人の引っ越し前の記録（やり直しても上書きしない）と、受け取った記録
  try {
    const old = JSON.parse(oldBackup ?? 'null') as { before?: Items } | null
    localStorage.setItem(backupKey, JSON.stringify({ at: Date.now(), before: old?.before ?? current, received: incoming }))
    if (!useCurrent && hasRecords(current)) {
      localStorage.setItem(`codeblock_move_set_aside_${Date.now()}`, JSON.stringify({ owner, items: current }))
    }
    writeItems(current, result)
    localStorage.setItem(OWNER_KEY, uid)
  } catch {
    // 容量が足りないなど。途中まで書いた分は元にもどす
    if (oldBackup === null) localStorage.removeItem(backupKey)
    writeItems(result, current)
    for (const [key, value] of Object.entries(current)) localStorage.setItem(key, value)
    throw new Error('このパソコンに記録を書けませんでした。先生に伝えてね。')
  }

  // クラウドにも保存する。これができないと、次に画面を開いたときに前の値で上書きされる
  await withTimeout(setDoc(ref, getLocalProgress(), { merge: true })).catch(() => {
    throw new Error('クラウドに保存できませんでした。この画面のまま、もう一度ためしてね。')
  })

  return { result, unreadable: first.unreadable }
}
