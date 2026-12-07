'use client'

// Python ナビのエディター：上にコード、下にターミナル（とアプリの窓）。
// Python はブラウザの中（public/py/worker.js の Pyodide）で動く。
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { EditorView, basicSetup } from 'codemirror'
import { Decoration, keymap, type DecorationSet } from '@codemirror/view'
import { EditorState, Prec, StateEffect, StateField } from '@codemirror/state'
import { HighlightStyle, indentUnit, syntaxHighlighting } from '@codemirror/language'
import { tags as t } from '@lezer/highlight'
import { indentWithTab } from '@codemirror/commands'
import { python } from '@codemirror/lang-python'
import { autocompletion } from '@codemirror/autocomplete'
import { friendlyError, type PyError } from '@/lib/navi/friendlyError'
import { AppWindow, type TkNode } from './AppWindow'
import { findFullWidth, fullWidthMessage } from '@/lib/navi/fullwidth'

type Line =
  | { kind: 'cmd' | 'out' | 'err' | 'info' | 'ok'; text: string }
  | { kind: 'explain'; text: string; trace: string }
  | { kind: 'answer'; prompt: string; text: string }
// ターミナルに出している行（id は React の key。前の行を消しても、残りの行を描き直さないように）
type Shown = Line & { id: number }
type Chunk = { kind: 'out' | 'err'; text: string }

// file：動かしたファイル（チャレンジのファイルを動かしたときは、その名前）
// blocked：全角が見つかって、動かす前に止めた（先生の画面の「苦手」に数えるだけで、判定はしない）
export type RunResult = { ok: boolean; output: string; error?: PyError; file?: string; blocked?: boolean }

// チャレンジは、それぞれ新しいファイル（challenge1.py など）に書いて、そのファイルだけを動かす
// （上のコードの input の質問に、毎回答えなくてすむように・2026-10-26 依頼主）
export const isChallengeFile = (name: string) => /^challenge\d*\.py$/.test(name)

type Props = {
  initialFiles: Record<string, string>
  onRunFinished?: (result: RunResult) => void
  // 数を渡すとその高さ、'fill' で親の高さいっぱい
  height?: number | 'fill'
  // エディターをさわったとき（動画を止めるのに使う）
  onFocus?: () => void
  onFilesChange?: (files: Record<string, string>) => void
  // 上の案内の帯
  banner?: ReactNode
  // input() の回に、ターミナルの上に出す「入れる値」
  inputsHint?: string[]
  highlight?: boolean
  // ヒントで色をつける行（1から）。null で消す
  markLine?: number | null
  // コードの上に重ねて出すもの（「見出しクリア！」など）
  overlay?: ReactNode
  // このファイルを開く（なければ starter の中身で作る）。チャレンジの見出しに来たときに使う
  openFile?: { name: string; starter: string } | null
  // 上の帯の右に足すボタン（画面の広さの切りかえなど）
  tools?: ReactNode
  // エディターが広いとき（広く・全画面）。せまいときは「Ctrl+Enter でも実行」の文字をかくして、ファイルのタブの場所をあける
  roomy?: boolean
}

// 文字の大きさとターミナルの高さは、生徒のブラウザに覚えておく（次に開いたときも同じに）
const FONT_KEY = 'codeblock_navi_editor_font'
const TERM_KEY = 'codeblock_navi_term_ratio'
const FONT_SIZES = [14, 16, 18, 20, 22, 24]
const TERM_MIN = 0.15
const TERM_MAX = 0.75
const readNum = (key: string, fallback: number) => {
  try {
    const v = Number(localStorage.getItem(key))
    return Number.isFinite(v) && v > 0 ? v : fallback
  } catch {
    return fallback
  }
}
const writeNum = (key: string, v: number) => {
  try {
    localStorage.setItem(key, String(v))
  } catch {}
}

// 止まらないくり返し（while True: print(1) など）でも画面が固まらないように：
// ・出力は FLUSH_MS ごとにまとめて表示する
// ・ターミナルに残すのは後ろの MAX_TERM_LINES 行まで（前は消して、先頭に1行だけ知らせる）
// ・答え合わせに使う出力は MAX_OUTPUT 字まで（ふつうのプログラムの出力は欠けない大きさ）
const FLUSH_MS = 50
const MAX_TERM_LINES = 1000
const MAX_LINE_CHARS = 10000
const MAX_OUTPUT = 200_000
const TRIMMED_ID = 0
const trimmedLine: Shown = { id: TRIMMED_ID, kind: 'info', text: '（前の行は見えなくしました）' }
let lineSeq = 0
const clipText = (s: string) => (s.length > MAX_LINE_CHARS ? '…' + s.slice(-MAX_LINE_CHARS) : s)
const capLines = (lines: Shown[]): Shown[] => {
  const body = lines[0]?.id === TRIMMED_ID ? lines.slice(1) : lines
  return body.length > MAX_TERM_LINES ? [trimmedLine, ...body.slice(-MAX_TERM_LINES)] : lines
}
// ためた出力をターミナルの行に足す。1文字ずつ届くこともあるので、同じ種類なら前の行につなげる
const addChunks = (prev: Shown[], chunks: Chunk[]): Shown[] => {
  // 後ろから改行を数えて、見せる分だけ使う（消える行まで作らないように）
  let need = MAX_TERM_LINES + 1
  let start = chunks.length
  let from = 0
  while (start > 0 && need > 0) {
    const text = chunks[start - 1].text
    let pos = text.length
    while (need > 0 && pos > 0) {
      const i = text.lastIndexOf('\n', pos - 1)
      if (i < 0) break
      need--
      pos = i
    }
    start--
    if (need === 0) from = pos + 1
  }
  const dropped = need === 0
  const next: Shown[] = dropped ? [trimmedLine] : prev.slice()
  for (let c = start; c < chunks.length; c++) {
    const { kind } = chunks[c]
    const text = c === start ? chunks[c].text.slice(from) : chunks[c].text
    let i = 0
    while (i < text.length) {
      const nl = text.indexOf('\n', i)
      const end = nl < 0 ? text.length : nl + 1
      const piece = text.slice(i, end)
      i = end
      const last = next[next.length - 1]
      if (last && last.kind === kind && !last.text.endsWith('\n')) next[next.length - 1] = { ...last, text: clipText(last.text + piece) }
      else next.push({ id: ++lineSeq, kind, text: clipText(piece) })
    }
  }
  return capLines(next)
}

// ヒントで「ちがう行」に色をつける
const setMark = StateEffect.define<number | null>()
const markField = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(deco, tr) {
    deco = deco.map(tr.changes)
    for (const e of tr.effects) {
      if (!e.is(setMark)) continue
      if (e.value === null || e.value < 1 || e.value > tr.state.doc.lines) deco = Decoration.none
      else deco = Decoration.set([Decoration.line({ class: 'cm-navi-wrong' }).range(tr.state.doc.line(e.value).from)])
    }
    // 打ちなおしたら消す
    if (tr.docChanged) deco = Decoration.none
    return deco
  },
  provide: (f) => EditorView.decorations.from(f),
})

const editorTheme = EditorView.theme(
  {
    '&': { height: '100%', backgroundColor: '#23203b', color: '#dcdcf0', fontSize: 'var(--navi-code-size, 16px)' },
    // 半角の英字・記号はまっすぐな形の Geist Mono（BIZ UDGothic だと " が全角の ” に見える）。日本語だけ BIZ UDGothic
    '.cm-scroller': { fontFamily: "var(--font-geist-mono), 'BIZ UDGothic', monospace", lineHeight: '1.6' },
    '.cm-content': { caretColor: '#ffd23f', padding: '10px 0' },
    '.cm-gutters': { backgroundColor: '#23203b', color: '#5d5880', border: 'none' },
    '.cm-activeLine': { backgroundColor: 'rgba(255,255,255,.05)' },
    '.cm-activeLineGutter': { backgroundColor: 'transparent', color: '#b8b3d8' },
    '&.cm-focused .cm-cursor': { borderLeftColor: '#ffd23f', borderLeftWidth: '2px' },
    '.cm-selectionBackground, &.cm-focused .cm-selectionBackground': { backgroundColor: 'rgba(116,72,240,.45) !important' },
    '.cm-matchingBracket': { backgroundColor: 'rgba(255,210,63,.25)', outline: 'none' },
    '.cm-navi-wrong': { backgroundColor: 'rgba(255,138,31,.28)', boxShadow: 'inset 4px 0 0 #ff8a1f' },
  },
  { dark: true },
)

// コードの色（モックアップと同じ）
const codeColors = HighlightStyle.define([
  { tag: t.keyword, color: '#c678dd' },
  { tag: [t.string, t.special(t.string)], color: '#98c379' },
  { tag: [t.number, t.bool, t.null], color: '#d19a66' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: '#61afef' },
  { tag: t.comment, color: '#8f94a0', fontStyle: 'italic' },
  { tag: [t.variableName, t.propertyName], color: '#e5c07b' },
  { tag: [t.definition(t.variableName), t.className], color: '#e5c07b' },
  { tag: [t.operator, t.punctuation, t.bracket], color: '#dcdcf0' },
])

export function PyEditor({ initialFiles, onRunFinished, height = 640, onFocus, onFilesChange, banner, inputsHint, highlight, markLine, overlay, openFile, tools, roomy = true }: Props) {
  const [files, setFiles] = useState<Record<string, string>>(initialFiles)
  const [active, setActive] = useState(Object.keys(initialFiles)[0])
  const [lines, setLines] = useState<Shown[]>([])
  const [status, setStatus] = useState<'booting' | 'ready' | 'running' | 'app' | 'error'>('booting')
  const [inputPrompt, setInputPrompt] = useState<string | null>(null)
  // input() の答えを待ったら、ターミナルを広げたままにする（結果を動画と見くらべやすく）。コードを打ちはじめたらもどす
  const [termOpen, setTermOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [tk, setTk] = useState<TkNode | null>(null)
  const [tkMessage, setTkMessage] = useState<{ title: string; text: string } | null>(null)

  const workerRef = useRef<Worker | null>(null)
  const editorHost = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const filesRef = useRef(files)
  const activeRef = useRef(active)
  const outputRef = useRef('')
  // まだターミナルに出していない出力（FLUSH_MS ごとにまとめて出す）
  const pendingRef = useRef<Chunk[]>([])
  const flushTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const ranFileRef = useRef('')
  const termEnd = useRef<HTMLDivElement>(null)
  const inputBox = useRef<HTMLInputElement>(null)
  // 文字の大きさ・ターミナルの高さ（コードとターミナルの間の帯をドラッグして変える）
  const [fontSize, setFontSize] = useState(16)
  const [termRatio, setTermRatio] = useState(0.36)
  const [bodyH, setBodyH] = useState(0)
  const body = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // ブラウザの保存は表示のあとでしか読めないので、ここで1回だけ入れる
    /* eslint-disable react-hooks/set-state-in-effect */
    const f = readNum(FONT_KEY, 16)
    setFontSize(FONT_SIZES.includes(f) ? f : 16)
    setTermRatio(Math.min(TERM_MAX, Math.max(TERM_MIN, readNum(TERM_KEY, 0.36))))
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [])
  useEffect(() => {
    const el = body.current
    if (!el) return
    const ro = new ResizeObserver(() => setBodyH(el.clientHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  // 文字の大きさを変えたら、CodeMirror に測りなおしてもらう
  useEffect(() => {
    viewRef.current?.requestMeasure()
  }, [fontSize, termRatio, bodyH])
  const changeFont = (d: 1 | -1) => {
    const i = Math.min(FONT_SIZES.length - 1, Math.max(0, FONT_SIZES.indexOf(fontSize) + d))
    setFontSize(FONT_SIZES[i])
    writeNum(FONT_KEY, FONT_SIZES[i])
  }
  const dragTerm = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = body.current
    if (!el) return
    e.preventDefault()
    const handle = e.currentTarget
    handle.setPointerCapture(e.pointerId)
    const rect = el.getBoundingClientRect()
    let last = termRatio
    const move = (ev: PointerEvent) => {
      last = Math.min(TERM_MAX, Math.max(TERM_MIN, (rect.bottom - ev.clientY) / rect.height))
      setTermRatio(last)
    }
    const up = () => {
      handle.removeEventListener('pointermove', move)
      handle.removeEventListener('pointerup', up)
      handle.removeEventListener('pointercancel', up)
      writeNum(TERM_KEY, last)
    }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', up)
    handle.addEventListener('pointercancel', up)
  }
  const nudgeTerm = (d: number) => {
    const r = Math.min(TERM_MAX, Math.max(TERM_MIN, termRatio + d))
    setTermRatio(r)
    writeNum(TERM_KEY, r)
  }
  useEffect(() => {
    filesRef.current = files
    activeRef.current = active
  }, [files, active])

  // 親から渡される関数は ref で持つ（変わるたびに Python の係を作り直さないため）
  const onRunFinishedRef = useRef(onRunFinished)
  useEffect(() => {
    onRunFinishedRef.current = onRunFinished
  }, [onRunFinished])
  const onFilesChangeRef = useRef(onFilesChange)
  useEffect(() => {
    onFilesChangeRef.current = onFilesChange
  }, [onFilesChange])
  useEffect(() => {
    onFilesChangeRef.current?.(files)
  }, [files])

  const push = useCallback((line: Line) => setLines((prev) => capLines([...prev, { ...line, id: ++lineSeq }])), [])

  // ためている出力を、今すぐターミナルに出す（終わり・input・エラー・とめる の前にも呼んで、順番をくずさない）
  const flushStream = useCallback(() => {
    if (flushTimer.current !== null) {
      clearTimeout(flushTimer.current)
      flushTimer.current = null
    }
    const chunks = pendingRef.current
    if (chunks.length === 0) return
    pendingRef.current = []
    setLines((prev) => addChunks(prev, chunks))
  }, [])

  const appendStream = useCallback(
    (kind: 'out' | 'err', text: string) => {
      if (kind === 'out') {
        const out = outputRef.current + text
        outputRef.current = out.length > MAX_OUTPUT ? out.slice(-MAX_OUTPUT) : out
      }
      const q = pendingRef.current
      const last = q[q.length - 1]
      if (last && last.kind === kind) last.text += text
      else q.push({ kind, text })
      if (flushTimer.current === null) flushTimer.current = setTimeout(flushStream, FLUSH_MS)
    },
    [flushStream],
  )

  const startWorker = useCallback(() => {
    workerRef.current?.terminate()
    const w = new Worker('/py/worker.js', { type: 'module' })
    w.onmessage = (e: MessageEvent) => {
      // とめたあとに届いた、前の係のメッセージは使わない（新しい実行にまざらないように）
      if (workerRef.current !== w) return
      const m = e.data
      switch (m.type) {
        case 'ready':
          setStatus('ready')
          break
        case 'boot-error':
          flushStream()
          setStatus('error')
          push({ kind: 'err', text: 'Python の準備に失敗しました。インターネットにつながっているか確かめて、ページを開き直してください\n' })
          break
        case 'stdout':
          appendStream('out', m.text)
          break
        case 'stderr':
          appendStream('err', m.text)
          flushStream()
          break
        case 'input-request':
          flushStream()
          setInputPrompt(m.prompt)
          setInputValue('')
          setTermOpen(true)
          break
        case 'tk-render':
          if (m.tree?.closed) setTk(null)
          else setTk(m.tree)
          break
        case 'tk-message':
          setTkMessage({ title: m.title, text: m.text })
          break
        case 'done': {
          flushStream()
          setInputPrompt(null)
          if (m.ok) {
            push({ kind: 'ok', text: m.appOpen ? 'アプリの窓をひらきました →' : 'おわりました' })
            setStatus(m.appOpen ? 'app' : 'ready')
            onRunFinishedRef.current?.({ ok: true, output: outputRef.current, file: ranFileRef.current })
          } else {
            const err = m.error as PyError
            push({ kind: 'err', text: `${err.type}: ${err.message}` })
            push({ kind: 'explain', text: friendlyError(err), trace: err.trace })
            setStatus('ready')
            onRunFinishedRef.current?.({ ok: false, output: outputRef.current, error: err, file: ranFileRef.current })
          }
          break
        }
      }
    }
    workerRef.current = w
  }, [appendStream, flushStream, push])

  useEffect(() => {
    startWorker()
    return () => {
      workerRef.current?.terminate()
      workerRef.current = null
      if (flushTimer.current !== null) clearTimeout(flushTimer.current)
      flushTimer.current = null
      pendingRef.current = []
    }
  }, [startWorker])

  const run = useCallback(() => {
    if (!workerRef.current || status === 'booting' || status === 'running') return
    outputRef.current = ''
    pendingRef.current = []
    setTk(null)
    setTkMessage(null)
    // ふだんは最初のファイル（step07.py など）を動かす。チャレンジのファイルを開いているときは、そのファイルだけ
    const main = isChallengeFile(activeRef.current) ? activeRef.current : Object.keys(filesRef.current)[0]
    ranFileRef.current = main
    push({ kind: 'cmd', text: `python ${main}` })
    // 全角チェック：全角の記号・数字・空白があれば、動かす前に知らせて、その行に色をつける
    const full = findFullWidth(filesRef.current[main] ?? '')
    if (full) {
      push({ kind: 'explain', text: fullWidthMessage(full), trace: '' })
      if (main === activeRef.current) viewRef.current?.dispatch({ effects: setMark.of(full.line) })
      onRunFinishedRef.current?.({
        ok: false,
        output: '',
        error: { type: 'SyntaxError', message: `invalid character '${full.ch}'`, file: main, line: full.line, trace: '' },
        file: main,
        blocked: true,
      })
      return
    }
    setStatus('running')
    workerRef.current.postMessage({ type: 'run', files: filesRef.current, main })
  }, [push, status])

  const runRef = useRef(run)
  useEffect(() => {
    runRef.current = run
  }, [run])

  const stop = useCallback(() => {
    // 先に係を止めてから、とめるまでに届いていた出力を出す
    workerRef.current?.terminate()
    workerRef.current = null
    flushStream()
    push({ kind: 'info', text: 'とめました' })
    setInputPrompt(null)
    setTk(null)
    setStatus('booting')
    startWorker()
  }, [flushStream, push, startWorker])

  // チャレンジの見出しに来たら、そのチャレンジのファイルを開く（なければ作る）
  const openName = openFile?.name
  useEffect(() => {
    if (!openFile) return
    const { name, starter } = openFile
    setFiles((prev) => (name in prev ? prev : { ...prev, [name]: starter }))
    setActive(name)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openName])

  // CodeMirror：ファイルを切りかえるたびに作り直す
  useEffect(() => {
    if (!editorHost.current) return
    const view = new EditorView({
      parent: editorHost.current,
      state: EditorState.create({
        doc: filesRef.current[active] ?? '',
        extensions: [
          basicSetup,
          // 打っているだけでは候補を出さない（break + Enter で breakpoint が入るなど・2026-12-06）。Ctrl+Space で出すのはそのまま
          autocompletion({ activateOnTyping: false }),
          python(),
          indentUnit.of('    '),
          // Ctrl + Enter は basicSetup の「下に空の行を足す」より先に効かせる（でないと実行されずに改行が入る）
          Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => (runRef.current(), true) }])),
          keymap.of([indentWithTab]),
          editorTheme,
          syntaxHighlighting(codeColors),
          markField,
          EditorView.updateListener.of((u) => {
            if (u.docChanged) {
              setTermOpen(false)
              const text = u.state.doc.toString()
              setFiles((prev) => ({ ...prev, [activeRef.current]: text }))
            }
          }),
        ],
      }),
    })
    viewRef.current = view
    return () => view.destroy()
  }, [active])

  useEffect(() => {
    const view = viewRef.current
    if (!view) return
    view.dispatch({ effects: setMark.of(markLine ?? null) })
    if (markLine && markLine <= view.state.doc.lines) {
      view.dispatch({ effects: EditorView.scrollIntoView(view.state.doc.line(markLine).from, { y: 'center' }) })
    }
  }, [markLine, active])

  useEffect(() => {
    termEnd.current?.scrollIntoView({ block: 'nearest' })
  }, [lines, inputPrompt])

  useEffect(() => {
    if (inputPrompt !== null) inputBox.current?.focus()
  }, [inputPrompt])

  const sendInput = () => {
    if (inputPrompt === null || !workerRef.current) return
    push({ kind: 'answer', prompt: inputPrompt, text: inputValue })
    workerRef.current.postMessage({ type: 'input', value: inputValue })
    setInputPrompt(null)
  }

  const addFile = () => {
    let n = Object.keys(files).length
    let name = `file${n}.py`
    while (files[name]) name = `file${++n}.py`
    const typed = window.prompt('新しいファイルの名前（半角で。.py はなくてもOK）', name)
    if (!typed) return
    const clean = typed.trim().replace(/\.py$/, '') + '.py'
    if (!/^[A-Za-z_][A-Za-z0-9_]*\.py$/.test(clean)) {
      window.alert('ファイル名は、半角の英字・数字・_ だけで、英字から始めてね')
      return
    }
    setFiles((prev) => ({ ...prev, [clean]: '' }))
    setActive(clean)
  }

  const busy = status === 'running'
  const showApp = tk !== null

  // ターミナルの高さ：コードとターミナルの部分の高さ × 割合（測る前は 270px）。
  // 出力が2〜3行は見えるように 150px より小さくしない。input() の答えを待つあいだと、そのあとコードを打ちはじめるまでは、小さければ広げる
  const TERM_MIN_PX = 150
  const ratio = inputPrompt !== null || termOpen ? Math.max(termRatio, 0.32) : termRatio
  const termHeight =
    bodyH > 0 ? Math.min(bodyH - 120, Math.max(TERM_MIN_PX, Math.round(bodyH * ratio))) : height === 'fill' ? 270 : Math.round(height * 0.42)

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-[22px] bg-[#23203b] shadow-lg ${highlight ? 'ring-[3px] ring-[#ffc21a] ring-offset-0 shadow-[0_0_0_9px_rgba(255,210,63,.25)]' : ''}`}
      style={{ height: height === 'fill' ? '100%' : height, ['--navi-code-size' as string]: `${fontSize}px` }}
    >
      {banner}
      {/* 上の帯：ファイルと実行 */}
      <div className="flex h-[52px] flex-none items-center gap-2 bg-[#1b1832] px-3">
        {/* ファイルがふえたら（チャレンジのファイルなど）、ここだけ横にスクロールして、▶ 実行はいつも見えるように */}
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto [scrollbar-width:none]">
        {Object.keys(files).map((name) => (
          <button
            key={name}
            ref={name === active ? (el) => el?.scrollIntoView({ block: 'nearest', inline: 'nearest' }) : undefined}
            onClick={() => setActive(name)}
            className={`flex h-[34px] flex-none items-center gap-2 whitespace-nowrap rounded-[10px] px-3 font-mono text-sm font-bold ${
              name === active ? 'bg-[#23203b] text-white' : 'text-[#8a85ad] hover:text-white'
            }`}
          >
            <span className="h-4 w-4 rounded-[5px] bg-[linear-gradient(135deg,#4f7cff_50%,#ffd23f_50%)]" />
            {name}
          </button>
        ))}
        <button onClick={addFile} className="h-[34px] flex-none rounded-[10px] px-3 text-sm font-bold text-[#8a85ad] hover:text-white" title="ファイルを足す">
          ＋
        </button>
        </div>
        {/* 文字の大きさ */}
        <div className="flex flex-none items-center rounded-full bg-[#2b2650] p-0.5 text-[#cfcbe8]">
          <button
            onClick={() => changeFont(-1)}
            disabled={fontSize === FONT_SIZES[0]}
            className="grid h-[30px] w-[30px] place-items-center rounded-full text-[13px] font-black hover:bg-[#3a3462] hover:text-white disabled:opacity-35"
            title="コードの文字を小さく"
            aria-label="コードの文字を小さく"
          >
            A−
          </button>
          <span className="w-[26px] text-center font-mono text-[11px] text-[#8a85ad]">{fontSize}</span>
          <button
            onClick={() => changeFont(1)}
            disabled={fontSize === FONT_SIZES[FONT_SIZES.length - 1]}
            className="grid h-[30px] w-[30px] place-items-center rounded-full text-[15px] font-black hover:bg-[#3a3462] hover:text-white disabled:opacity-35"
            title="コードの文字を大きく"
            aria-label="コードの文字を大きく"
          >
            A＋
          </button>
        </div>
        {tools}
        {(roomy || status === 'booting' || busy) && (
          <span className="max-w-[130px] flex-none truncate text-xs font-bold text-[#8a85ad]" title="Ctrl + Enter でも実行できます">
            {status === 'booting' ? 'Python を準備中…' : busy ? (inputPrompt !== null ? '入力を待っています' : '実行中…') : 'Ctrl+Enter でも実行'}
          </span>
        )}
        {busy || status === 'app' ? (
          <button onClick={stop} className="flex h-[38px] flex-none items-center gap-2 whitespace-nowrap rounded-full bg-[#ef5a5a] px-5 font-black text-white shadow-[0_4px_0_#c13f3f]">
            ■ とめる
          </button>
        ) : (
          <button
            onClick={run}
            disabled={status === 'booting'}
            title="実行（Ctrl + Enter）"
            className="flex h-[38px] flex-none items-center gap-2 whitespace-nowrap rounded-full bg-[#22b573] px-5 font-black text-white shadow-[0_4px_0_#16905a] disabled:opacity-50"
          >
            ▶ 実行
          </button>
        )}
      </div>

      <div ref={body} className="flex min-h-0 flex-1 flex-col">
      {/* コード */}
      <div className="relative min-h-0 flex-1">
        <div ref={editorHost} onMouseDownCapture={() => onFocus?.()} onKeyDownCapture={() => onFocus?.()} className="h-full overflow-hidden" />
        {overlay}
      </div>

      {/* コードとターミナルの境目：上下にドラッグして高さを変える（ダブルクリックでもとに） */}
      <div
        role="separator"
        aria-orientation="horizontal"
        aria-label="ターミナルの高さ（上下にドラッグ・矢印キーでも変えられる）"
        tabIndex={0}
        onPointerDown={dragTerm}
        onDoubleClick={() => nudgeTerm(0.36 - termRatio)}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
          e.preventDefault()
          nudgeTerm(e.key === 'ArrowUp' ? 0.05 : -0.05)
        }}
        title="上下にドラッグして、コードとターミナルの広さを変えられるよ（ダブルクリックでもとに）"
        className="group flex h-[14px] flex-none cursor-row-resize touch-none items-center justify-center bg-[#1b1832] outline-none hover:bg-[#2b2650] focus-visible:bg-[#2b2650]"
      >
        <span className="h-1 w-14 rounded bg-[#4a4378] group-hover:bg-[#ffd23f] group-focus-visible:bg-[#ffd23f]" />
      </div>

      {/* ターミナル（とアプリの窓） */}
      <div className={`grid flex-none bg-[#120f24] ${showApp ? 'grid-cols-[0.75fr_1.4fr]' : 'grid-cols-1'}`} style={{ height: termHeight }}>
        <div className="flex min-h-0 flex-col border-r border-[#241f40]">
          <div className="flex h-[38px] flex-none items-center gap-4 border-b border-[#241f40] px-4 text-[13px] font-bold text-[#8a85ad]">
            <b className="-mb-[10px] border-b-2 border-[#ffd23f] pb-2 text-white">ターミナル</b>
            <span className="flex-1" />
            <button
              onClick={() => {
                pendingRef.current = []
                setLines([])
              }}
              className="hover:text-white"
            >
              🗑 けす
            </button>
          </div>
          {inputsHint && inputsHint.length > 0 && (
            <div className="flex-none border-b border-[#241f40] bg-[rgba(255,210,63,.08)] px-4 py-1.5 text-[13px] font-bold text-[#ffe6a8]">
              入れる値：{inputsHint.map((v, i) => (
                <span key={i} className="mx-1 rounded bg-[rgba(255,210,63,.2)] px-1.5 font-mono text-white">{v}</span>
              ))}
              <span className="ml-1 text-[#9d98c2]">（この順に入れると、動画と同じ結果になるよ）</span>
              {/* 1つのファイルに書き足していくので、上の行の input の質問も出る（2026-10-26 ステップ7） */}
              {/* 字下げした行（while の中の聞きなおしなど）の input は、くり返したときだけ聞くので数えない（ステップ38） */}
              {((files[isChallengeFile(active) ? active : Object.keys(files)[0]] ?? '').match(/^\S[^\n]*\binput\s*\(/gm)?.length ?? 0) > inputsHint.length && (
                <span className="ml-1 text-[#ffe6a8]">上の行の質問にも、答えてね（答えは何でもOK）</span>
              )}
            </div>
          )}
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2 font-mono leading-[1.7] text-[#cfcbe8]" style={{ fontSize: fontSize - 1 }}>
            {lines.map((l) => {
              if (l.kind === 'cmd')
                return (
                  <div key={l.id} className="whitespace-pre-wrap">
                    <span className="text-[#7ee2a8]">&gt;</span> {l.text}
                  </div>
                )
              if (l.kind === 'answer')
                return (
                  <div key={l.id} className="whitespace-pre-wrap">
                    {l.prompt}
                    <span className="rounded bg-[rgba(255,210,63,.18)] px-1 text-white">{l.text}</span>
                  </div>
                )
              if (l.kind === 'explain')
                return (
                  <div key={l.id} className="my-1 rounded-r-lg border-l-[3px] border-[#ffd23f] bg-[rgba(255,210,63,.1)] px-3 py-1 font-sans text-[13.5px] font-bold text-[#ffe6a8]">
                    {l.text}
                    {l.trace && (
                      <details className="mt-1 font-mono text-[12px] font-normal text-[#9d98c2]">
                        <summary className="cursor-pointer">くわしいエラー</summary>
                        <pre className="whitespace-pre-wrap">{l.trace}</pre>
                      </details>
                    )}
                  </div>
                )
              const color =
                l.kind === 'err' ? 'text-[#ff9b9b]' : l.kind === 'info' ? 'text-[#9d98c2]' : l.kind === 'ok' ? 'text-[#9d98c2]' : ''
              return (
                <div key={l.id} className={`whitespace-pre-wrap ${color}`}>
                  {l.kind === 'ok' ? `（${l.text}）` : l.text}
                </div>
              )
            })}
            {inputPrompt !== null && (
              <div className="flex items-center whitespace-pre-wrap">
                <span>{inputPrompt}</span>
                <input
                  ref={inputBox}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.nativeEvent.isComposing) sendInput()
                  }}
                  className="min-w-0 flex-1 rounded bg-[rgba(255,210,63,.18)] px-1 text-white outline-none"
                  aria-label="入力"
                />
                <span className="ml-2 font-sans text-xs text-[#9d98c2]">Enter で決定</span>
              </div>
            )}
            {status !== 'booting' && !busy && inputPrompt === null && (
              <div>
                <span className="text-[#7ee2a8]">&gt;</span> <span className="inline-block h-[18px] w-[9px] animate-pulse bg-[#cfcbe8] align-[-3px]" />
                {lines.length === 0 && (
                  <span className="ml-3 font-sans text-[13px] font-bold text-[#8a85ad]">▶ 実行 か Ctrl + Enter で、ここに結果が出るよ</span>
                )}
              </div>
            )}
            <div ref={termEnd} />
          </div>
        </div>

        {showApp && (
          <AppWindow
            tree={tk}
            message={tkMessage}
            onCloseMessage={() => setTkMessage(null)}
            onEvent={(ev) => workerRef.current?.postMessage({ type: 'tk-event', ...ev })}
          />
        )}
      </div>
      </div>
    </div>
  )
}
