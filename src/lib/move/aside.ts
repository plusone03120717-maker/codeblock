// /move でログアウトしたとき、その人の記録を横に置く。ふだんのログアウトと同じに消すが、同じ人がまた入れば戻る。
// Python ナビの記録はログアウトで消えないので、引っ越しをすませた本人のものだと分かるときだけ、いっしょに控える
import { clearLocalUserData } from '@/lib/progressSync'
import { collectItems, mergeItems, type Items } from './merge'

// このブラウザーで、さいごに引っ越しをした人
export const OWNER_KEY = 'codeblock_move_owner'
export const moveOwner = () => localStorage.getItem(OWNER_KEY)

const key = (uid: string) => `codeblock_move_left_${uid}`
const isNaviRecord = (k: string) => k === 'codeblock_navi_progress' || k.startsWith('navi_ask_')

// 控えが書けないときは、何も消さずに false
export function setAside(uid: string): boolean {
  const mine = moveOwner() === uid
  const items = Object.fromEntries(Object.entries(collectItems(localStorage)).filter(([k]) => mine || !isNaviRecord(k)))
  try {
    localStorage.setItem(key(uid), JSON.stringify(items))
  } catch {
    return false
  }
  clearLocalUserData()
  return true
}

export function restoreAside(uid: string): void {
  try {
    const raw = localStorage.getItem(key(uid))
    if (!raw) return
    const saved = JSON.parse(raw) as Items
    const current = collectItems(localStorage)
    const owner = moveOwner()
    const base = { ...current }
    // ほかの人が引っ越したあとのナビの記録は、合わせずに横へ置いて、本人の控えに入れかえる
    const swap = !!owner && owner !== uid && !!saved.codeblock_navi_progress
    if (swap) {
      const theirs = Object.fromEntries(Object.entries(current).filter(([k]) => isNaviRecord(k)))
      localStorage.setItem(`codeblock_move_set_aside_${Date.now()}`, JSON.stringify({ owner, items: theirs }))
      for (const k of Object.keys(theirs)) {
        delete base[k]
        localStorage.removeItem(k)
      }
    }
    const { result } = mergeItems(base, saved)
    for (const [k, v] of Object.entries(result)) if (base[k] !== v) localStorage.setItem(k, v)
    if (swap) localStorage.setItem(OWNER_KEY, uid)
    localStorage.removeItem(key(uid))
  } catch {
    // 戻せないときは、控えを残しておく
  }
}
