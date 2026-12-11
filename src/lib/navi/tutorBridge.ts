// Chrome 拡張「いちか先生」が Python ナビの学習画面を読むための窓口（2026-12-11 依頼主：拡張を Python ナビでも使えるように）。
// 拡張は、このページの中（MAIN world）で window.__ichikaTutorNavi.get() を呼び、いまのステップ・見出し・生徒のコード・実行結果を受けとる。
// ページの見た目や判定は変えない。読むだけの窓口。
import { UNIT_NAMES, type NaviSection, type NaviStep } from './types'

export type IchikaTutorRun = { at: number; ok: boolean; error?: string; output?: string; file?: string }

// 直前に合格した見出し（自動で合格した直後の「できた！」を、次の見出しの話とまちがえないように）
// revealed：チャレンジで「こたえの例」をたしかめて進んだ（自分で書けたわけではないので、ほめ方を変える）
export type IchikaTutorPass = { at: number; title: string; challenge: boolean; revealed: boolean }

export type IchikaTutorSnapshot = {
  app: 'python-navi'
  version: 1
  // ログイン ID（@codeblock.local の前）。読めないときは空
  account: string
  step: number
  stepTitle: string
  unitName: string
  learn: string[]
  // いま取り組む見出し（止まっている見出し・まだの見出しの1つ目）。動画を見ている途中は null
  sectionIndex: number | null
  section: {
    title: string
    note?: string
    // チャレンジ：code は答えの例なので、生徒に丸ごと見せない
    challenge: boolean
    expectError: boolean
    optional: boolean
    code: string
    expected: string[]
    inputs?: string[]
  } | null
  // video：動画を見ている途中／section：見出しのコードを打つところ／done：ぜんぶの見出しができた
  where: 'video' | 'section' | 'done'
  passed: number
  total: number
  fileName: string
  code: string
  lastRun: IchikaTutorRun | null
  lastPassed: IchikaTutorPass | null
  updatedAt: number
}

declare global {
  interface Window {
    __ichikaTutorNavi?: { version: 1; get: () => IchikaTutorSnapshot | null }
  }
}

// 実行1回分の記録（時刻はここで入れる。画面の部品の中で Date.now を呼ばないように）
export const tutorRunOf = (r: Omit<IchikaTutorRun, 'at'>): IchikaTutorRun => ({ ...r, at: Date.now() })
export const tutorPassOf = (title: string, challenge: boolean, revealed: boolean): IchikaTutorPass => ({ title, challenge, revealed, at: Date.now() })

export const tutorAccount = (email: string | null | undefined) => String(email ?? '').match(/^([^@]+)@codeblock\.local$/i)?.[1] ?? ''

export function buildTutorSnapshot(a: {
  step: NaviStep
  email: string | null | undefined
  sectionIndex: number | null
  where: IchikaTutorSnapshot['where']
  passed: number
  total: number
  fileName: string
  code: string
  lastRun: IchikaTutorRun | null
  lastPassed: IchikaTutorPass | null
}): IchikaTutorSnapshot {
  const sec: NaviSection | undefined = a.sectionIndex !== null ? a.step.sections[a.sectionIndex] : undefined
  return {
    app: 'python-navi',
    version: 1,
    account: tutorAccount(a.email),
    step: a.step.step,
    stepTitle: a.step.title,
    unitName: UNIT_NAMES[a.step.unit] ?? '',
    learn: a.step.learn,
    sectionIndex: sec ? a.sectionIndex : null,
    section: sec
      ? {
          title: sec.title,
          note: sec.note,
          challenge: !!sec.challenge,
          expectError: !!sec.expectError,
          optional: !!sec.optional,
          code: sec.code,
          expected: sec.expected,
          inputs: sec.inputs,
        }
      : null,
    where: a.where,
    passed: a.passed,
    total: a.total,
    fileName: a.fileName,
    code: a.code,
    lastRun: a.lastRun,
    lastPassed: a.lastPassed,
    updatedAt: Date.now(),
  }
}

// 学習画面を開いているあいだだけ、窓口を出す。返す関数で片づける
export function publishTutorBridge(get: () => IchikaTutorSnapshot | null): () => void {
  if (typeof window === 'undefined') return () => {}
  const bridge = { version: 1 as const, get }
  window.__ichikaTutorNavi = bridge
  return () => {
    if (window.__ichikaTutorNavi === bridge) delete window.__ichikaTutorNavi
  }
}
