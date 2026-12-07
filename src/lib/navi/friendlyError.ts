// Python のエラーを、小学生〜中学生向けのやさしい説明に言いかえる
export type PyError = {
  type: string
  message: string
  file: string
  line: number | null
  trace: string
  // エラーの行と、その上の行の文（字下げつき。worker がファイルから取る・ステップ34）
  lineText?: string
  prevLineText?: string
  // エラーの行より上の行（ステップ37）
  aboveText?: string
}

// Python のことば。名前としては使えないので、NameError にこの名前が出るのは全角の英字で打ったとき
// （Python は全角の英字を半角の名前に読みかえるが、ことばにはならない・ステップ36）。
// ふだんは PyEditor の実行前のチェックが全角を先に見つけるので、ここに来るのは import 先のファイルなどに全角があるとき。
// Ｔｒｕｅ・Ｆａｌｓｅ・Ｎｏｎｅ は NameError ではなく ValueError になるので入れない
const KEYWORDS = ['break', 'continue', 'pass', 'while', 'for', 'in', 'if', 'elif', 'else', 'import', 'def', 'return',
  'and', 'or', 'not', 'is']

// whlie・While・wile のように、while のつづりをまちがえたとき（ステップ37）。
// Python 3.13 には「Did you mean 'while'」が出ないので、エラーの行の先頭のことばを見る
function misspelledWhile(lineText: string | undefined): boolean {
  // whlie n <= 5:  # コメント・whlie(n <= 5): も受ける
  const w = lineText?.match(/^\s*([A-Za-z]+)(?:\s+|\()[^\n]*:\s*(#.*)?$/)?.[1]
  if (!w || w === 'while' || !/^w/i.test(w)) return false
  const a = w.toLowerCase()
  const b = 'while'
  // ならべかえ（whlie）・1文字ぬけ（wile）・1文字多い（whiile）・大文字（While）を受ける
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  return d[a.length][b.length] <= 2
}

// sum のリストの数を " " でかこんだとき（ステップ24）。sum(x) + "円" のように + で文字をつないだ行は、ふつうの「文字と数」のまちがい
const sumQuoted = (err: PyError) =>
  err.message.includes("unsupported operand type(s) for +: 'int' and 'str'") &&
  /\bsum\s*\(/.test(err.trace) && !/\)\s*\+|\+\s*["']/.test(err.trace)
// kaisu = [35, 42, 28, 50], 45 のように、数をリストの外に書いて sum したとき（ステップ24）
const sumOutside = (err: PyError) =>
  err.message.includes("unsupported operand type(s) for +: 'int' and 'list'") && /\bsum\s*\(/.test(err.trace)

export function friendlyError(err: PyError): string {
  const { type, message } = err
  const where = err.line ? `${err.line}行目` : 'どこか'

  if (message.includes('NAVI_NO_INPUT')) {
    return 'このブラウザでは input() が使えません。先生に、Chrome か Edge の新しいものにしてもらおう'
  }
  if (type === 'SyntaxError' || type === 'IndentationError' || type === 'TabError') {
    const full = message.match(/invalid character '(.)'/)
    // × ÷ には半角がないので、「半角で」ではなく、パイソンの記号を教える
    if (full && full[1] === '×') return `${where}の × は、パイソンではつかえないよ。かけ算は * で書こう`
    if (full && full[1] === '÷') return `${where}の ÷ は、パイソンではつかえないよ。わり算は / で書こう`
    if (full) return `${where}に、全角の「${full[1]}」が入っているよ。半角（英数字モード）で打ち直そう`
    if (message.includes('was never closed')) return `${where}のカッコ ( が閉じていないよ。 ) を足そう`
    // print(i, "は偶数”) のように、文字のおわりを全角の ” でとじたとき（ステップ35）。" の中なので、実行前の全角チェックでは見つからない
    const fullQuote = message.includes('unterminated string literal') ? err.lineText?.match(/[”“＂]/) : null
    if (fullQuote) return `${where}：文字のおわりの ${fullQuote[0]} が全角になっているよ。半角にもどして " でとじよう`
    if (message.includes('unterminated string literal') || message.includes('EOL while scanning'))
      return `${where}の " " が片方だけになっているよ。文字のおわりにも " をつけよう`
    // for の中に for で、print の字下げが1つだけのとき（ステップ34）。字下げはあるが、すぐ上の for の中に入っていない
    // エラーの行が for の行そのもの（ファイルの最後が for で終わる）ときは、今までの説明
    const blockOf = message.match(/expected an indented block after '(\w+)' statement on line (\d+)/)
    if (blockOf && err.line && err.line > Number(blockOf[2]) && err.lineText && /^[ \t]+\S/.test(err.lineText))
      return `${where}：すぐ上の ${blockOf[1]} の中に入れるには、字下げをもう1つ（Tab をもう1回）ふやそう`
    if (message.includes('expected an indented block')) return `${where}の行のはじめに、半角スペース4つ（字下げ）が必要だよ`
    // Backspace を押しすぎて、for の行が上のコメントの行とつながったとき（ステップ34）。for の行がコメントになり、次の行が unexpected indent になる
    if (message.includes('unexpected indent') && err.line && err.prevLineText && /^\s*#.*[^\s#]for\s+\w+\s+in\b.*:\s*$/.test(err.prevLineText))
      return `${err.line - 1}行目：for の行が、上のコメントの行とつながっているよ。for の前で Enter を押して、行を分けよう`
    if (message.includes('unexpected indent')) return `${where}の行のはじめに、いらないスペースがあるよ`
    // 字下げの空白の数が、上の行とそろっていないとき（ステップ37：Backspace をとちゅうで止めた）
    if (message.includes('unindent does not match'))
      return `${where}の字下げの空白の数が、上の行とそろっていないよ。行のはじめの空白を Backspace で消して、Tab で入れ直そう`
    // break・continue を、くり返しの外に書いたとき（ステップ36 の動画 S07・ステップ37 で while も）
    if (message.includes("'break' outside loop"))
      return `${where}：break は、くり返し（for や while）の 中でしか 使えないよ。for や while の 中に 字下げして 書こう`
    if (message.includes("'continue' not properly in loop"))
      return `${where}：continue は、くり返し（for や while）の 中でしか 使えないよ。for や while の 中に 字下げして 書こう`
    // elif のまちがい（ステップ18）。else if は expected ':' になり「コロンをつけよう」では直せないので、先に見る
    if (/\belse\s+if\b/.test(err.trace)) return `${where}：else if ではなく、elif と書こう`
    if (/\belseif\b/.test(err.trace) || message.includes("Did you mean 'elif'")) return `${where}：elseif ではなく、elif と書こう`
    if (message.includes("'elif' block follows an 'else' block")) return `${where}：else のあとに elif は書けないよ。elif は else より前に書こう`
    // for i + 1 in range(5): のように、for のうしろに i + 1 を書いたとき（ステップ32）
    if (message.includes('cannot assign to expression') && /^\s*for\b/m.test(err.trace))
      return `${where}：for のうしろは i だけ。1 をたすのは print の中だよ（れい：print(i + 1)）`
    // else i % 2 == 1: のように、else のうしろに条件を書いたとき（ステップ35）。else if は上の elif の説明
    if (message.includes("expected ':'") && /^\s*else\s+[^\s:#]/.test(err.lineText ?? ''))
      return `${where}：else のうしろには、条件を書かないよ。else: だけにしよう`
    if (message.includes("expected ':'")) return `${where}の行のおわりに : （コロン）をつけよう`
    if (message.includes('unmatched')) return `${where}に、開いていないカッコの ) があるよ`
    // whlie・While のように、while のつづりをまちがえたとき（ステップ37）
    if ((message.includes('invalid syntax') || message.includes("Did you mean 'while'")) && misspelledWhile(err.lineText))
      return `${where}：while のつづりは w・h・i・l・e。小文字で書こう`
    // if word = "ひらけごま": のように、くらべるのに = を1つだけ書いたとき（ステップ17の動画と同じ説明）
    if (message.includes("Maybe you meant '=='")) return `${where}：くらべるときは = を2つ（==）書こう`
    // for dan in [1 2]: のように、カンマをわすれたとき（ステップ34）
    if (message.includes('Perhaps you forgot a comma')) return `${where}：ならべたもののあいだに、カンマ（,）をわすれていないかな`
    // else を print と同じ字下げ（if より深い所）に書いたとき（ステップ35）
    // else: だけの行で、上の if より字下げが深いときだけ（else:: や、上の print の字下げが消えた形には出さない）
    if (message.includes('invalid syntax') && /^\s*else\s*:\s*(#.*)?$/.test(err.lineText ?? '') &&
        (err.lineText ?? '').search(/\S/) > (err.aboveText ?? '').split('\n').reduce((d, l) => (/^\s*(if|elif)\b/.test(l) ? l.search(/\S/) : d), 99))
      return `${where}：else は、if と はしをそろえよう。print の行のおわりで Enter を押したら、Backspace を1回`
    // エラーの行の、文字（" " や ' ' の中）を "S" にしたもの（文字の中の記号やことばを見ないため・ステップ35）
    const bare = (err.lineText ?? '').replace(/"[^"\n]*"|'[^'\n]*'/g, '"S"')
    // print(i "は偶数") のように、名前のすぐあとに " を書いたとき（ステップ35）。名前のあとの " には「Perhaps you forgot a comma」が出ない
    // print(i"は偶数") のように空白がない形も。f" r" b" のような前置きの字は文字の一部なので外す
    if (message.includes('invalid syntax') && /\bprint\s*\([^\n]*?(?:[\w)\]]\s+"S"|(?![fFrRbBuU]{1,2}"S")\b\w+"S"|[)\]]"S")/.test(bare))
      return `${where}：ならべたもののあいだに、カンマ（,）をわすれていないかな`
    // if ten => 80: のように、= を左に書いたとき（ステップ35・ステップ17 と同じ説明）
    if (message.includes('invalid syntax') && /=\s*[<>]/.test(bare))
      return `${where}：= は いつも 右がわ。>= や <= と書こう（ステップ17）`
    if (message.includes('invalid syntax')) return `${where}の書き方がPythonのきまりと合っていないよ。動画のコードと1文字ずつ見くらべよう`
    return `${where}の書き方をもう一度見てみよう（${message}）`
  }
  if (type === 'NameError') {
    const name = message.match(/name '(.+?)' is not defined/)
    // import をわすれたとき（ステップ22の動画と同じ説明）
    if (name && ['random', 'math', 'time'].includes(name[1]))
      return `${where}：「${name[1]}」を使うには、いちばん上に import ${name[1]} と書こう`
    // append(kaisu, 45) のように、リストの道具をドットなしで書いたとき（ステップ25の動画と同じ説明）
    // 名前のあとに ( があるときだけ（index などを変数の名前に使ったときは、下のいつもの説明）
    if (name && ['append', 'pop', 'index'].includes(name[1])) {
      const box = err.trace.match(new RegExp(`\\b${name[1]}\\s*\\(\\s*([A-Za-z_]\\w*)?`))
      if (box) return `${where}：${name[1]} は、リストの名前のあとに . をつけて書こう（れい：${box[1] ?? 'kaisu'}.${name[1]}( )）`
    }
    // randint(1, 6) のように、random. をつけずに書いたとき（ステップ26）。名前のあとに ( があるときだけ
    if (name && ['randint', 'choice'].includes(name[1]) && new RegExp(`\\b${name[1]}\\s*\\(`).test(err.trace))
      return `${where}：${name[1]} は、random.${name[1]}( ) のように、random と . をつけて書こう`
    // for より上で print(i) のように、for の i を使ったとき（ステップ30）。i の箱は for の行が作る。
    // i はステップ30 から使う名前（ステップ1〜29 のコードには出てこない）
    // while で数えていて print(i) や while i <= 5: と書いたとき（ステップ37）。
    // エラーの行かその上に while があって、for i の行がないときは、上で作った箱の名前を使う
    const upTo = `${err.aboveText ?? ''}\n${err.lineText ?? ''}`
    if (name && name[1] === 'i' && /^\s*while\b/m.test(upTo) && !/^\s*for\s+i\s+in\b/m.test(upTo))
      return `${where}：i の箱は、まだ作られていないよ。while で数えるときは、上の行で作った箱の名前（れい：n）を使おう`
    if (name && name[1] === 'i')
      return `${where}：i の箱は、for の行で作られるよ。for より上では、まだ箱がないんだ。for の行の名前も i になっているか確かめよう`
    // ｂｒｅａｋ のように、Python のことばを全角の英字で打ったとき（ステップ36）。つづりは合っているので、全角を教える
    if (name && KEYWORDS.includes(name[1]))
      return `${where}の ${name[1]} が全角になっているよ。半角（英数字モード）で打ち直そう`
    if (name) return `${where}の「${name[1]}」という名前が、まだ作られていないよ。つづり・大文字小文字・" " のつけわすれを確かめよう`
  }
  if (type === 'TypeError') {
    // if tensu >= 80: のように、リストぜんぶを数とくらべたとき（ステップ35）
    if (/not supported between instances of '(list' and 'int|int' and 'list)'/.test(message))
      return `${where}：リストぜんぶとは くらべられないよ。for で入った箱の名前でくらべよう`
    // if ten >= "80": のように、数と文字をくらべたとき（ステップ35）。input の答えのままくらべたときも同じエラー
    if (/not supported between instances of '(int' and 'str|str' and 'int)'/.test(message))
      return `${where}：数と文字は くらべられないよ。数は かぎかっこでかこまないよ（input の答えなら int( ) でかこもう）`
    // print(i) + 1 のように、print のかっこの外で 1 をたしたとき（ステップ32）
    if (message.includes("unsupported operand type(s) for +: 'NoneType' and") && /\bprint\s*\([^\n]*\)\s*\+/.test(err.trace))
      return `${where}：+ でたすものは、print のかっこの中に書こう（れい：print(i + 1)）`
    // for ryouri in range(lunch): のように、リストを range でかこんだとき（ステップ33）
    if (message.includes("'list' object cannot be interpreted as an integer"))
      return `${where}：リストは range( ) でかこまないよ（れい：for ryouri in lunch:）`
    // print(lunch[ryouri]) のように、for で入った中身を番号にしたとき（ステップ33）
    // ステップ21 の lunch[bango]（int わすれ）でも同じエラーになるので、両方に合う文にする
    if (message.includes('list indices must be integers or slices, not str'))
      return `${where}：[ ] の中は番号（数）だよ。input の答えなら int( ) でかこもう。for で入った中身なら、そのまま使えるよ（れい：print(ryouri)）`
    // for i in 5: のように、range をわすれて数を書いたとき（ステップ30 の動画と同じ説明）
    if (message.includes("'int' object is not iterable") && /\bfor\b[^\n]*\bin\b/.test(err.trace))
      return `${where}：くり返す回数は range( ) でかこもう（れい：range(5)）`
    // sum のリストの数を " " でかこんだとき（ステップ24）。下の「数も " " でかこもう」とは逆なので、先に見る
    if (sumQuoted(err)) return `${where}：リストの数に " " がついているよ。数は " " なしで書こう`
    if (sumOutside(err)) return `${where}：リストの外に数があるよ。数は [ ] の中に書こう`
    // random.randint(6) のように、数を1つだけ書いたとき（ステップ26の動画と同じ説明）
    if (/randint\(\) missing \d required positional argument/.test(message))
      return `${where}：randint の ( ) には、数を2つ書こう（れい：random.randint(1, 6)）`
    // print("あなたの番号は" + bango) のように、print の中で文字と数の名前や randint を + でつないだとき（ステップ26）。
    // input の中（ステップ27）はカンマが使えないので、print のときだけ。ステップ9 の str( ) の場面は print("…" + str(x)) でエラーにならない
    const plusName = message.includes('can only concatenate str')
      ? err.trace.match(/print\(\s*(["'][^"'\n]*["'])\s*\+\s*([A-Za-z_][\w.]*(?:\([^()\n]*\))?)\s*\)/)
      : null
    if (plusName)
      return `${where}：文字と数は + でつなげないよ。カンマで区切って、print(${plusName[1]}, ${plusName[2]}) のように書こう`
    // print(kai + "回") のように、数の名前のうしろに文字を + でつないだとき（ステップ33）。上の plusName の逆の形
    const namePlus = message.includes("unsupported operand type(s) for +: 'int' and 'str'")
      ? err.trace.match(/print\(\s*([A-Za-z_]\w*)\s*\+\s*(["'][^"'\n]*["'])\s*\)/)
      : null
    if (namePlus)
      return `${where}：数と文字は + でつなげないよ。カンマで区切って、print(${namePlus[1]}, ${namePlus[2]}) のように書こう`
    // print("クイズは全部で" + len(mondai) + "問") のように、print の中で len( ) の数を文字と + でつないだとき（ステップ29）。
    // その行の + をカンマにした形を見せる
    const lenPlus = message.includes('can only concatenate str') || message.includes("unsupported operand type(s) for +: 'int' and 'str'")
      ? err.trace.split('\n').find((l) => /\bprint\s*\(/.test(l) && /\+\s*len\s*\(|\blen\s*\([^()\n]*\)\s*\+/.test(l))
      : undefined
    if (lenPlus)
      return `${where}：len( ) の数は、文字と + でつなげないよ。カンマで区切って、${lenPlus.trim().replace(/\s*\+\s*(len\s*\([^()\n]*\))/g, ', $1').replace(/(len\s*\([^()\n]*\))\s*\+\s*/g, '$1, ')} のように書こう`
    // random.randint(0, mondai - 1) のように、リストから数をひいたとき（ステップ29）
    if (message.includes("unsupported operand type(s) for -: 'list' and 'int'")) {
      const ls = err.trace.match(/([A-Za-z_]\w*)\s*-\s*\d/)
      return `${where}：リストから数はひけないよ。len(${ls ? ls[1] : 'mondai'}) - 1 のように、len( ) でこ数にしてからひこう`
    }
    // len[mondai] のように、len に [ ] をつけたとき（ステップ29）
    if (message.includes("'builtin_function_or_method' object is not subscriptable") && /\blen\s*\[/.test(err.trace)) {
      const ls = err.trace.match(/\blen\s*\[\s*([A-Za-z_]\w*)/)
      return `${where}：len は len(${ls ? ls[1] : 'mondai'}) のように、( ) で書こう`
    }
    // input(str(suji1), "たす") のように、input の ( ) にカンマで2つ以上入れたとき（ステップ27）
    if (/input expected at most 1 argument|_navi_input\(\) takes from 0 to 1 positional argument/.test(message))
      return `${where}：input の ( ) に入れられる文字は1つだけ。str( ) と + でつないでから入れよう`
    // mondai = suji1 + "たす" … のように、数の名前を str( ) でかこまずに文字とつないだとき（ステップ27の動画と同じ説明）。
    // print の行は、上（カンマで区切ろう）と下（いつもの説明）にまかせる
    const bareNum = message.includes('can only concatenate str (not "int")') || message.includes("unsupported operand type(s) for +: 'int' and 'str'")
      ? err.trace.split('\n').filter((l) => !/\bprint\s*\(/.test(l))
          .map((l) => l.match(/(?<![\w.("'])([A-Za-z_]\w*)\s*\+\s*["']|["']\s*\+\s*([A-Za-z_]\w*)\b(?!\s*[.(])/))
          .find((m) => m)
      : null
    if (bareNum)
      return `${where}：数を文字とつなぐときは、str( ) でかこもう（れい：str(${bareNum[1] ?? bareNum[2]})）`
    // input(nazo + "は？") のように、リストの名前に番号をつけずに文字とつないだとき（ステップ28）
    if (message.includes('can only concatenate list (not "str")')) {
      const ls = err.trace.match(/([A-Za-z_]\w*)\s*\+\s*["']/)
      return `${where}：リストと文字は + でつなげないよ。${ls ? ls[1] : 'nazo'}[ban] のように、番号をつけて1つ取り出そう`
    }
    if (message.includes('can only concatenate str') || message.includes("unsupported operand type(s) for +: 'int' and 'str'"))
      return `${where}：文字と数は + でつなげないよ。数も " " でかこもう`
    // input の答え（文字）のまま計算したとき（ステップ8：(ue + shita) * takasa など・動画と同じ説明）
    if (message.includes("can't multiply sequence") || (message.includes('unsupported operand') && message.includes("'str'")))
      return `${where}：文字のままでは計算できないよ。float( ) で数にしよう`
    if (message.includes('takes') && message.includes('positional argument'))
      return `${where}：関数に渡すもの（引数）の数が合っていないよ`
    if (message.includes('not callable')) return `${where}：( ) をつけて呼べないものに ( ) がついているよ`
  }
  if (type === 'ValueError' && (message.includes('invalid literal for int()') || message.includes('could not convert string to float')))
    return `${where}：数ではない文字を数にしようとしたよ。答えは半角の数字で入れよう`
  // kaisu.index(4) のように、リストにない数の番号を調べたとき（ステップ25）
  if (type === 'ValueError' && message.includes('is not in list'))
    return `${where}：その数は、リストの中にないよ。index( ) のかっこには、リストの中にある数を書こう`
  if (type === 'ZeroDivisionError') return `${where}：0 でわり算はできないよ`
  if (type === 'IndexError') return `${where}：リストの番号が大きすぎるよ。番号は 0 から始まるよ`
  if (type === 'KeyError') return `${where}：辞書にない名前（キー）を使ったよ。つづりを確かめよう`
  // kaisu.sorted() と書いたとき（ステップ25）。sorted はドットなしで、かっこの中にリストを書く
  if (type === 'AttributeError' && message.includes("has no attribute 'sorted'")) {
    const box = err.trace.match(/([A-Za-z_]\w*)\s*\.\s*sorted\b/)
    return `${where}：sorted は sorted(${box ? box[1] : 'kaisu'}) のように、かっこの中にリストを書こう`
  }
  if (type === 'AttributeError') return `${where}：その道具には、その名前の使い方がないよ。つづりを確かめよう`
  if (type === 'ModuleNotFoundError') {
    const mod = message.match(/No module named '(.+?)'/)
    return `${where}：「${mod ? mod[1] : ''}」というファイルや道具が見つからないよ。ファイル名とつづりを確かめよう`
  }
  return `${where}でエラーが出たよ（${type}）。動画のコードと見くらべよう`
}

// 先生の画面の「苦手」で数えるエラーの種類（friendlyError と同じ分け方）
export function errorKind(err: PyError): string {
  const { type, message } = err
  if (message.includes('NAVI_NO_INPUT')) return 'other'
  if (type === 'SyntaxError' || type === 'IndentationError' || type === 'TabError') {
    if (/invalid character '[×÷]'/.test(message)) return 'mathSign'
    if (message.includes('invalid character')) return 'fullwidth'
    if (message.includes('was never closed') || message.includes('unmatched')) return 'paren'
    if (message.includes('unterminated string literal') || message.includes('EOL while scanning')) return 'quote'
    if (message.includes('indent')) return 'indent'
    if (message.includes("expected ':'")) return 'colon'
    return 'syntax'
  }
  if (type === 'NameError') return 'name'
  if (type === 'TypeError') {
    if (sumQuoted(err)) return 'numQuote'
    if (message.includes('can only concatenate str') || message.includes("unsupported operand type(s) for +: 'int' and 'str'")) return 'concat'
    if (message.includes("can't multiply sequence") || (message.includes('unsupported operand') && message.includes("'str'"))) return 'strCalc'
    return 'type'
  }
  if (type === 'ValueError') return 'value'
  if (type === 'IndexError' || type === 'KeyError') return 'index'
  return 'other'
}

// エラーの種類ごとの名前と、先生の声かけの例
export const ERROR_TALK: Record<string, { label: string; talk: string }> = {
  fullwidth: { label: '全角で打った', talk: '「キーボードの『半角/全角』を押して、A にしてから打ってみよう」' },
  mathSign: { label: '× ÷ を使った', talk: '「Python のかけ算は * 、わり算は / だよ。キーボードのどこにあるかな？」' },
  paren: { label: 'カッコの閉じわすれ', talk: '「( と ) の数を、指でかぞえてみよう」' },
  quote: { label: '" の閉じわすれ', talk: '「文字のはじめと おわりに " があるか、見てみよう」' },
  indent: { label: '字下げ（行のはじめの空白）', talk: '「if・for・while の次の行は、Tab キーで字下げしよう」' },
  colon: { label: ': のつけわすれ', talk: '「if・for・while の行のおわりに : はある？」' },
  syntax: { label: '書き方のまちがい', talk: '「💡 ヒントのコードと、1文字ずつくらべてみよう」' },
  name: { label: '名前のつづり・作りわすれ', talk: '「その名前、上の行で = で作ってある？ つづりは同じ？」' },
  numQuote: { label: '数のリストに \" \"', talk: '「数のリストは \" \" なしで書くよ。リストの行を見てみよう」' },
  concat: { label: '文字と数を + でつないだ', talk: '「数も \" \" でかこむと、文字としてつなげられるよ」' },
  strCalc: { label: 'input の答えのまま計算', talk: '「input の答えは文字だよ。float( ) で数にしてから計算しよう」' },
  type: { label: '型のまちがい', talk: '「黄色い説明を、いっしょに読もう。何行目って書いてある？」' },
  value: { label: '数にできない値', talk: '「答えは半角の数字で入れてみよう」' },
  index: { label: 'リストの番号・辞書の名前', talk: '「番号は 0 から始まるよ。いくつ入っているか数えてみよう」' },
  other: { label: 'そのほかのエラー', talk: '「黄色い説明を、いっしょに読もう。何行目って書いてある？」' },
}
