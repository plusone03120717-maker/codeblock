// 引っ越し（前のサイト → 新しいサイト）で、2つの記録を合わせる。
// どちらの記録も消えないように、数は大きい方・一覧は合わせる。同じ記録をもう一度入れても変わらない。
import { parseNavi, type NaviState, type StepProgress } from '@/lib/navi/progress'
import { getLevelInfo } from '@/utils/progress'

export type Items = Record<string, string>

// 持っていくキー。名前は変えない（変えると進み具合が消える）。rememberedUserId は持っていかない
const EXACT_KEYS = [
  'codeblock_navi_progress',
  'codeblock-progress',
  'codeblock-review-items',
  'codeblock_last_opened_mission',
  'codeblock_daily_challenge_state',
  'codeblock_daily_challenge_stats',
  'codeblock_daily_hints',
  'codeblock_navi_layout',
  'codeblock_navi_editor_font',
  'codeblock_navi_term_ratio',
  'codeblock_navi_voice_off',
  'codeblock-language',
  'furigana-enabled',
  'codeblock_settings',
  'email-banner-dismissed',
]
const KEY_PATTERNS = [
  /^missionProgress_[\w-]{1,30}$/,
  /^lesson-[\w-]{1,30}-(mission|progress|wrong)$/,
  /^daily_challenge_processed_\d{4}-\d{2}-\d{2}$/,
  /^navi_ask_\d{4}-\d{2}-\d{2}$/,
]
const MAX_VALUE = 1_000_000
const MAX_TOTAL = 3_000_000

export const isMoveKey = (key: string) => EXACT_KEYS.includes(key) || KEY_PATTERNS.some((p) => p.test(key))

// 画面の好み。ほかは「その人の記録」
const PREF_KEYS = ['codeblock_navi_layout', 'codeblock_navi_editor_font', 'codeblock_navi_term_ratio', 'codeblock_navi_voice_off', 'codeblock-language', 'furigana-enabled', 'codeblock_settings', 'email-banner-dismissed']
export const isRecordKey = (key: string) => isMoveKey(key) && !PREF_KEYS.includes(key)

export function collectItems(storage: Pick<Storage, 'length' | 'key' | 'getItem'>): Items {
  const items: Items = {}
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i)
    if (!key || !isMoveKey(key)) continue
    const value = storage.getItem(key)
    if (value !== null) items[key] = value
  }
  return items
}

// 受け取ったものを確かめる。知らないキーは捨て、大きすぎるものは受け取らない
export function sanitizeItems(input: unknown): Items | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const items: Items = {}
  let total = 0
  for (const [key, value] of Object.entries(input)) {
    if (!isMoveKey(key)) continue
    if (typeof value !== 'string' || value.length > MAX_VALUE) return null
    total += value.length
    items[key] = value
  }
  return total > MAX_TOTAL ? null : items
}

/* ---------- 1つずつの合わせ方 ---------- */

type Obj = Record<string, unknown>

const parse = (raw: string | undefined): unknown => {
  if (raw === undefined) return undefined
  try {
    return JSON.parse(raw)
  } catch {
    return undefined
  }
}
const obj = (raw: string | undefined): Obj | null => {
  const v = parse(raw)
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Obj) : null
}
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0)
const str = (v: unknown) => (typeof v === 'string' ? v : '')
const arr = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : [])
const union = <T,>(a: T[], b: T[]) => [...new Set([...a, ...b])]
const time = (v: unknown) => {
  const t = Date.parse(str(v))
  return Number.isNaN(t) ? 0 : t
}
const uniqueBy = <T,>(list: T[], id: (x: T) => string) => [...new Map(list.map((x) => [id(x), x])).values()]

function mergeStep(a: StepProgress | undefined, b: StepProgress | undefined, preferB: boolean): StepProgress {
  if (!a) return b as StepProgress
  if (!b) return a
  const revealed = union(a.revealed ?? [], b.revealed ?? [])
  return {
    videoPos: Math.max(num(a.videoPos), num(b.videoPos)),
    videoDone: !!a.videoDone || !!b.videoDone,
    passed: union(a.passed ?? [], b.passed ?? []).sort((x, y) => x - y),
    ...(revealed.length ? { revealed } : {}),
    // 同じ名前のコードがちがうときは、あとで勉強した方の記録を使う（前の値は控えに残る）
    files: preferB ? { ...a.files, ...b.files } : { ...b.files, ...a.files },
    done: !!a.done || !!b.done,
  }
}

export function mergeNavi(a: NaviState, b: NaviState, tieToB = false): NaviState {
  const lastStudy = (s: NaviState) => Math.max(0, ...(s.sessions ?? []).map((x) => num(x.at)))
  // 勉強した時刻が同じときは、はじめての引っ越しなら受け取った方、2回目からは今の方（新しいサイトで直したコードを戻さない）
  const preferB = tieToB ? lastStudy(b) >= lastStudy(a) : lastStudy(b) > lastStudy(a)
  const steps: NaviState['steps'] = {}
  for (const n of union(Object.keys(a.steps ?? {}), Object.keys(b.steps ?? {})).map(Number)) {
    steps[n] = mergeStep(a.steps?.[n], b.steps?.[n], preferB)
  }
  const answered: Record<number, boolean> = { ...a.reviewAnswered }
  for (const [k, v] of Object.entries(b.reviewAnswered ?? {})) answered[Number(k)] = !!v || !!answered[Number(k)]
  const skipped = union(a.skipped ?? [], b.skipped ?? []).filter((n) => !steps[n]?.done)

  const merged: NaviState = {
    current: Math.max(num(a.current) || 1, num(b.current) || 1),
    steps,
    sessions: uniqueBy([...(a.sessions ?? []), ...(b.sessions ?? [])], (s) => `${s.at}-${s.step}`).sort((x, y) => x.at - y.at),
    reviewAnswered: answered,
    ...(skipped.length ? { skipped } : {}),
    v: 2,
    n58: true,
  }

  const qa = a.typeQuiz
  const qb = b.typeQuiz
  if (qa && qb) {
    const later = qb.lastDay > qa.lastDay ? qb : qa
    merged.typeQuiz = { streak: later.streak, lastDay: later.lastDay, count: Math.max(qa.count, qb.count), mastered: qa.mastered || qb.mastered }
  } else if (qa ?? qb) merged.typeQuiz = qa ?? qb

  const ka = a.kentei
  const kb = b.kentei
  if (ka && kb) {
    const attempts = uniqueBy([...ka.attempts, ...kb.attempts], (x) => `${x.round}-${x.at}`).sort((x, y) => x.at - y.at)
    const current = [ka.current, kb.current]
      .filter((c) => c && !attempts.some((t) => t.at >= c.at))
      .sort((x, y) => y!.at - x!.at)[0]
    merged.kentei = { attempts, passed: ka.passed || kb.passed, ...(current ? { current } : {}) }
  } else if (ka ?? kb) merged.kentei = ka ?? kb

  return merged
}

function mergeProgress(a: Obj, b: Obj): Obj {
  const totalXP = Math.max(num(a.totalXP), num(b.totalXP))
  const ta = time(a.lastStudyDate)
  const tb = time(b.lastStudyDate)
  const later = tb > ta || (tb === ta && num(b.currentStreak) > num(a.currentStreak)) ? b : a
  const visibleLessons = union(arr<string>(a.visibleLessons), arr<string>(b.visibleLessons))
  const lastStudyDate = later.lastStudyDate ?? a.lastStudyDate ?? b.lastStudyDate
  return {
    ...b,
    ...a,
    totalXP,
    level: getLevelInfo(totalXP).level,
    completedLessons: union(arr<string>(a.completedLessons), arr<string>(b.completedLessons)),
    currentStreak: num(later.currentStreak),
    highestStreak: Math.max(num(a.highestStreak), num(b.highestStreak)),
    // 前の記録にない項目は足さない（空の一覧がクラウドに入らないように）
    ...(visibleLessons.length ? { visibleLessons } : {}),
    ...(lastStudyDate ? { lastStudyDate } : {}),
  }
}

function mergeReview(a: Obj, b: Obj): Obj {
  type Item = { odaiId: string; lastReviewDate: string }
  const items = new Map<string, Item>()
  for (const item of [...arr<Item>(a.items), ...arr<Item>(b.items)]) {
    const old = items.get(item.odaiId)
    if (!old || time(item.lastReviewDate) > time(old.lastReviewDate)) items.set(item.odaiId, item)
  }
  return { items: [...items.values()], lastUpdated: time(b.lastUpdated) > time(a.lastUpdated) ? b.lastUpdated : a.lastUpdated }
}

function mergeDailyState(a: Obj, b: Obj): Obj {
  if (str(a.date) !== str(b.date)) return str(b.date) > str(a.date) ? b : a
  if (!!a.completed !== !!b.completed) return b.completed ? b : a
  return num(b.currentQuestion) > num(a.currentQuestion) ? b : a
}

function mergeDailyStats(a: Obj, b: Obj): Obj {
  const later = str(b.lastCompletedDate) > str(a.lastCompletedDate) ? b : a
  type Badge = { type: string }
  const lastCompletedDate = str(later.lastCompletedDate)
  return {
    currentStreak: str(a.lastCompletedDate) === str(b.lastCompletedDate) ? Math.max(num(a.currentStreak), num(b.currentStreak)) : num(later.currentStreak),
    longestStreak: Math.max(num(a.longestStreak), num(b.longestStreak)),
    totalCompleted: Math.max(num(a.totalCompleted), num(b.totalCompleted)),
    totalCorrect: Math.max(num(a.totalCorrect), num(b.totalCorrect)),
    ...(lastCompletedDate ? { lastCompletedDate } : {}),
    badges: uniqueBy([...arr<Badge>(b.badges), ...arr<Badge>(a.badges)], (x) => x.type),
  }
}

// 1つのキーの新しい値。受け取った値が読めないときは null（今の値のままにする）
function mergeValue(key: string, current: string | undefined, incoming: string, firstTime: boolean): string | null {
  const jsonMerge = (merge: (a: Obj, b: Obj) => unknown) => {
    const b = obj(incoming)
    if (!b) return null
    // 今の値がないときも同じ形にそろえる（2回入れても変わらないように）
    return JSON.stringify(merge(obj(current) ?? b, b))
  }

  if (key === 'codeblock_navi_progress') {
    const b = parseNavi(incoming)
    if (!b) return null
    const a = current === undefined ? null : parseNavi(current)
    return JSON.stringify(a ? mergeNavi(a, b, firstTime) : b)
  }
  if (key === 'codeblock-progress') return jsonMerge(mergeProgress)
  if (key === 'codeblock-review-items') return jsonMerge(mergeReview)
  if (key === 'codeblock_daily_challenge_state') return jsonMerge(mergeDailyState)
  if (key === 'codeblock_daily_challenge_stats') return jsonMerge(mergeDailyStats)
  if (key === 'codeblock_last_opened_mission') return jsonMerge((a, b) => (num(b.timestamp) > num(a.timestamp) ? b : a))
  if (key === 'codeblock_daily_hints') {
    return jsonMerge((a, b) => (str(a.date) === str(b.date) ? { date: a.date, count: Math.max(num(a.count), num(b.count)) } : str(b.date) > str(a.date) ? b : a))
  }
  if (key.startsWith('navi_ask_')) {
    const b = parse(incoming)
    if (!Array.isArray(b)) return null
    const a = arr<unknown>(parse(current))
    return JSON.stringify(uniqueBy([...b, ...a], (x) => JSON.stringify(x)))
  }
  if (current === undefined) return incoming
  if (key.startsWith('missionProgress_') || /^lesson-.+-(mission|progress)$/.test(key)) {
    const a = Number(current)
    const b = Number(incoming)
    return Number.isFinite(b) && (!Number.isFinite(a) || b > a) ? incoming : current
  }
  if (key.startsWith('lesson-') || key.startsWith('daily_challenge_processed_')) return current
  // 画面の好み（文字の大きさ・ふりがな など）は、前のサイトで使っていた方にする
  return incoming
}

export function mergeItems(current: Items, incoming: Items, { firstTime = false } = {}): { result: Items; unreadable: string[] } {
  const result: Items = { ...current }
  const unreadable: string[] = []
  for (const [key, value] of Object.entries(incoming)) {
    // クリアしたレッスンに「とちゅう」の印を戻さない
    const lesson = key.match(/^lesson-(.+)-(mission|progress)$/)?.[1]
    if (lesson && current[key] === undefined && arr(obj(current['codeblock-progress'])?.completedLessons).includes(lesson)) continue
    const merged = mergeValue(key, current[key], value, firstTime)
    if (merged === null) unreadable.push(key)
    else result[key] = merged
  }
  return { result, unreadable }
}

// クラウドの進み具合を、ブラウザーの形にする
export function cloudToItems(cloud: Obj): Items {
  const items: Items = {
    'codeblock-progress': JSON.stringify({
      totalXP: num(cloud.xp),
      completedLessons: arr(cloud.completedLessons),
      currentStreak: num(cloud.streak),
      highestStreak: num(cloud.streak),
      visibleLessons: cloud.visibleLessons ?? ['1-1'],
      level: num(cloud.level) || 1,
      lastStudyDate: cloud.lastStudyDate ?? null,
    }),
  }
  for (const [id, value] of Object.entries((cloud.missionProgress as Obj) ?? {})) items[`missionProgress_${id}`] = String(value)
  if (cloud.lastOpenedMission) items.codeblock_last_opened_mission = JSON.stringify(cloud.lastOpenedMission)
  if (arr(cloud.reviewItems).length) {
    items['codeblock-review-items'] = JSON.stringify({ items: cloud.reviewItems, lastUpdated: new Date(0).toISOString() })
  }
  return items
}

// 消えたら困る記録があるか（開いただけの空の記録は数えない）
export function hasRecords(items: Items): boolean {
  const { step, stepsDone, lessonsDone, xp } = summarize(items)
  const navi = items.codeblock_navi_progress ? parseNavi(items.codeblock_navi_progress) : null
  const typed = Object.values(navi?.steps ?? {}).some((s) => Object.keys(s.files ?? {}).length > 0)
  return (step ?? 1) > 1 || stepsDone > 0 || lessonsDone > 0 || xp > 0 || typed || Object.keys(items).some((k) => k.startsWith('missionProgress_'))
}

// 画面に出す、記録のまとめ
export function summarize(items: Items) {
  const navi = items.codeblock_navi_progress ? parseNavi(items.codeblock_navi_progress) : null
  const progress = obj(items['codeblock-progress'])
  return {
    step: navi?.current ?? null,
    stepsDone: navi ? Object.values(navi.steps).filter((s) => s.done).length : 0,
    lessonsDone: arr(progress?.completedLessons).length,
    xp: num(progress?.totalXP),
  }
}
