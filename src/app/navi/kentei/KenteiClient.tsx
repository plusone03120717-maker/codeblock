'use client'

// Python ナビ 単元1〜4 検定（ステップ39 のあと）。はじめの画面 → 25問 → 結果（まちがえた問題を1つずつ見なおす）
// プロ検の過去問サイトより使いやすく（2026-12-07 依頼主）：
// ・問題の番号を上にならべ、どこへでも1回でとべる。答えた問題・「あとで見なおす」の問題がひと目でわかる
// ・選択肢はカードのどこを押しても選べる。キーボードの 1〜4 で選び、← → で前・次の問題へ
// ・えらぶたびに保存。とちゅうでやめても、つづきから
// ・結果では、自分の答えと正しい答えをならべて、ちがう行に色をつける。解説動画ができたら、その問題の所から再生
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NaviHeader } from '@/components/navi/NaviHeader'
import { NaviCode } from '@/components/navi/NaviCode'
import { YouTubePlayer, type PlayerHandle } from '@/components/navi/YouTubePlayer'
import { getNaviStep, readyStep } from '@/data/navi/steps'
import { KENTEI_ROUNDS } from '@/data/navi/kentei'
import { loadNavi, type NaviState } from '@/lib/navi/progress'
import {
  KENTEI_AFTER_STEP,
  KENTEI_PASS,
  KENTEI_QUESTIONS,
  kenteiVideoId,
  canTakeKentei,
  diffLines,
  finishKentei,
  kenteiOf,
  kenteiSec,
  nextRound,
  saveCurrent,
  startKentei,
  toggleChecked,
  type KenteiAttempt,
  type KenteiQuestion,
  kenteiLocks,
} from '@/lib/navi/kentei'
import { logKentei } from '@/lib/navi/teacherLog'
import { useAuth } from '@/contexts/AuthContext'
import { isAdminEmail } from '@/utils/admin'

const STEM: Record<KenteiQuestion['kind'], string> = {
  prog: '下のように 出力される プログラムは どれかな？',
  output: 'このプログラムを 動かすと、何が 出力されるかな？',
}

const orange = 'rounded-full bg-[#ff8a1f] font-black text-white shadow-[0_5px_0_#db6500] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_3px_0_#db6500]'
const plain = 'rounded-full bg-white font-black text-[#4a4570] shadow-[inset_0_0_0_2px_#e6e1fa,0_3px_0_#e6e1fa] hover:bg-[#f7f6fc]'

type View = { kind: 'start' } | { kind: 'test' } | { kind: 'result'; at: number }

export function KenteiClient() {
  const { user } = useAuth()
  const teacher = isAdminEmail(user?.email)
  const [state, setState] = useState<NaviState | null>(null)
  const [view, setView] = useState<View>({ kind: 'start' })
  const reload = useCallback(() => setState(loadNavi()), [])

  useEffect(() => {
    // ブラウザの保存（localStorage）は表示のあとでしか読めないので、ここで1回だけ入れる
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reload()
  }, [reload])

  if (!state) return null
  // 合格するまでは、上の帯もステップ39 のまま（ステップ40 は合格してから）
  const at = readyStep(state.current)
  const step = getNaviStep(!teacher && kenteiLocks(state, at) ? KENTEI_AFTER_STEP : at)
  const k = kenteiOf(state)

  return (
    <div className="flex h-screen flex-col">
      <NaviHeader step={step?.step ?? state.current} unit={step?.unit ?? 1} name={user?.displayName ?? ''} />
      {view.kind === 'test' && k.current ? (
        <Test
          key={k.current.at}
          round={k.current.round}
          initial={k.current.answers}
          initialLater={k.current.later}
          onFinish={() => {
            const a = finishKentei(KENTEI_ROUNDS)
            if (a) {
              const qs = KENTEI_ROUNDS[a.round - 1]
              // 先生のアカウントで試したときは、先生の画面の「検定の結果」に入れない
              if (!teacher) logKentei({ round: a.round, score: a.score, passed: a.passed, wrong: qs.filter((q, i) => a.answers[i] !== q.answer).map((q) => q.no), at: a.at })
              reload()
              setView({ kind: 'result', at: a.at })
            }
          }}
          onLeave={() => {
            reload()
            setView({ kind: 'start' })
          }}
        />
      ) : view.kind === 'result' && k.attempts.some((a) => a.at === view.at) ? (
        <Result
          attempt={k.attempts.find((a) => a.at === view.at)!}
          everPassed={k.passed}
          nextRound={k.current?.round ?? nextRound(k)}
          resuming={!!k.current}
          onToggle={(no) => {
            toggleChecked(view.at, no)
            reload()
          }}
          onNext={() => {
            // とちゅうの回があるときは、それを消さずに つづきから
            if (!k.current) startKentei(nextRound(k))
            reload()
            setView({ kind: 'test' })
          }}
          onList={() => setView({ kind: 'start' })}
        />
      ) : (
        <Start
          state={state}
          allowed={canTakeKentei(state) || teacher}
          onStart={() => {
            if (!k.current) startKentei(nextRound(k))
            reload()
            setView({ kind: 'test' })
          }}
          onOpen={(at) => setView({ kind: 'result', at })}
        />
      )}
    </div>
  )
}

// ── はじめの画面 ──
function Start({ state, allowed, onStart, onOpen }: { state: NaviState; allowed: boolean; onStart: () => void; onOpen: (at: number) => void }) {
  const k = kenteiOf(state)
  const round = k.current?.round ?? nextRound(k)
  const answered = k.current?.answers.filter((a) => a !== null).length ?? 0
  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-8 py-8">
      <div className="mx-auto flex max-w-[860px] flex-col gap-5">
        <section className="rounded-[28px] bg-white px-9 py-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#ffd23f] px-3 py-0.5 text-[13px] font-black text-[#5c4200]">単元1〜4</span>
            {k.passed && <span className="rounded-full bg-[#e2f7ec] px-3 py-0.5 text-[13px] font-black text-[#0f7a51]">🎓 合格ずみ</span>}
          </div>
          <h1 className="mt-3 text-[32px] font-black leading-tight">Python ナビ 検定</h1>
          <p className="mt-2 text-[16px] font-bold leading-relaxed text-[#4a4570]">
            ステップ1〜39 で習ったことの まとめの テストだよ。出力に あう プログラムや、プログラムの 出力を、4つから えらぼう。
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-3 text-[15px] font-bold">
            {[
              ['📝', `ぜんぶで ${KENTEI_QUESTIONS}問`],
              ['🎯', `${KENTEI_PASS}問 せいかい（80%）で 合格。合格すると ステップ40 に 進める`],
              ['⏱', '時間は かぎらない。ゆっくり 考えよう'],
              ['💾', 'とちゅうで やめても、つづきから できる'],
            ].map(([icon, t]) => (
              <li key={t} className="flex items-center gap-3 rounded-2xl bg-[#f7f6fc] px-4 py-3">
                <span className="text-[20px]">{icon}</span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="text-[14px] font-bold text-[#6d6893]">
              {allowed
                ? k.current
                  ? `第${round}回の つづき（${answered} / ${KENTEI_QUESTIONS} 答えた）`
                  : `こんどは 第${round}回。合格しなかったら、つぎの回に チャレンジしよう`
                : 'ステップ39 まで おわったら、うけられるよ'}
            </span>
            {allowed ? (
              <button onClick={onStart} className={`h-14 px-8 text-[18px] ${orange}`}>
                {k.current ? 'つづきから ▶' : `第${round}回を はじめる ▶`}
              </button>
            ) : (
              <Link href={`/navi/step/${KENTEI_AFTER_STEP}`} className={`grid h-14 place-items-center px-8 text-[16px] ${plain}`}>
                ステップ{KENTEI_AFTER_STEP} に もどる
              </Link>
            )}
          </div>
        </section>

        {k.attempts.length > 0 && (
          <section className="rounded-[22px] bg-white px-7 py-6 shadow-sm">
            <h2 className="text-[18px] font-black">これまでの けっか</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {[...k.attempts].reverse().map((a) => {
                const wrong = KENTEI_QUESTIONS - a.score
                return (
                  <li key={a.at} className="flex items-center gap-4 rounded-2xl bg-[#f7f6fc] px-4 py-3 font-bold">
                    <span className="w-16 text-[#6d6893]">第{a.round}回</span>
                    <span className="text-[18px] font-black">
                      {a.score} <span className="text-[14px] text-[#6d6893]">/ {KENTEI_QUESTIONS}</span>
                    </span>
                    <span className={`rounded-full px-3 py-0.5 text-[13px] font-black ${a.passed ? 'bg-[#e2f7ec] text-[#0f7a51]' : 'bg-[#fff0e0] text-[#b85a00]'}`}>
                      {a.passed ? '合格' : `あと ${KENTEI_PASS - a.score}問`}
                    </span>
                    <span className="text-[13px] text-[#6d6893]">{new Date(a.at).toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' })}</span>
                    <span className="flex-1" />
                    {wrong > 0 && (
                      <span className="text-[13px] text-[#6d6893]">
                        たしかめた {a.checked.length} / {wrong}
                      </span>
                    )}
                    <button onClick={() => onOpen(a.at)} className={`h-10 px-5 text-[14px] ${plain}`}>
                      見なおす
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        )}
      </div>
    </main>
  )
}

// ── 問題の画面 ──
function Test({
  round,
  initial,
  initialLater,
  onFinish,
  onLeave,
}: {
  round: number
  initial: (number | null)[]
  initialLater: number[]
  onFinish: () => void
  onLeave: () => void
}) {
  const qs = KENTEI_ROUNDS[round - 1]
  const [answers, setAnswers] = useState(initial)
  const [later, setLater] = useState(initialLater)
  // はじめは、まだ答えていない最初の問題から（つづきのとき）
  const [i, setI] = useState(() => Math.max(0, initial.findIndex((a) => a === null)))
  const [confirm, setConfirm] = useState(false)
  const q = qs[i]
  const answered = answers.filter((a) => a !== null).length
  const missing = qs.filter((_, n) => answers[n] === null).map((x) => x.no)

  const pick = useCallback(
    (c: number) => {
      const next = [...answers]
      next[i] = c
      setAnswers(next)
      saveCurrent(next, later)
      // えらんだカードにフォーカスを残さない（スペースキーで前のカードにもどらないように）
      ;(document.activeElement as HTMLElement | null)?.blur()
    },
    [answers, i, later],
  )
  const toggleLater = () => {
    const next = later.includes(q.no) ? later.filter((n) => n !== q.no) : [...later, q.no].sort((a, b) => a - b)
    setLater(next)
    saveCurrent(answers, next)
  }
  const go = useCallback((n: number) => setI(Math.min(qs.length - 1, Math.max(0, n))), [qs.length])

  // キーボード：1〜4 で選ぶ・← → で前・次
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (confirm || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      if (['1', '2', '3', '4'].includes(e.key)) pick(Number(e.key))
      else if (e.key === 'ArrowRight') go(i + 1)
      else if (e.key === 'ArrowLeft') go(i - 1)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [confirm, pick, go, i])

  // 問題がかわったら、選択肢の上にもどす
  const choicesBox = useRef<HTMLDivElement>(null)
  useEffect(() => {
    choicesBox.current?.scrollTo({ top: 0 })
  }, [i])

  return (
    <>
      {/* 上：回・番号のボタン・答え合わせ */}
      <div className="flex flex-none items-center gap-4 border-b border-[#e6e1fa] bg-white px-8 py-2.5">
        <div className="flex-none">
          <div className="text-[12px] font-black tracking-widest text-[#8a6400]">単元1〜4 検定</div>
          <div className="text-[17px] font-black">第{round}回</div>
        </div>
        <div className="flex min-w-0 flex-1 flex-wrap gap-1">
          {qs.map((x, n) => {
            const done = answers[n] !== null
            const now = n === i
            return (
              <button
                key={x.no}
                onClick={() => go(n)}
                title={`問題${x.no}${done ? '（答えた）' : '（まだ）'}${later.includes(x.no) ? '・あとで見なおす' : ''}`}
                className={`relative h-8 w-8 rounded-lg text-[13px] font-black ${
                  done ? 'bg-[#7448f0] text-white' : 'bg-[#f7f6fc] text-[#6d6893] hover:bg-[#efe9ff]'
                } ${now ? 'ring-[3px] ring-[#ffc21a] ring-offset-1' : ''}`}
              >
                {x.no}
                {later.includes(x.no) && <span className="absolute -right-1.5 -top-1.5 text-[13px]">★</span>}
              </button>
            )
          })}
        </div>
        <div className="flex flex-none items-center gap-3">
          <span className="text-[14px] font-bold text-[#6d6893]">
            答えた <b className="text-[18px] text-[#2a2452]">{answered}</b> / {qs.length}
          </span>
          <button onClick={() => setConfirm(true)} className={`h-12 px-6 text-[16px] ${orange}`}>
            答え合わせ
          </button>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[400px_1fr] gap-6 px-8 py-5">
        {/* 左：問題 */}
        <section className="flex min-h-0 flex-col gap-4 overflow-y-auto rounded-[24px] bg-white p-6 shadow-sm [&>*]:shrink-0">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black">問題 {q.no}</span>
            <span className="text-[13px] font-bold text-[#6d6893]">
              {q.no} / {qs.length}
            </span>
          </div>
          <p className="text-[18px] font-black leading-relaxed">{STEM[q.kind]}</p>
          {q.kind === 'prog' ? (
            <OutputBox text={q.output ?? ''} />
          ) : (
            <>
              <CodeBox code={q.code ?? ''} />
              <p className="text-[13px] font-bold text-[#6d6893]">何も 出ないときは「出力なし」だよ</p>
            </>
          )}
          <span className="flex-1" />
          <button
            onClick={toggleLater}
            className={`h-11 rounded-full text-[14px] font-black ${
              later.includes(q.no) ? 'bg-[#fff6d1] text-[#8a6400] shadow-[inset_0_0_0_2px_#ffc21a]' : 'bg-[#f7f6fc] text-[#6d6893] hover:bg-[#efe9ff]'
            }`}
          >
            {later.includes(q.no) ? '★ あとで見なおす（もう一度 押すと 外す）' : '☆ あとで見なおす'}
          </button>
          <div className="flex gap-3">
            <button disabled={i === 0} onClick={() => go(i - 1)} className={`h-12 flex-1 text-[15px] disabled:opacity-40 ${plain}`}>
              ◀ まえへ
            </button>
            {i < qs.length - 1 ? (
              <button
                onClick={() => go(i + 1)}
                className={`h-12 flex-1 text-[15px] ${answers[i] !== null ? orange : plain}`}
              >
                つぎへ ▶
              </button>
            ) : (
              <button onClick={() => setConfirm(true)} className={`h-12 flex-1 text-[15px] ${orange}`}>
                答え合わせ ▶
              </button>
            )}
          </div>
          <p className="text-center text-[12px] font-bold text-[#9b97b8]">キーボードの 1〜4 で えらべる・← → で 問題を うごける</p>
          <button onClick={onLeave} className="text-[13px] font-bold text-[#6d6893] underline-offset-2 hover:underline">
            とちゅうで やめる（つづきから できる）
          </button>
        </section>

        {/* 右：4つの選択肢 */}
        <div ref={choicesBox} className="grid min-h-0 auto-rows-max grid-cols-2 content-start gap-4 overflow-y-auto pb-2 pr-1">
          {q.choices.map((c, n) => {
            const no = n + 1
            const on = answers[i] === no
            return (
              <button
                key={no}
                onClick={() => pick(no)}
                className={`flex flex-col overflow-hidden rounded-[20px] text-left transition ${
                  on ? 'bg-white shadow-[0_0_0_4px_#7448f0,0_8px_20px_rgba(116,72,240,.25)]' : 'bg-white shadow-[0_0_0_2px_#e6e1fa] hover:shadow-[0_0_0_3px_#b9a4f7]'
                }`}
              >
                <div className={`flex items-center gap-2.5 px-4 py-2.5 ${on ? 'bg-[#7448f0] text-white' : 'bg-[#f7f6fc] text-[#4a4570]'}`}>
                  <span className={`grid h-8 w-8 place-items-center rounded-full text-[17px] font-black ${on ? 'bg-white text-[#7448f0]' : 'bg-white text-[#4a4570] shadow-[inset_0_0_0_2px_#e6e1fa]'}`}>
                    {no}
                  </span>
                  <span className="text-[14px] font-black">{on ? 'これに する' : 'えらぶ'}</span>
                </div>
                {q.kind === 'prog' ? (
                  <pre className="flex-1 overflow-x-auto bg-[#23203b] px-4 py-3 font-mono text-[14px] leading-[1.7] text-[#dcdcf0]">
                    <NaviCode code={c} />
                  </pre>
                ) : (
                  <pre className="flex-1 whitespace-pre-wrap px-4 py-3 font-mono text-[16px] font-bold leading-[1.7]">{c}</pre>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(42,36,82,.55)]">
          <div className="w-[540px] rounded-[28px] bg-white px-8 py-7 shadow-xl">
            <div className="text-[22px] font-black">答え合わせを する？</div>
            {missing.length > 0 ? (
              <>
                <p className="mt-2 text-[15px] font-bold leading-relaxed text-[#c93c3c]">まだ答えていない問題が {missing.length}問 あるよ。答えないと ×に なるよ。</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {missing.map((no) => (
                    <button
                      key={no}
                      onClick={() => {
                        setConfirm(false)
                        go(no - 1)
                      }}
                      className="h-9 w-9 rounded-xl bg-[#fde9e9] text-[14px] font-black text-[#c93c3c] hover:bg-[#fbd5d5]"
                    >
                      {no}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-2 text-[15px] font-bold leading-relaxed text-[#4a4570]">ぜんぶ 答えたね。</p>
            )}
            {later.length > 0 && (
              <p className="mt-3 text-[14px] font-bold text-[#8a6400]">★ あとで見なおす：{later.map((n) => `問題${n}`).join('・')}</p>
            )}
            <p className="mt-3 text-[14px] font-bold text-[#6d6893]">答え合わせを すると、答えは もう かえられないよ。</p>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => setConfirm(false)} className={`h-12 px-6 text-[15px] ${plain}`}>
                もどる
              </button>
              <button onClick={onFinish} className={`h-12 px-6 text-[15px] ${orange}`}>
                答え合わせ ▶
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  )
}

// ── 結果の画面 ──
function Result({
  attempt,
  everPassed,
  nextRound,
  resuming,
  onToggle,
  onNext,
  onList,
}: {
  attempt: KenteiAttempt
  everPassed: boolean
  nextRound: number
  resuming: boolean
  onToggle: (no: number) => void
  onNext: () => void
  onList: () => void
}) {
  const qs = KENTEI_ROUNDS[attempt.round - 1]
  const wrong = useMemo(() => qs.filter((q, n) => attempt.answers[n] !== q.answer).map((q) => q.no), [qs, attempt.answers])
  const [sel, setSel] = useState<number>(wrong[0] ?? 1)
  const player = useRef<PlayerHandle>(null)
  const q = qs[sel - 1]
  const mine = attempt.answers[sel - 1]
  const ok = mine === q.answer
  const sec = kenteiSec(attempt.round, sel)
  const videoId = kenteiVideoId(attempt.round)
  const pct = Math.round((attempt.score / KENTEI_QUESTIONS) * 100)

  const open = (no: number) => {
    setSel(no)
    const s = kenteiSec(attempt.round, no)
    if (s !== null) {
      player.current?.seek(s)
      player.current?.play()
    }
  }

  return (
    <main className="grid min-h-0 flex-1 grid-cols-[400px_1fr] gap-6 px-8 py-5">
      {/* 左：点数と、25問のボタン */}
      <section className="flex min-h-0 flex-col gap-4 overflow-y-auto [&>*]:shrink-0">
        <div className={`rounded-[24px] px-6 py-5 shadow-sm ${attempt.passed ? 'bg-[linear-gradient(135deg,#e2f7ec,#fff)]' : 'bg-white'}`}>
          <div className="text-[13px] font-black tracking-widest text-[#8a6400]">第{attempt.round}回の けっか</div>
          <div className="mt-1 flex items-end gap-2">
            <span className="text-[44px] font-black leading-none">{attempt.score}</span>
            <span className="pb-1 text-[18px] font-black text-[#6d6893]">/ {KENTEI_QUESTIONS}（{pct}%）</span>
          </div>
          <div className="relative mt-3 h-3 rounded-full bg-[#ece9f6]">
            <div className={`h-3 rounded-full ${attempt.passed ? 'bg-[#22b573]' : 'bg-[#ff8a1f]'}`} style={{ width: `${pct}%` }} />
            <div className="absolute -top-1 h-5 w-[3px] rounded bg-[#2a2452]" style={{ left: `${(KENTEI_PASS / KENTEI_QUESTIONS) * 100}%` }} title="合格の線" />
          </div>
          <div className="mt-3 text-[20px] font-black">
            {attempt.passed ? '🎓 合格！ おめでとう！' : `あと ${KENTEI_PASS - attempt.score}問で 合格！`}
          </div>
          <p className="mt-1 text-[14px] font-bold leading-relaxed text-[#4a4570]">
            {wrong.length === 0
              ? 'ぜんぶ せいかい！ すごい！'
              : '× を押して、ちがう所を たしかめよう。わかったら「たしかめた」を押してね。'}
          </p>
        </div>

        <div className="rounded-[24px] bg-white px-6 py-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-black">問題ごとの けっか</span>
            {wrong.length > 0 && (
              <span className="text-[13px] font-bold text-[#6d6893]">
                たしかめた {attempt.checked.length} / {wrong.length}
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {qs.map((x, n) => {
              const right = attempt.answers[n] === x.answer
              const checked = attempt.checked.includes(x.no)
              return (
                <button
                  key={x.no}
                  onClick={() => open(x.no)}
                  className={`relative flex h-14 flex-col items-center justify-center rounded-2xl font-black ${
                    right ? 'bg-[#e2f7ec] text-[#0f7a51]' : checked ? 'bg-[#fff6d1] text-[#8a6400]' : 'bg-[#fde9e9] text-[#c93c3c]'
                  } ${sel === x.no ? 'ring-[3px] ring-[#7448f0] ring-offset-1' : ''}`}
                >
                  <span className="text-[12px] leading-none">{x.no}</span>
                  <span className="text-[20px] leading-tight">{right ? '○' : checked ? '✔' : '×'}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {(!attempt.passed || resuming) && (
            <button onClick={onNext} className={`h-14 text-[17px] ${orange}`}>
              {resuming ? `第${nextRound}回の つづきから ▶` : `第${nextRound}回に チャレンジ ▶`}
            </button>
          )}
          {everPassed && (
            <Link href="/navi" className={`grid h-14 place-items-center text-[17px] ${attempt.passed ? orange : plain}`}>
              ホームへ（ステップ40 へ）▶
            </Link>
          )}
          {!everPassed && (
            <Link href="/navi" className={`grid h-12 place-items-center text-[15px] ${plain}`}>
              ホームへ
            </Link>
          )}
          <button onClick={onList} className="h-10 text-[14px] font-bold text-[#6d6893] underline-offset-2 hover:underline">
            ‹ けっかの いちらんへ
          </button>
        </div>
      </section>

      {/* 右：えらんだ問題の見なおし */}
      <section className="flex min-h-0 flex-col gap-4 overflow-y-auto rounded-[24px] bg-white p-6 shadow-sm [&>*]:shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-[22px] font-black">問題 {q.no}</span>
          <span className={`rounded-full px-3 py-0.5 text-[14px] font-black ${ok ? 'bg-[#e2f7ec] text-[#0f7a51]' : 'bg-[#fde9e9] text-[#c93c3c]'}`}>
            {ok ? '○ せいかい' : mine === null ? '× 答えなかった' : '× ざんねん'}
          </span>
          <span className="flex-1" />
          {!ok && (
            <button
              onClick={() => onToggle(q.no)}
              className={`h-11 rounded-full px-5 text-[15px] font-black ${
                attempt.checked.includes(q.no) ? 'bg-[#22b573] text-white shadow-[0_4px_0_#178a56]' : 'bg-white text-[#0f7a51] shadow-[inset_0_0_0_2px_#22b573,0_3px_0_#bfe9d3]'
              }`}
            >
              {attempt.checked.includes(q.no) ? '✔ たしかめた' : 'わかったら ✔ たしかめた'}
            </button>
          )}
        </div>
        <p className="text-[16px] font-black">{STEM[q.kind]}</p>
        {q.kind === 'prog' ? <OutputBox text={q.output ?? ''} /> : <CodeBox code={q.code ?? ''} />}

        <div className={`grid gap-4 ${ok ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {!ok && (
            <Compare
              label={mine === null ? 'きみの答え（なし）' : `きみの答え（${mine}）`}
              tone="bad"
              kind={q.kind}
              text={mine === null ? '' : q.choices[mine - 1]}
              other={q.choices[q.answer - 1]}
            />
          )}
          <Compare label={`正しい答え（${q.answer}）`} tone="good" kind={q.kind} text={q.choices[q.answer - 1]} other={!ok && mine !== null ? q.choices[mine - 1] : null} />
        </div>
        {!ok && mine !== null && q.kind === 'prog' && (
          <p className="text-[13px] font-bold text-[#6d6893]">色がついた行が、2つの コードで ちがう所だよ。どこが ちがうと、出力が かわるのかな？</p>
        )}

        <div className="mt-1 rounded-[18px] bg-[#f7f6fc] p-4">
          <div className="mb-2 text-[14px] font-black">解説動画</div>
          {videoId ? (
            <>
              <YouTubePlayer ref={player} videoId={videoId} startAt={sec ?? 0} onTime={() => {}} onEnded={() => {}} />
              {sec === null && <p className="mt-2 text-[13px] font-bold text-[#6d6893]">この問題の解説は、まだ じゅんびちゅう</p>}
            </>
          ) : (
            <p className="text-[14px] font-bold text-[#6d6893]">解説動画は いま じゅんびちゅう。できたら、問題の ボタンから その問題の所が 見られるよ。</p>
          )}
        </div>
      </section>
    </main>
  )
}

function OutputBox({ text }: { text: string }) {
  return (
    <div className="overflow-hidden rounded-[16px] shadow-[0_0_0_2px_#e6e1fa]">
      <div className="bg-[#f7f6fc] px-4 py-1.5 text-[12px] font-black tracking-widest text-[#6d6893]">出力</div>
      <pre className="whitespace-pre-wrap bg-white px-4 py-3 font-mono text-[16px] font-bold leading-[1.7]">{text}</pre>
    </div>
  )
}

function CodeBox({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto rounded-[16px] bg-[#23203b] px-4 py-3 font-mono text-[14px] leading-[1.7] text-[#dcdcf0]">
      <NaviCode code={code} />
    </pre>
  )
}

// 見なおしの1つ（きみの答え・正しい答え）。other とちがう行に色をつける
function Compare({ label, tone, kind, text, other }: { label: string; tone: 'good' | 'bad'; kind: KenteiQuestion['kind']; text: string; other: string | null }) {
  const lines = text.split('\n')
  const changed = other !== null ? diffLines(lines, other.split('\n')).a : new Set<number>()
  const head = tone === 'good' ? 'bg-[#22b573] text-white' : 'bg-[#ef5a5a] text-white'
  const mark = tone === 'good' ? 'bg-[rgba(34,181,115,.35)]' : 'bg-[rgba(239,90,90,.4)]'
  return (
    <div className="overflow-hidden rounded-[16px]">
      <div className={`px-4 py-1.5 text-[13px] font-black ${head}`}>{label}</div>
      {text === '' ? (
        <div className="bg-[#f7f6fc] px-4 py-3 text-[14px] font-bold text-[#6d6893]">答えなかった</div>
      ) : kind === 'prog' ? (
        <pre className="overflow-x-auto bg-[#23203b] py-3 font-mono text-[14px] leading-[1.7] text-[#dcdcf0]">
          {lines.map((l, n) => (
            <div key={n} className={`px-4 ${changed.has(n) ? mark : ''}`}>
              <NaviCode code={l || ' '} />
            </div>
          ))}
        </pre>
      ) : (
        <pre className="whitespace-pre-wrap bg-white px-4 py-3 font-mono text-[16px] font-bold leading-[1.7] shadow-[inset_0_0_0_2px_#e6e1fa]">{text}</pre>
      )}
    </div>
  )
}
