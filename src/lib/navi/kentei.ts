// Python ナビ 単元1〜4 検定（ステップ39 のあと・2026-12-07 依頼主の決定）。
// ・プロ検 Python 版レベル2 と同じ形の自作問題 3回分（25問ずつ・src/data/navi/kentei.ts）
// ・25問中20問（80%）以上で合格。取れなければ次の回（第1回→第2回→第3回→第1回…）
// ・解説動画は1本。結果の画面で、まちがえた問題のボタンから、動画のその問題の所へとぶ。たしかめたかは生徒が自分で入れる
// 記録は進み具合と同じブラウザ（progress.ts の NaviState.kentei）。点数は先生の画面にも送る（teacherLog.ts）
import { loadNavi, saveNavi, type NaviState } from './progress'

export type KenteiQuestion = {
  no: number
  unit: number
  step: number
  // prog：出力に合うプログラムを選ぶ（選択肢がコード）／output：プログラムの出力を選ぶ（選択肢が出力）
  kind: 'prog' | 'output'
  output?: string // prog のとき、上に示す出力
  code?: string // output のとき、上に示すプログラム
  choices: string[] // 4つ
  answer: number // 正しい選択肢の番号（1〜4）
}

export const KENTEI_AFTER_STEP = 39
export const KENTEI_QUESTIONS = 25
export const KENTEI_PASS = 20 // 80%
export const KENTEI_ROUND_COUNT = 3

// 解説動画（1本）。videoId と、回ごと・問題ごとの「説明が始まる秒」を、動画ができたら入れる。
// null の問題は、ボタンを押しても動画はとばずに「ちがう所」だけを見せる
export const KENTEI_VIDEO: { videoId: string | null; secs: Record<number, (number | null)[]> } = {
  videoId: null,
  secs: { 1: [], 2: [], 3: [] },
}

export const kenteiSec = (round: number, no: number): number | null =>
  KENTEI_VIDEO.videoId ? (KENTEI_VIDEO.secs[round]?.[no - 1] ?? null) : null

export type KenteiAttempt = {
  round: number // 1〜3
  answers: (number | null)[] // 25問の答え（1〜4・答えなかったら null）
  score: number
  passed: boolean
  at: number // 答え合わせをした時刻（ms）
  checked: number[] // まちがえた問題のうち、生徒が「たしかめた」を入れた問題の番号（1〜25）
}

export type KenteiProgress = {
  attempts: KenteiAttempt[]
  passed: boolean // 一度でも合格した
  // とちゅう（答え合わせの前）。ページをとじても、つづきから
  current?: { round: number; answers: (number | null)[]; later: number[]; at: number }
}

export const emptyKentei = (): KenteiProgress => ({ attempts: [], passed: false })

export const kenteiOf = (state: NaviState): KenteiProgress => state.kentei ?? emptyKentei()

// つぎに受ける回（さいごに受けた回のつぎ。はじめては第1回）
export function nextRound(k: KenteiProgress): number {
  const last = k.attempts[k.attempts.length - 1]
  return last ? (last.round % KENTEI_ROUND_COUNT) + 1 : 1
}

// ステップ39 をおえたら受けられる
export const canTakeKentei = (state: NaviState): boolean => !!state.steps[KENTEI_AFTER_STEP]?.done

// 合格するまで、ステップ40 から先は開けない（2026-12-07 依頼主「合格まで止める」）。先生のアカウントは止めない（呼ぶ側で分ける）
export const kenteiLocks = (state: NaviState, stepNo: number): boolean => stepNo > KENTEI_AFTER_STEP && !kenteiOf(state).passed

export function scoreOf(round: number, answers: (number | null)[], rounds: KenteiQuestion[][]): number {
  return rounds[round - 1].filter((q, i) => answers[i] === q.answer).length
}

function save(update: (k: KenteiProgress) => void): KenteiProgress {
  const state = loadNavi()
  const k = kenteiOf(state)
  update(k)
  state.kentei = k
  saveNavi(state)
  return k
}

export const startKentei = (round: number) =>
  save((k) => {
    k.current = { round, answers: Array(KENTEI_QUESTIONS).fill(null), later: [], at: Date.now() }
  })

// 答えをえらぶ・「あとで見なおす」を入れる（えらぶたびに保存）
export const saveCurrent = (answers: (number | null)[], later: number[]) =>
  save((k) => {
    if (k.current) k.current = { ...k.current, answers, later }
  })

// 答え合わせ。記録して、受けた回を返す
export function finishKentei(rounds: KenteiQuestion[][]): KenteiAttempt | null {
  let attempt: KenteiAttempt | null = null
  save((k) => {
    if (!k.current) return
    const { round, answers } = k.current
    const score = scoreOf(round, answers, rounds)
    attempt = { round, answers, score, passed: score >= KENTEI_PASS, at: Date.now(), checked: [] }
    k.attempts.push(attempt)
    if (attempt.passed) k.passed = true
    k.current = undefined
  })
  return attempt
}

// まちがえた問題の「たしかめた」を入れる・外す
export const toggleChecked = (at: number, no: number) =>
  save((k) => {
    const a = k.attempts.find((x) => x.at === at)
    if (!a) return
    a.checked = a.checked.includes(no) ? a.checked.filter((n) => n !== no) : [...a.checked, no].sort((x, y) => x - y)
  })

// 2つのコードの、ちがう行（行の番号の組）。同じ行をできるだけ多くそろえて（LCS）、そろわなかった行をちがう行とする
export function diffLines(a: string[], b: string[]): { a: Set<number>; b: Set<number> } {
  const n = a.length
  const m = b.length
  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const sa = new Set<number>()
  const sb = new Set<number>()
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) sa.add(i++)
    else sb.add(j++)
  }
  while (i < n) sa.add(i++)
  while (j < m) sb.add(j++)
  return { a: sa, b: sb }
}
