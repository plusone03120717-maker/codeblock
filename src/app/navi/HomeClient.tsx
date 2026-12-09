'use client'

// Python ナビのホーム：ナビ（VTuber）が「前回のつづき」と、つぎにやること1つを案内する
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { NaviHeader } from '@/components/navi/NaviHeader'
import { NAVI_STEPS, getNaviStep, nextReadyStep, prevReadyStep, readyStep } from '@/data/navi/steps'
import { UNIT_NAMES, inStep, videoLabel, type NaviStep } from '@/lib/navi/types'
import {
  catchUpSkipped,
  codeblockCompleted,
  fmtTime,
  loadNavi,
  needTypeQuiz,
  nextAction,
  resumeFrom,
  saveNavi,
  stepProgress,
  type NaviState,
  type NextAction,
} from '@/lib/navi/progress'
import { useAuth } from '@/contexts/AuthContext'
import { useNaviVoice } from '@/components/navi/useNaviVoice'
import { useBreathing } from '@/components/navi/useBreathing'
import { IchikaLive } from '@/components/navi/IchikaLive'
import { naviLessonLabel } from '@/data/navi/finish31'
import { FIRST_TIME_SPEECH, REVIEW_RIGHT_SPEECH, REVIEW_WRONG_SPEECH, byeSpeech, kenteiSpeech, newStepSpeech, returnSpeech } from '@/lib/navi/speech'
import { liveSet } from '@/lib/navi/teacherLog'
import { TypeQuiz } from '@/components/navi/TypeQuiz'
import Link from 'next/link'
import { KENTEI_AFTER_STEP, KENTEI_PASS, KENTEI_QUESTIONS, canTakeKentei, kenteiLocks, kenteiOf, nextRound } from '@/lib/navi/kentei'
import { isAdminEmail } from '@/utils/admin'

// ステップの数（単元ごと）：本編 U1〜U6（steps.json から）
const UNIT_STEPS: Record<number, NaviStep[]> = NAVI_STEPS.reduce<Record<number, NaviStep[]>>((m, s) => ({ ...m, [s.unit]: [...(m[s.unit] ?? []), s] }), {})

function actionTitle(step: NaviStep, a: NextAction): string {
  if (a.kind === 'video') return a.from > 0 ? `${videoLabel(step)} を ${fmtTime(inStep(step, resumeFrom(a.from)))} から` : `${videoLabel(step)} を見ながら打とう`
  if (a.kind === 'section') return `「${step.sections[a.index].title}」の結果を出そう`
  if (a.kind === 'codeblock') return a.mission > 0 ? `${naviLessonLabel(a.lessonId)} の ${a.mission + 1}問目から` : `${naviLessonLabel(a.lessonId)} をやろう`
  return 'つぎのステップへ'
}

function actionHref(step: NaviStep, a: NextAction): string {
  if (a.kind === 'codeblock') return a.mission > 0 ? `/lesson/${a.lessonId}/editor` : `/lesson/${a.lessonId}`
  if (a.kind === 'next-step') return `/navi/step/${nextReadyStep(step.step) ?? step.step + 1}`
  return `/navi/step/${step.step}`
}

// いまのステップ・つぎにやること・はじめてか・おさらいがあるか
function derive(state: NaviState, hold: boolean) {
  // ステップのデータがまだ無いときは、ある最初のステップへ
  // 準備中のステップにいるときは、次の準備できているステップへ
  // 検定に合格するまでは、ステップ39 のまま（39 をおえていれば、つぎにやることは検定）
  const step = (hold ? getNaviStep(KENTEI_AFTER_STEP) : getNaviStep(readyStep(state.current))) ?? NAVI_STEPS[0]
  const p = stepProgress(state, step.step)
  const action = nextAction(step, p)
  // はじめて＝まだどのステップも何もしていない（ステップ1をクリアしたあとに「はじめまして」にもどらないように）
  const started = Object.values(state.steps).some((sp) => sp.videoPos > 0 || sp.passed.length > 0 || sp.done)
  const firstTime = state.sessions.length === 0 && !started
  // 新しいステップのはじめ（前のステップをクリアしてきた）
  const newStep = !firstTime && p.videoPos === 0 && p.passed.length === 0 && !p.videoDone
  const prev = prevReadyStep(step.step)
  const prevDone = prev !== null && !!state.steps[prev]?.done
  const returning = state.sessions.length > 0
  const last = state.sessions[state.sessions.length - 1]
  const lastStep = last ? getNaviStep(last.step) : undefined
  const needReview = !!lastStep?.review && state.reviewAnswered[last.step] === false
  // ステップ9のあとは、データ型のミニテストも（卒業するまで・1日1回）
  const needQuiz = !firstTime && needTypeQuiz(state)
  return { step, p, action, firstTime, newStep, prev, prevDone, returning, lastStep, needReview, needQuiz }
}

// 動画の前にやること（吹き出しと「つぎにやること」に出す）
function beforeLabel(needReview: boolean, needQuiz: boolean): string {
  return [needReview && 'おさらい1問', needQuiz && 'データ型ミニテスト'].filter(Boolean).join('と')
}

export function HomeClient() {
  const router = useRouter()
  const { user } = useAuth()
  const [state, setState] = useState<NaviState | null>(null)
  const [review, setReview] = useState<{ step: NaviStep; q: NonNullable<NaviStep['review']>; picked: number | null } | null>(null)
  // おさらいに答えたあとの、いちかのひとこと。「つづきへ」は話しおわってから進む
  const reviewTalk = useRef<Promise<void> | null>(null)
  const [leaving, setLeaving] = useState(false)
  const [quiz, setQuiz] = useState(false)
  const voice = useNaviVoice()
  // 「今日はおわる」からもどってきたとき（?bye=1）は、いちかがねぎらう
  const [bye, setBye] = useState(false)
  // いちかの呼吸とゆらぎ（計算アプリと同じ動き）
  const rig = useRef<HTMLDivElement>(null)
  useBreathing(rig, voice.speaking, state !== null)

  useEffect(() => {
    // ブラウザの保存（localStorage）は表示のあとでしか読めないので、ここで1回だけ入れる
    const loaded = loadNavi()
    if (catchUpSkipped(loaded, NAVI_STEPS)) saveNavi(loaded)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(loaded)
    if (new URLSearchParams(window.location.search).get('bye')) {
      setBye(true)
      // 開き直したときは、ふつうの「おかえり」にもどす
      window.history.replaceState(null, '', '/navi')
    } else {
      // 先生の画面（いまの教室）に「ホームにいる」と送る（「今日はおわる」のあとは送らない）
      liveSet({ step: kenteiLocks(loaded, loaded.current) ? KENTEI_AFTER_STEP : loaded.current, where: 'home' })
    }
  }, [])

  // 合格するまで、ステップ40 から先は止める（先生のアカウントは止めない）
  // locked＝まだ合格していない生徒。gate＝39 をおえて検定を待っている。hold＝ホームをステップ39 にとどめる
  const locked = !!state && !isAdminEmail(user?.email) && !kenteiOf(state).passed
  const gate = locked && !!state && canTakeKentei(state)
  const hold = gate || (locked && !!state && kenteiLocks(state, readyStep(state.current)))
  const kentei = state ? kenteiOf(state) : null
  const kenteiRound = kentei ? (kentei.current?.round ?? nextRound(kentei)) : 1
  // ナビが声で言う文（吹き出しと同じ中身を、読みまちがえない書き方にしたもの）
  const d = state ? derive(state, hold) : null
  const lastSession = state?.sessions[state.sessions.length - 1]
  const speech = !d
    ? ''
    : bye
      ? byeSpeech(lastSession?.learned.length ?? 0)
      : d.firstTime
      ? FIRST_TIME_SPEECH
      : gate
        ? kenteiSpeech({ round: kenteiRound, resuming: !!kentei?.current, tried: (kentei?.attempts.length ?? 0) > 0, needReview: d.needReview, needQuiz: d.needQuiz })
      : d.newStep
        ? newStepSpeech(d.step, d.action, { returning: d.returning, prev: d.prevDone ? d.prev : null, needReview: d.needReview, needQuiz: d.needQuiz })
        : returnSpeech(d.step, d.action, d.p.videoPos, d.needReview, d.needQuiz)

  // ホームを開いたら、ナビが話す（声オフのときは話さない。オンにもどしたら、もう一度話す）
  const { ready: voiceReady, off: voiceOff, speak } = voice
  useEffect(() => {
    if (speech && voiceReady && !voiceOff) speak(speech)
  }, [speech, voiceReady, voiceOff, speak])

  if (!state || !d) return null

  const { step, p, action, firstTime, newStep, prev, prevDone, returning, lastStep, needReview, needQuiz } = d
  const before = beforeLabel(needReview, needQuiz)
  // 新しいステップのはじめは、いまクリアしてきたステップでわかったことを見せる（前回のおわりの記録より新しいので）
  const learnedFrom = (newStep && prevDone && prev !== null ? getNaviStep(prev) : undefined) ?? lastStep
  const name = user?.displayName ?? ''
  const completed = codeblockCompleted()

  const learnedToday = lastSession?.learned.length ?? 0
  const bubble = bye ? (
    <>
      おつかれさま{name && `、${name}さん`}！ 今日も よくがんばったね。
      <br />
      {learnedToday > 0 && (
        <>
          わかったことが <b>{learnedToday}つ</b> ふえたよ。
          <br />
        </>
      )}
      つぎに来たら、<b>{gate ? '単元1〜4 検定' : actionTitle(step, action)}</b>！
      <br />
      またね！
    </>
  ) : gate ? (
    <>
      おかえり{name && `、${name}さん`}！
      <br />
      {kentei?.current ? (
        <>
          前回は <em className="not-italic text-[#7448f0]">検定の 第{kenteiRound}回</em> の とちゅうで おわりにしたね。
        </>
      ) : (kentei?.attempts.length ?? 0) > 0 ? (
        <>
          つぎは <em className="not-italic text-[#7448f0]">検定の 第{kenteiRound}回</em> だよ。
        </>
      ) : (
        <>
          ステップ{KENTEI_AFTER_STEP} まで ぜんぶ クリア、すごいね！ つぎは <em className="not-italic text-[#7448f0]">単元1〜4 検定</em> だよ。
        </>
      )}
      <br />
      {KENTEI_QUESTIONS}問のうち <b>{KENTEI_PASS}問 せいかい</b>で合格すると、ステップ{KENTEI_AFTER_STEP + 1} に進めるよ。
      <br />
      {before && (
        <>
          <b>{before}</b>のあと、
        </>
      )}
      「はじめる」を押してね。
    </>
  ) : firstTime ? (
    <>
      はじめまして{name && `、${name}さん`}！ いちかだよ。
      <br />
      プログラミングは、コンピューターへの<em className="not-italic text-[#7448f0]">命令を文字で書くこと</em>。
      <br />
      Python は AI などでも使われていて、短く書けるのがいいところ。Scratch のブロックが文字になったと思ってね。
      <br />
      「はじめる」を押してみよう！
    </>
  ) : newStep ? (
    <>
      {returning && <>おかえり{name && `、${name}さん`}！ </>}
      {prevDone && <>ステップ{prev}、クリアおめでとう！</>}
      {(returning || prevDone) && <br />}
      つぎは <em className="not-italic text-[#7448f0]">ステップ{step.step}「{step.title}」</em>だよ。
      <br />
      {before && (
        <>
          <b>{before}</b>のあと、
        </>
      )}
      <b>{actionTitle(step, action)}</b>！<br />
      「はじめる」を押してね。
    </>
  ) : (
    <>
      おかえり{name && `、${name}さん`}！
      <br />
      {action.kind === 'video' && action.from > 0 && step.video ? (
        <>
          前回は <em className="not-italic text-[#7448f0]">{videoLabel(step)}</em> の{' '}
          <mark className="bg-[linear-gradient(transparent_60%,#ffd23f_60%)]">{fmtTime(inStep(step, p.videoPos))}</mark> でおわりにしたね。
        </>
      ) : (
        <>前回のつづきから始めよう。</>
      )}
      <br />
      {before && (
        <>
          <b>{before}</b>のあと、
        </>
      )}
      <b>{actionTitle(step, action)}</b>！<br />
      「はじめる」を押してね。
    </>
  )

  const start = () => {
    voice.stop()
    if (needReview && lastStep?.review) setReview({ step: lastStep, q: lastStep.review, picked: null })
    else if (needQuiz) setQuiz(true)
    else router.push(gate ? '/navi/kentei' : actionHref(step, action))
  }

  const required = step.sections.map((_, i) => i).filter((i) => !step.sections[i].optional)
  const requiredPassed = required.filter((i) => p.passed.includes(i)).length
  const sectionsLeft = required.filter((i) => !p.passed.includes(i)).map((i) => step.sections[i])
  const after: string[] = []
  if (gate) after.push(`${KENTEI_PASS}問 せいかいで 合格`)
  else if (action.kind === 'video' && sectionsLeft.length > 0) after.push(`「${sectionsLeft[sectionsLeft.length - 1].title}」までの結果を出す`)
  const lessonsLeft = step.codeblock.filter((id) => !completed.includes(id))
  if (!gate && action.kind !== 'codeblock' && lessonsLeft.length > 0) after.push(lessonsLeft.map(naviLessonLabel).join('・'))
  after.push(`ステップ${nextReadyStep(step.step) ?? step.step + 1} へ`)

  // いちかの表情と会話文（おさらいの回答時は応答文に合わせてバンザイ等を引き出す）
  const ichikaMood = bye ? 'smile' : review && review.picked !== null ? (review.picked === review.q.answer ? 'smile' : 'x_troubled') : null
  const ichikaSpeech =
    review && review.picked !== null ? (review.picked === review.q.answer ? REVIEW_RIGHT_SPEECH : REVIEW_WRONG_SPEECH) : speech

  return (
    <div className="flex h-screen flex-col">
      <NaviHeader step={step.step} unit={step.unit} name={name} />
      <div className="grid min-h-0 flex-1 grid-cols-[440px_1fr] gap-6 px-8 py-6">
        <section className="relative flex flex-col overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#d6eefb_0%,#eef7fd_70%,#fff_100%)] p-[22px] shadow-sm">
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1.5 pr-3.5 text-sm font-black shadow-sm">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#ffd23f] text-[15px] font-black text-[#8a6400]">+</span>いちか
            </span>
            {!voice.unavailable && <VoiceControls voice={voice} />}
          </div>
          {/* いちかは LivLiv Player で動かす（首・目・まばたき・口・表情）。使えないときは今までの絵（下の fallback） */}
          <IchikaLive
            stream={voice.stream}
            mood={ichikaMood}
            speech={ichikaSpeech}
            speaking={voice.speaking}
            fallback={
              <>
                {/* 話しているあいだは「ふつう」と「話す」を声の大きさで切りかえる（目の形が同じ2枚）。3枚とも先に読みこんでおく */}
                {/* 呼吸とゆらぎは、3枚まとめて動かす（足もとを中心に） */}
                <div ref={rig} className="pointer-events-none absolute inset-0 origin-[50%_85%] will-change-transform">
                  {(['smile', 'normal', 'talk'] as const).map((face) => {
                    const show = voice.speaking ? (voice.mouthOpen ? 'talk' : 'normal') : 'smile'
                    return (
                      <Image
                        key={face}
                        src={`/navi/bob_${face}.webp`}
                        alt={face === 'smile' ? 'いちか' : ''}
                        width={520}
                        height={520}
                        unoptimized
                        priority
                        className={`pointer-events-none absolute left-1/2 top-10 w-[520px] max-w-none -translate-x-1/2 ${show === face ? 'opacity-100' : 'opacity-0'}`}
                      />
                    )
                  })}
                </div>
              </>
            }
          />
          <div className="absolute inset-x-0 bottom-0 z-[1] h-[330px] bg-[linear-gradient(transparent,rgba(255,255,255,.95)_45%)]" />
          <div className="relative z-10 mt-auto rounded-[20px] bg-white px-5 py-4 text-base font-bold leading-[1.75] shadow-sm">{bubble}</div>
        </section>

        <main className="flex min-w-0 flex-col gap-5">
          <div className="flex items-end justify-between">
            <h1 className="text-[30px] font-black leading-tight">今日やること</h1>
            <span className="rounded-full bg-white px-[18px] py-2 text-sm font-bold shadow-sm">
              単元：<b className="text-[#7448f0]">{UNIT_NAMES[step.unit]}</b>
            </span>
          </div>

          <section className="rounded-[22px] bg-white px-7 pb-6 pt-6 shadow-sm">
            <div className="flex items-center gap-3">
              <h2 className="text-[19px] font-black">{gate ? '単元1〜4 検定' : `ステップ${step.step}　${step.title}`}</h2>
              {!firstTime && (
                <span className="rounded-full bg-[#ffd23f] px-3 py-0.5 text-[13px] font-bold text-[#5c4200]">
                  {gate ? (kentei?.current ? '前回のつづき' : `第${kenteiRound}回`) : newStep ? '新しいステップ' : '前回のつづき'}
                </span>
              )}
              <span className="ml-auto text-[13px] font-bold text-[#6d6893]">おわるときは「🏁 今日はおわる」を押してね。次はそこからつづくよ</span>
            </div>
            <div className="mt-4 grid grid-cols-[1.5fr_1fr] gap-[18px]">
              <div className="flex flex-col gap-3 rounded-[20px] border-2 border-[#ffc21a] px-[22px] py-[18px] shadow-[0_0_0_6px_#fff6d1]">
                <div className="text-[13px] font-black tracking-widest text-[#8a6400]">
                  <span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full bg-[#ffd23f] text-[13px] text-[#5c4200]">1</span>つぎにやること
                </div>
                <div className="text-[21px] font-black leading-snug">
                  {before && `${before.replace('と', ' → ')} → `}
                  {gate ? (kentei?.current ? `検定の 第${kenteiRound}回を つづきから` : `検定の 第${kenteiRound}回を 受けよう`) : actionTitle(step, action)}
                </div>
                {gate ? (
                  <KenteiTries state={state} />
                ) : step.video && (
                  <Bar
                    label="動画"
                    value={p.videoDone ? 1 : Math.max(0, p.videoPos - (step.video.start ?? 0)) / (step.video.end - (step.video.start ?? 0))}
                    text={p.videoDone ? '最後まで見た' : `${fmtTime(Math.max(0, p.videoPos - (step.video.start ?? 0)))} / ${fmtTime(step.video.length)}`}
                    color="#ff8a1f"
                  />
                )}
                {!gate && <Bar label="見出しの結果" value={requiredPassed / required.length} text={`${requiredPassed} / ${required.length}`} color="#22b573" />}
                <div className="mt-1 flex items-center justify-between gap-3">
                  {gate ? (
                    <span className="text-[13.5px] font-bold text-[#6d6893]">
                      合格すると、ステップ{KENTEI_AFTER_STEP + 1} に
                      <br />
                      進めるようになるよ
                    </span>
                  ) : newStep ? (
                    <span className="text-[13.5px] font-bold text-[#6d6893]">
                      動画を見ながら、
                      <br />
                      同じコードを打っていこう
                    </span>
                  ) : (
                    <span className="text-[13.5px] font-bold text-[#6d6893]">
                      エディターに打ったコードも、
                      <br />
                      そのまま残っているよ{action.kind === 'video' && p.videoPos > 0 ? '（10秒もどして再生）' : ''}
                    </span>
                  )}
                  <button onClick={start} className="h-14 flex-none whitespace-nowrap rounded-full bg-[#ff8a1f] px-7 text-[17px] font-black text-white shadow-[0_5px_0_#db6500]">
                    はじめる ▶
                  </button>
                </div>
              </div>
              <div className="rounded-[20px] bg-[#faf9fe] px-5 py-[18px]">
                {learnedFrom && learnedFrom.learn.length > 0 && (
                  <div className="mb-3.5 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[13px] font-bold text-[#6d6893]">
                      {learnedFrom === lastStep ? '前回わかったこと' : `ステップ${learnedFrom.step}でわかったこと`}
                    </span>
                    {learnedFrom.learn.slice(0, 3).map((l) => (
                      <span key={l} className="rounded-full bg-[#e2f7ec] px-2.5 py-0.5 text-[13px] font-bold text-[#11845a]">
                        ✔ {l}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mb-2 text-[13px] font-bold text-[#6d6893]">そのあとは</div>
                <ol className="flex flex-col gap-3">
                  {after.map((t, i) => (
                    <li key={t} className="flex items-start gap-3 text-[15px] font-black leading-snug">
                      <span className="grid h-[26px] w-[26px] flex-none place-items-center rounded-full bg-[#e6e2f3] text-[13px] text-[#6d6893]">
                        {i === after.length - 1 ? '→' : i + 2}
                      </span>
                      {t}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {canTakeKentei(state) && !gate && <KenteiEntry state={state} />}

          <section className="rounded-[22px] bg-white px-7 py-6 shadow-sm">
            <div className="flex items-center">
              <h2 className="text-[19px] font-black">一本道</h2>
              <div className="ml-auto flex gap-4 text-[12.5px] font-bold text-[#6d6893]">
                <span>🟩 クリア</span>
                <span>🟨 いまここ</span>
                <span>⬜ 準備中</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3">
              {Object.entries(UNIT_STEPS).map(([u, steps]) => (
                <div key={u} className="flex gap-0.5" style={{ flex: steps.length }}>
                  {steps.map((s) => {
                    const sp = stepProgress(state, s.step)
                    const cls = sp.done
                      ? 'bg-[#22b573]'
                      : s.step === step.step
                        ? 'bg-[#ffd23f] shadow-[0_0_0_3px_#fff0b3]'
                        : s.planned
                          ? 'border border-dashed border-[#d6d1ec] bg-white'
                          : 'bg-[#ece9f6]'
                    return <span key={s.step} title={`ステップ${s.step}　${s.title}${s.planned ? '（準備中）' : ''}`} className={`h-3.5 flex-1 rounded ${cls}`} />
                  })}
                </div>
              ))}
              <span className="flex-none text-xs font-bold text-[#6d6893]">… つづく</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {Object.entries(UNIT_NAMES).map(([u, n]) => (
                <span
                  key={u}
                  className={`rounded-full px-3 py-0.5 text-[13.5px] font-bold ${Number(u) === step.unit ? 'bg-[#ffd23f] text-[#5c4200]' : 'bg-[#f7f6fc] text-[#6d6893]'}`}
                >
                  {u} {n}
                </span>
              ))}
              <span className="rounded-full bg-[#f7f6fc] px-3 py-0.5 text-[13.5px] font-bold text-[#6d6893]">7〜12 つづき</span>
              <span className="rounded-full bg-[#fff6d1] px-3 py-0.5 text-[13.5px] font-bold text-[#8a6400]">★ 作品の月（ずっと）</span>
            </div>
          </section>
        </main>
      </div>

      {review && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(42,36,82,.55)]">
          <div className="w-[520px] rounded-[28px] bg-white px-8 py-7 shadow-xl">
            <div className="text-[13px] font-black tracking-widest text-[#8a6400]">前回のおさらい（1問）</div>
            <div className="mt-2 text-[20px] font-black">{review.q.question}</div>
            <div className="mt-4 flex flex-col gap-2">
              {review.q.choices.map((c, i) => {
                const picked = review.picked !== null
                const right = i === review.q.answer
                const cls = !picked
                  ? 'bg-[#f7f6fc] hover:bg-[#efe9ff]'
                  : right
                    ? 'bg-[#e2f7ec] text-[#0f7a51] shadow-[inset_0_0_0_2px_#22b573]'
                    : i === review.picked
                      ? 'bg-[#fde9e9] text-[#c93c3c]'
                      : 'bg-[#f7f6fc] text-[#9b97b8]'
                return (
                  <button
                    key={c}
                    disabled={picked}
                    onClick={() => {
                      setReview({ ...review, picked: i })
                      reviewTalk.current = voice.off ? null : speak(i === review.q.answer ? REVIEW_RIGHT_SPEECH : REVIEW_WRONG_SPEECH)
                    }} className={`rounded-2xl px-4 py-3 text-left text-[16px] font-bold ${cls}`}>
                    {picked && right ? '✔ ' : ''}
                    {c}
                  </button>
                )
              })}
            </div>
            {review.picked !== null && (
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[15px] font-black">{review.picked === review.q.answer ? 'せいかい！ よく覚えていたね' : 'おしい！ 正しいのは ✔ の答えだよ'}</span>
                <button
                  disabled={leaving}
                  onClick={async () => {
                    const s = loadNavi()
                    s.reviewAnswered[review.step.step] = true
                    saveNavi(s)
                    // いちかが話しているあいだは、話しおわってから進む（長くても10秒まで）
                    setLeaving(true)
                    if (reviewTalk.current) await Promise.race([reviewTalk.current, new Promise((r) => setTimeout(r, 10000))])
                    if (needQuiz) {
                      setLeaving(false)
                      setReview(null)
                      setQuiz(true)
                    } else router.push(gate ? '/navi/kentei' : actionHref(step, action))
                  }}
                  className="h-12 rounded-full bg-[#ff8a1f] px-6 font-black text-white shadow-[0_5px_0_#db6500] disabled:opacity-70"
                >
                  {leaving && voice.speaking ? 'いちかの話をきいてね…' : 'つづきへ ▶'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {quiz && (
        <TypeQuiz
          count={state.typeQuiz?.count ?? 0}
          streak={state.typeQuiz?.streak ?? 0}
          speak={voice.off ? null : speak}
          speaking={voice.speaking}
          onDone={() => router.push(gate ? '/navi/kentei' : actionHref(step, action))}
        />
      )}
    </div>
  )
}

// 声のボタン：「もう一度きく／とめる」と「声 オン／オフ」。
// ブラウザが自動で鳴らすのを止めたときは、「ナビの声をきく」を目立たせる
function VoiceControls({ voice }: { voice: ReturnType<typeof useNaviVoice> }) {
  const pill = 'inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-black shadow-sm'
  return (
    <div className="flex items-center gap-2">
      {!voice.off &&
        (voice.blocked ? (
          <button onClick={voice.replay} className={`${pill} animate-pulse bg-[#ff8a1f] text-white`}>
            🔊 いちかの声をきく
          </button>
        ) : voice.speaking ? (
          <button onClick={voice.stop} className={`${pill} bg-white text-[#2a2452]`}>
            ■ とめる
          </button>
        ) : (
          <button onClick={voice.replay} className={`${pill} bg-white text-[#2a2452]`}>
            🔊 もう一度きく
          </button>
        ))}
      <button
        onClick={voice.toggleOff}
        aria-pressed={!voice.off}
        className={`${pill} ${voice.off ? 'bg-white/70 text-[#6d6893]' : 'bg-white text-[#2a2452]'}`}
      >
        声 <span className={`rounded-full px-2 py-px text-[12px] ${voice.off ? 'bg-[#ece9f6] text-[#6d6893]' : 'bg-[#22b573] text-white'}`}>{voice.off ? 'オフ' : 'オン'}</span>
      </button>
    </div>
  )
}

function Bar({ label, value, text, color }: { label: string; value: number; text: string; color: string }) {
  return (
    <div className="grid grid-cols-[96px_1fr_100px] items-center gap-2.5">
      <span className="text-[13px] font-bold text-[#6d6893]">{label}</span>
      <span className="h-2.5 overflow-hidden rounded-full bg-[#ece9f6]">
        <i className="block h-full rounded-full" style={{ width: `${Math.min(100, Math.round(value * 100))}%`, background: color }} />
      </span>
      <span className="text-right text-sm font-bold text-[#6d6893]">{text}</span>
    </div>
  )
}


// 合格するまでのホームで、いままでに受けた回と点数を出す
function KenteiTries({ state }: { state: NaviState }) {
  const k = kenteiOf(state)
  if (k.attempts.length === 0) return <p className="text-[14px] font-bold text-[#6d6893]">ステップ1〜{KENTEI_AFTER_STEP} の まとめの {KENTEI_QUESTIONS}問。まちがえた問題は、あとで見なおせるよ</p>
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 text-[13px] font-bold text-[#6d6893]">いままで</span>
      {k.attempts.slice(-6).map((a) => (
        <span key={a.at} className="rounded-full bg-[#f2effb] px-2.5 py-0.5 text-[13px] font-bold text-[#4a4570]">
          第{a.round}回 {a.score}点
        </span>
      ))}
    </div>
  )
}

// 単元1〜4 検定の入口（ステップ39 をおえたら出す）
function KenteiEntry({ state }: { state: NaviState }) {
  const k = kenteiOf(state)
  const best = k.attempts.reduce((m, a) => Math.max(m, a.score), 0)
  const text = k.passed
    ? `合格ずみ（いちばん よかった点：${best} / ${KENTEI_QUESTIONS}）`
    : k.current
      ? `第${k.current.round}回の とちゅう。つづきから できるよ`
      : k.attempts.length > 0
        ? `つぎは 第${nextRound(k)}回。${KENTEI_PASS}問 せいかいで 合格！`
        : `ステップ1〜39 の まとめ。${KENTEI_QUESTIONS}問で、${KENTEI_PASS}問 せいかいなら 合格！`
  return (
    <section className={`flex items-center gap-4 rounded-[22px] px-7 py-4 shadow-sm ${k.passed ? 'bg-white' : 'bg-[#fff6d1] shadow-[inset_0_0_0_2px_#ffc21a]'}`}>
      <span className="text-[28px]">{k.passed ? '🎓' : '📝'}</span>
      <div className="min-w-0 flex-1">
        <div className="text-[17px] font-black">単元1〜4 検定</div>
        <div className="text-[14px] font-bold text-[#6d6893]">{text}</div>
      </div>
      <Link
        href="/navi/kentei"
        className={`flex h-12 flex-none items-center whitespace-nowrap rounded-full px-6 text-[15px] font-black ${
          k.passed ? 'bg-white text-[#4a4570] shadow-[inset_0_0_0_2px_#e6e1fa,0_3px_0_#e6e1fa]' : 'bg-[#ff8a1f] text-white shadow-[0_5px_0_#db6500]'
        }`}
      >
        {k.passed ? '見なおす' : k.current ? 'つづきから ▶' : '検定へ ▶'}
      </Link>
    </section>
  )
}
