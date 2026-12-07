// ナビ（ホームの VTuber）が声で言う文。
// 画面の吹き出しと同じ中身を、読みまちがえない書き方にしたもの。
// ・生徒の名前は言わない（漢字の名前を読みまちがえるため）
// ・英語はカタカナ、記号や「3:20」「21-1」は読み方に直す。動画は「ステップ7の動画」と言う（①などの丸数字は読みまちがえやすい）
// ・見出しの名前（print など）は言わず、画面を見てもらう
import { inStep, type NaviStep } from './types'
import type { NextAction } from './progress'
import { isFinishLesson } from '@/data/navi/finish31'

const lessonNo = (id: string) => id.replace('-', 'の')
// 「分」は「ふん／ぷん」をまちがえやすいので、ひらがなで書く（3分 → さんぷん）
const FUN = ['', 'いっぷん', 'にふん', 'さんぷん', 'よんぷん', 'ごふん', 'ろっぷん', 'ななふん', 'はっぷん', 'きゅうふん']
const DIGIT = ['', '', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう']
const minutes = (m: number) => {
  const tens = Math.floor(m / 10)
  const ones = m % 10
  if (tens === 0) return FUN[ones]
  return ones === 0 ? `${DIGIT[tens]}じゅっぷん` : `${DIGIT[tens]}じゅう${FUN[ones]}`
}
const minSec = (sec: number) => {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return m > 0 ? `${minutes(m)}${s > 0 ? `${s}秒` : ''}` : `${s}秒`
}

export const FIRST_TIME_SPEECH =
  'はじめまして！ わたしは、いちか。よろしくね！ プログラミングは、コンピューターへの命令を、文字で書くこと。' +
  'パイソンは、エーアイなどでも使われていて、短く書けるのがいいところ。' +
  'スクラッチのブロックが、文字になったと思ってね。「はじめる」を押してみよう！'

function actionSpeech(step: NaviStep, a: NextAction): string {
  if (a.kind === 'video') return a.from > 0 ? '動画のつづきを、10秒もどして見よう' : `ステップ${step.step}の動画を見ながら、コードを打っていこう`
  if (a.kind === 'section') return '動画で打ったコードの、結果を出すところからだよ'
  if (a.kind === 'codeblock' && isFinishLesson(a.lessonId)) return a.mission > 0 ? `仕上げの5問を、${a.mission + 1}問目からやろう` : '仕上げの5問をやろう'
  if (a.kind === 'codeblock') return a.mission > 0 ? `コードブロックの${lessonNo(a.lessonId)}を、${a.mission + 1}問目からやろう` : `コードブロックの${lessonNo(a.lessonId)}をやろう`
  return 'つぎのステップへ進もう'
}

// 動画の前にやること（おさらい1問・データ型のミニテスト）
function firstSpeech(needReview: boolean, needQuiz: boolean): string {
  if (needReview && needQuiz) return 'まずは、おさらいを1問と、データ型のミニテストを3問。そのあと、'
  if (needReview) return 'まずは、おさらいを1問。そのあと、'
  if (needQuiz) return 'まずは、データ型のミニテストを3問。そのあと、'
  return ''
}

export function returnSpeech(step: NaviStep, a: NextAction, videoPos: number, needReview: boolean, needQuiz = false): string {
  const last = a.kind === 'video' && a.from > 0 && step.video ? `前回は、ステップ${step.step}の動画の、${minSec(inStep(step, videoPos))}のところで、おわりにしたね。` : '前回のつづきから始めよう。'
  const review = firstSpeech(needReview, needQuiz) || '今日は、'
  return `おかえり！ ${last}${review}${actionSpeech(step, a)}。「はじめる」を押してね。`
}

// 新しいステップのはじめ（前のステップをクリアしてきたとき）。「はじめまして」にはもどらない
export function newStepSpeech(step: NaviStep, a: NextAction, o: { returning: boolean; prev: number | null; needReview: boolean; needQuiz?: boolean }): string {
  const hello = o.returning ? 'おかえり！ ' : ''
  const clear = o.prev !== null ? `ステップ${o.prev}、クリアおめでとう！ ` : ''
  const review = firstSpeech(o.needReview, !!o.needQuiz)
  return `${hello}${clear}つぎは、ステップ${step.step}だよ。${review}${actionSpeech(step, a)}。「はじめる」を押してね。`
}

// ステップ39 のあと、単元1〜4 検定に合格するまで（ステップ40 は合格してから開く）
export function kenteiSpeech(o: { round: number; resuming: boolean; tried: boolean; needReview: boolean; needQuiz?: boolean }): string {
  const head = o.resuming
    ? `前回は、検定の第${o.round}回の、とちゅうでおわりにしたね。`
    : o.tried
      ? `つぎは、検定の第${o.round}回だよ。`
      : 'ステップ39まで、ぜんぶクリア、すごいね！ つぎは、単元1から4の、検定だよ。'
  return `おかえり！ ${head}25問のうち、20問せいかいで合格すると、ステップ40に進めるよ。${firstSpeech(o.needReview, !!o.needQuiz)}検定をやろう。「はじめる」を押してね。`
}

export const REVIEW_RIGHT_SPEECH = 'せいかい！ よく覚えていたね。'
export const REVIEW_WRONG_SPEECH = 'おしい！ 正しいのは、チェックのついた答えだよ。'
export const TYPE_QUIZ_ALL_RIGHT_SPEECH = '3問とも、せいかい！ データ型、しっかり覚えているね。'
export const TYPE_QUIZ_MASTERED_SPEECH = '3回つづけて、全問せいかい！ データ型は、卒業だよ。おめでとう！'
export const TYPE_QUIZ_RETRY_SPEECH = 'まちがえた問題は、説明を読んでおこうね。また、つぎの回にやってみよう。'

// 「今日はおわる」を押してホームにもどったときの、ねぎらいのひとこと（2026-10-25 依頼主）
const KAZU = ['', 'ひとつ', 'ふたつ', 'みっつ', 'よっつ', 'いつつ', 'むっつ', 'ななつ', 'やっつ', 'ここのつ', 'とお']
export function byeSpeech(learnedCount: number): string {
  const got = learnedCount > 0 ? `わかったことが、${KAZU[learnedCount] ?? `${learnedCount}こ`}、ふえたよ。` : ''
  return `おつかれさま！ 今日も、よくがんばったね。${got}つぎに来たら、つづきから始めよう。またね！`
}
