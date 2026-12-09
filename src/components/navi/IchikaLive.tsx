'use client'

// ホームのいちか（LivLiv Player v0.6.2 + いちか v2 全身45レイヤー・29物理チェーンモデル）
//   - 絵は全身対応の v2 モデル（public/navi/ichika.livliv。作り方は F:\plus One new\images\ichika\livliv_v2\README.md）
//   - 首の向き・黒目（マウスの方を見る）・まばたき・呼吸・髪とパーカー紐の物理揺れ・動的眉・表情はプレイヤーが動かす
//   - 会話テキスト（speech）に応じて「手を振る・指差し説明・両手バンザイ・大きくパーで口を隠して驚く」を自動で引き出す
//   - 口は声（useNaviVoice の stream）から：大きさで開き方、母音で「お」「い」の形。話すときは頭も少し動く
//   - WebGL2 が使えない・読みこめない・「動きを減らす」の設定のときは、今までの絵（fallback）のまま
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Player } from '@livliv/player'
import type { LipSync } from '@livliv/player/voice'
import { planGesturesFromText, type GestureStage, type IchikaGesture } from '@/lib/navi/ichikaGesture'

const MODEL = '/navi/ichika.livliv'

export function IchikaLive({
  stream,
  mood = null,
  speech,
  speaking = false,
  gesture = null,
  fallback,
}: {
  stream: MediaStream | null
  mood?: string | null
  /** いま話している（または表示している）会話文。内容から腕モーションを自動選択する */
  speech?: string
  /** 音声が再生中かどうか（発話開始での再始動と、話し終わったあとの自然な腕下ろしに使う） */
  speaking?: boolean
  /** 明示的に腕モーションを指定したい場合の上書き */
  gesture?: IchikaGesture | null
  fallback: ReactNode
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [player, setPlayer] = useState<Player | null>(null)
  const playerRef = useRef<Player | null>(null)
  const moodRef = useRef<string | null>(mood)
  const speechRef = useRef<string | undefined>(speech)
  const gestureRef = useRef<IchikaGesture | null>(gesture)
  const speakingRef = useRef(speaking)
  const wasSpeakingRef = useRef(false)
  const activeStageRef = useRef<GestureStage | null>(null)
  const gestureSmileRef = useRef(0)
  const stageTimersRef = useRef<ReturnType<typeof setTimeout>[]>([])
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const planHoldRef = useRef(1400)

  const clearAllTimers = useCallback(() => {
    stageTimersRef.current.splice(0).forEach(clearTimeout)
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current)
      holdTimerRef.current = null
    }
  }, [])

  const applyStage = useCallback((stage: GestureStage | null, triggerAction = true) => {
    const prev = activeStageRef.current
    activeStageRef.current = stage
    const p = playerRef.current
    if (!p) return
    if (stage) {
      gestureSmileRef.current = stage.smile ?? 0
      p.setExpression(stage.gesture)
      if (triggerAction && stage.action && prev !== stage) {
        p.act(stage.action)
      }
    } else {
      gestureSmileRef.current = 0
      p.setExpression(moodRef.current)
    }
  }, [])

  const runTextPlan = useCallback(
    (text?: string) => {
      clearAllTimers()
      if (gestureRef.current) return
      const plan = planGesturesFromText(text, { mood: moodRef.current })
      if (!plan || plan.stages.length === 0) {
        applyStage(null)
        return
      }
      planHoldRef.current = plan.holdAfterSpeechMs
      applyStage(plan.stages[0], true)

      let elapsed = 0
      for (let i = 0; i < plan.stages.length - 1; i++) {
        elapsed += plan.stages[i].durationMs ?? 2000
        const next = plan.stages[i + 1]
        stageTimersRef.current.push(setTimeout(() => applyStage(next, true), elapsed))
      }

      // 声オフ等で speaking が true にならない場合も、一定時間で自然に腕を下ろす
      stageTimersRef.current.push(
        setTimeout(() => {
          if (!speakingRef.current) {
            clearAllTimers()
            applyStage(null)
          }
        }, Math.max(plan.mutedDurationMs, elapsed + 1500)),
      )
    },
    [applyStage, clearAllTimers],
  )

  // プレイヤーを作って、いちか v2 を読みこむ
  useEffect(() => {
    const el = canvas.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!document.createElement('canvas').getContext('webgl2')) return
    let p: Player | null = null
    let gone = false
    ;(async () => {
      try {
        const { Player } = await import('@livliv/player')
        if (gone) return
        p = new Player(el, { lang: 'ja', maxPixelRatio: 2 })
        await p.load(MODEL)
        if (gone) {
          p.dispose()
          return
        }
        // v2 全身モデルのバストアップ枠（上げ手・バンザイが切れない余白つき）に合わせる
        p.view.fit = 'frame'
        p.view.zoom = 0.94
        // 手を振る・バンザイのときに、腕モーションと笑顔（smile）を同時に重ねるドライバー
        p.use({
          order: 6,
          update(f) {
            if (gestureSmileRef.current > 0) {
              f.params.smile = Math.max(f.params.smile, gestureSmileRef.current)
            }
          },
        })
        playerRef.current = p
        setPlayer(p)
        // ロード完了前に決まっていたステージまたは表情を即時反映
        if (activeStageRef.current) {
          const st = activeStageRef.current
          gestureSmileRef.current = st.smile ?? 0
          p.setExpression(st.gesture)
          if (st.action) p.act(st.action)
        } else {
          gestureSmileRef.current = 0
          p.setExpression(moodRef.current)
        }
      } catch {
        // 読みこめないときは今までの絵のまま
      }
    })()
    return () => {
      gone = true
      clearAllTimers()
      playerRef.current = null
      p?.dispose()
      setPlayer(null)
    }
  }, [clearAllTimers])

  // 声に合わせて口と頭を動かす
  useEffect(() => {
    if (!player || !stream) return
    let sync: LipSync | null = null
    let gone = false
    import('@livliv/player/voice')
      .then(({ startLipSync }) => startLipSync(player, stream))
      .then((s) => {
        if (gone) s.stop()
        else sync = s
      })
      .catch(() => {})
    return () => {
      gone = true
      sync?.stop()
    }
  }, [player, stream])

  // 明示 gesture の反映（null に戻ったときは待機表情に戻すだけで古い文から再発火させない）
  useEffect(() => {
    gestureRef.current = gesture
    clearAllTimers()
    if (gesture) {
      const smile = gesture === 'x_wave' ? 0.85 : gesture === 'x_cheer' ? 1.0 : 0
      const action = gesture === 'x_wave' ? 'tilt' : gesture === 'x_point' ? 'nod' : 'hop'
      applyStage({ gesture, smile, action }, true)
    } else {
      applyStage(null)
    }
  }, [gesture, applyStage, clearAllTimers])

  // mood 変化の反映（別表情が入ったら進行中の自動ジェスチャーを止めて表情を優先）
  useEffect(() => {
    moodRef.current = mood
    if (gestureRef.current) return
    const incompatible = !!mood && !['normal', 'happy', 'smile', 'neutral', 'speaking', 'celebrate'].includes(mood)
    if (incompatible) {
      clearAllTimers()
      applyStage(null)
    } else if (!activeStageRef.current && playerRef.current) {
      gestureSmileRef.current = 0
      playerRef.current.setExpression(mood)
    }
  }, [mood, applyStage, clearAllTimers])

  // 新しい会話文が来たときにモーション列を開始
  useEffect(() => {
    speechRef.current = speech
    if (gestureRef.current) return
    runTextPlan(speech)
  }, [speech, runTextPlan])

  // 音声再生の開始（false→true）で同じ文の再再生・TTS 待ち後でも先頭から再開し、
  // 終了（true→false）で未発火の次ステージも含め全キャンセルして余韻後に腕を下ろす
  useEffect(() => {
    const prev = wasSpeakingRef.current
    wasSpeakingRef.current = speaking
    speakingRef.current = speaking
    if (gestureRef.current) return
    if (!prev && speaking) {
      runTextPlan(speechRef.current)
      return
    }
    if (prev && !speaking) {
      // 未発火の第2・第3ステージが停止後に勝手に出ないよう全クリア
      clearAllTimers()
      if (activeStageRef.current) {
        holdTimerRef.current = setTimeout(() => {
          holdTimerRef.current = null
          applyStage(null)
        }, planHoldRef.current)
      }
    }
  }, [speaking, applyStage, clearAllTimers, runTextPlan])

  return (
    <>
      <div className={`transition-opacity duration-300 ${player ? 'opacity-0' : 'opacity-100'}`}>{fallback}</div>
      <canvas
        ref={canvas}
        aria-label="いちか"
        className={`pointer-events-none absolute left-1/2 top-10 h-[520px] w-[520px] max-w-none -translate-x-1/2 transition-opacity duration-300 ${player ? 'opacity-100' : 'opacity-0'}`}
      />
    </>
  )
}
