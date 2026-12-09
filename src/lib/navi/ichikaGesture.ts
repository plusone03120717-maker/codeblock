// いちか v2 の会話テキストから「それっぽい腕・手モーション」を引き出すルール
// 対応する v2 モデルのジェスチャー ID：
//   - x_wave    : 手を振る（あいさつ・バイバイ・おつかれさま）
//   - x_point   : 指差し説明（ポイント・つぎにやること・質問・案内）
//   - x_cheer   : 両手バンザイ（クリア・せいかい・おめでとう・よくがんばった）
//   - surprised : 大きくパーで口を隠して驚く（あっ！・びっくり・わあっ）

export type IchikaGesture = 'x_wave' | 'x_point' | 'x_cheer' | 'surprised'
export type IchikaAction = 'nod' | 'tilt' | 'hop'

export interface GestureStage {
  gesture: IchikaGesture
  /** 笑顔（目を細めた smile）を腕モーションに重ねる強さ（0〜1） */
  smile?: number
  /** ステージ開始時に1回だけ呼ぶしぐさ */
  action?: IchikaAction
  /** 次のステージへ移るまでの時間（ms）。最後のステージでは省略可 */
  durationMs?: number
}

export interface GesturePlan {
  stages: GestureStage[]
  /** 話し終わったあと腕を下ろすまでの余韻（ms） */
  holdAfterSpeechMs: number
  /** 声オフ等で発話状態に入らないときの自動終了時間（ms） */
  mutedDurationMs: number
}

const RE_SURPRISE = /びっくり|おどろ|えっ！|わあっ|あっ！|すごっ/
const RE_GREETING = /こんにちは|はじめまして|おかえり|おはよう|おつかれさま|またね|バイバイ|ばいばい|よろしく/
const RE_FAREWELL = /おつかれさま|またね|バイバイ|ばいばい/
// 「合格すると」のような条件節には反応させない（合格(?!する)）
const RE_CELEBRATE =
  /やった|クリア|おめでとう|合格(?!する)|ぜんぶ\s*せいかい|全問\s*せいかい|全問正解|3問とも\s*せいかい|3問とも、せいかい|せいかい！|ぜんぶ\s*できた|かんせい|完成|えらい|素晴らしい|すばらしい|成長|よく覚えていた|よくがんばった|よく頑張りました|卒業だよ|すごいね/
const RE_EXPLAIN =
  /ポイント|つぎは|つぎに|まずは|押して|押してみよう|見て|みて|やってみよう|打っていこう|始めよう|進もう|始め|ステップ|検定|おさらい|ミニテスト|コード|動画|教えて|質問|どうでした|どんなこと|感想|難しかった|わからなかった|もういちど/

/**
 * 会話文から自然な 1〜3 段階のモーション列を決める。
 * 例1：「おかえり！ステップ5、クリアおめでとう！つぎは、ステップ6だよ…押してね」
 *   → 手を振る（1.2秒）→ バンザイ（2.2秒）→ 指差し説明（話し終わりまで）
 * 例2：「おかえり！つぎはステップ5だよ。はじめるを押してね」
 *   → 手を振る（2.2秒）→ 指差し説明（話し終わりまで）
 */
export function planGesturesFromText(
  text?: string | null,
  opts?: { mood?: string | null },
): GesturePlan | null {
  const s = (text ?? '').trim()
  const mood = opts?.mood ?? null

  if (mood === 'surprised') {
    return {
      stages: [{ gesture: 'surprised', smile: 0, action: 'hop' }],
      holdAfterSpeechMs: 900,
      mutedDurationMs: 2200,
    }
  }

  // 困る・考え中・悲しい・ぷんぷん・ウインク・照れなど、別表情が主役のときは自動ジェスチャーを被せない
  if (mood && !['normal', 'happy', 'smile', 'neutral', 'speaking', 'celebrate'].includes(mood)) {
    return null
  }

  if (!s) return null

  const hasSurprise = RE_SURPRISE.test(s)
  const hasGreeting = RE_GREETING.test(s)
  const hasFarewell = RE_FAREWELL.test(s)
  const hasCelebrate = RE_CELEBRATE.test(s)
  const hasExplain = RE_EXPLAIN.test(s)

  // 1. 「おつかれさま…またね！」など別れの挨拶は手を振るで締める
  if (hasFarewell) {
    return {
      stages: [{ gesture: 'x_wave', smile: 0.9, action: 'tilt' }],
      holdAfterSpeechMs: 2000,
      mutedDurationMs: 4200,
    }
  }

  // 2. 驚きから入るお祝い
  if (hasSurprise && hasCelebrate) {
    return {
      stages: [
        { gesture: 'surprised', smile: 0, action: 'hop', durationMs: 950 },
        { gesture: 'x_cheer', smile: 1.0, action: 'hop' },
      ],
      holdAfterSpeechMs: 1800,
      mutedDurationMs: 4200,
    }
  }

  if (hasSurprise) {
    return {
      stages: [{ gesture: 'surprised', smile: 0, action: 'hop' }],
      holdAfterSpeechMs: 1100,
      mutedDurationMs: 2600,
    }
  }

  // 3. 挨拶から始まる発話
  if (hasGreeting) {
    if (hasCelebrate && hasExplain) {
      // 「おかえり！ステップ5、クリアおめでとう！つぎはステップ6だよ…」
      return {
        stages: [
          { gesture: 'x_wave', smile: 0.85, action: 'tilt', durationMs: 1200 },
          { gesture: 'x_cheer', smile: 1.0, action: 'hop', durationMs: 2200 },
          { gesture: 'x_point', smile: 0, action: 'nod' },
        ],
        holdAfterSpeechMs: 1200,
        mutedDurationMs: 5600,
      }
    }
    if (hasCelebrate) {
      return {
        stages: [
          { gesture: 'x_wave', smile: 0.85, action: 'tilt', durationMs: 1800 },
          { gesture: 'x_cheer', smile: 1.0, action: 'hop' },
        ],
        holdAfterSpeechMs: 1800,
        mutedDurationMs: 4400,
      }
    }
    if (hasExplain) {
      return {
        stages: [
          { gesture: 'x_wave', smile: 0.85, action: 'tilt', durationMs: 2200 },
          { gesture: 'x_point', smile: 0, action: 'nod' },
        ],
        holdAfterSpeechMs: 1200,
        mutedDurationMs: 4800,
      }
    }
    return {
      stages: [{ gesture: 'x_wave', smile: 0.85, action: 'tilt' }],
      holdAfterSpeechMs: 1800,
      mutedDurationMs: 3600,
    }
  }

  // 4. お祝い・達成・ほめる（後ろに次の案内が続く場合はバンザイ→指差し）
  if (hasCelebrate) {
    if (hasExplain) {
      return {
        stages: [
          { gesture: 'x_cheer', smile: 1.0, action: 'hop', durationMs: 2200 },
          { gesture: 'x_point', smile: 0, action: 'nod' },
        ],
        holdAfterSpeechMs: 1200,
        mutedDurationMs: 4600,
      }
    }
    return {
      stages: [{ gesture: 'x_cheer', smile: 1.0, action: 'hop' }],
      holdAfterSpeechMs: 1800,
      mutedDurationMs: 3600,
    }
  }

  // 5. 説明・案内・質問
  if (hasExplain) {
    return {
      stages: [{ gesture: 'x_point', smile: 0, action: 'nod' }],
      holdAfterSpeechMs: 1100,
      mutedDurationMs: 3400,
    }
  }

  return null
}
