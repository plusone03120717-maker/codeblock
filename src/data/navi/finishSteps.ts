// Python ナビの「仕上げ5問」。31-N はステップ N の仕上げ（55ステップ。番号は build-navi-finish.py の NEW_STEP）。
// このファイルは scripts/build-navi-finish.py で作る。直すときはそちらを直して作り直す（手で直さない）。
// 答えは scripts/build-navi-finish.py --check と scripts/verify-missions.ts で Python を動かして確かめてある。
import type { Lesson, Mission } from "@/types";
import type { LessonTutorial } from "@/data/tutorials";

export const finishStepLessons: Lesson[] = [
  {
    "id": "31-2",
    "unitNumber": 31,
    "subNumber": 2,
    "title": "ステップ2の仕上げ",
    "description": "ひき算・かけ算・わり算と、計算のじゅんばん・かっこ",
    "difficulty": "かんたん"
  },
  {
    "id": "31-3",
    "unitNumber": 31,
    "subNumber": 3,
    "title": "ステップ3の仕上げ",
    "description": "わり算の / と //、あまりの %",
    "difficulty": "かんたん"
  },
  {
    "id": "31-4",
    "unitNumber": 31,
    "subNumber": 4,
    "title": "ステップ4の仕上げ",
    "description": "変数（箱）に数を入れて、表示や計算に使おう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-5",
    "unitNumber": 31,
    "subNumber": 5,
    "title": "ステップ5の仕上げ",
    "description": "箱をいくつも使って、台形などの面積を計算しよう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-6",
    "unitNumber": 31,
    "subNumber": 6,
    "title": "ステップ6の仕上げ",
    "description": "＋ で文字をつなぎ、＊ で文字をくりかえそう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-7",
    "unitNumber": 31,
    "subNumber": 7,
    "title": "ステップ7の仕上げ",
    "description": "input で質問して、入れた答えを使おう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-8",
    "unitNumber": 31,
    "subNumber": 8,
    "title": "ステップ8の仕上げ",
    "description": "input で数を聞いて、float で計算できる数にしよう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-9",
    "unitNumber": 31,
    "subNumber": 9,
    "title": "ステップ9の仕上げ",
    "description": "データの型（str・int・float・bool）を知って、かえたり調べたりしよう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-10",
    "unitNumber": 31,
    "subNumber": 10,
    "title": "ステップ10の仕上げ",
    "description": "+=・-=・*=・/= で、箱の中身を短い書き方でかえよう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-11",
    "unitNumber": 31,
    "subNumber": 11,
    "title": "ステップ11の仕上げ",
    "description": "input・int・計算・カンマで、自分の計算アプリを作ろう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-12",
    "unitNumber": 31,
    "subNumber": 12,
    "title": "ステップ12の仕上げ",
    "description": "今あるアプリに、かざり・買い足し・ポイントを足してアレンジしよう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-13",
    "unitNumber": 31,
    "subNumber": 13,
    "title": "ステップ13の仕上げ",
    "description": "len( ) で、文字の数を数えよう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-14",
    "unitNumber": 31,
    "subNumber": 14,
    "title": "ステップ14の仕上げ",
    "description": "[ ] で、文字の一部を取り出そう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-15",
    "unitNumber": 31,
    "subNumber": 15,
    "title": "ステップ15の仕上げ",
    "description": "if（もしも）で、条件が合うときだけ動かそう",
    "difficulty": "かんたん"
  },
  {
    "id": "31-16",
    "unitNumber": 31,
    "subNumber": 16,
    "title": "ステップ16の仕上げ",
    "description": "else（でなければ）で、条件が合わないときの動きを書こう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-17",
    "unitNumber": 31,
    "subNumber": 17,
    "title": "ステップ17の仕上げ",
    "description": "以上・同じ・ちがうの、くらべる記号を使おう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-18",
    "unitNumber": 31,
    "subNumber": 18,
    "title": "ステップ18の仕上げ",
    "description": "elif で条件をふやして、3つ・4つに分けよう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-19",
    "unitNumber": 31,
    "subNumber": 19,
    "title": "ステップ19の仕上げ",
    "description": "and・or で、ふたつの条件を合わせよう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-20",
    "unitNumber": 31,
    "subNumber": 20,
    "title": "ステップ20の仕上げ",
    "description": "つぶやきアプリで、上から順に・if の外をたしかめよう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-21",
    "unitNumber": 31,
    "subNumber": 21,
    "title": "ステップ21の仕上げ",
    "description": "リストを作って、番号で取り出そう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-22",
    "unitNumber": 31,
    "subNumber": 22,
    "title": "ステップ22の仕上げ",
    "description": "random.choice で、リストからランダムに選ぼう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-23",
    "unitNumber": 31,
    "subNumber": 23,
    "title": "ステップ23の仕上げ",
    "description": "出たくじで、if・elif・else でひとことを分けよう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-24",
    "unitNumber": 31,
    "subNumber": 24,
    "title": "ステップ24の仕上げ",
    "description": "sum・max・min・len で、リストの数を計算しよう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-25",
    "unitNumber": 31,
    "subNumber": 25,
    "title": "ステップ25の仕上げ",
    "description": "sorted・append・pop・index で、リストを変えよう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-26",
    "unitNumber": 31,
    "subNumber": 26,
    "title": "ステップ26の仕上げ",
    "description": "random.randint で、ランダムな数を作ろう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-27",
    "unitNumber": 31,
    "subNumber": 27,
    "title": "ステップ27の仕上げ",
    "description": "input の答えを int( ) で数にして、くらべよう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-28",
    "unitNumber": 31,
    "subNumber": 28,
    "title": "ステップ28の仕上げ",
    "description": "2つのリストを同じ番号で使って、なぞなぞアプリ",
    "difficulty": "ふつう"
  },
  {
    "id": "31-29",
    "unitNumber": 31,
    "subNumber": 29,
    "title": "ステップ29の仕上げ",
    "description": "len(mondai) - 1 で、問題をふやしても直さないクイズ",
    "difficulty": "ふつう"
  },
  {
    "id": "31-30",
    "unitNumber": 31,
    "subNumber": 30,
    "title": "ステップ30の仕上げ",
    "description": "for と range で、同じことをくり返す",
    "difficulty": "ふつう"
  },
  {
    "id": "31-31",
    "unitNumber": 31,
    "subNumber": 31,
    "title": "ステップ31の仕上げ",
    "description": "i を計算に使って、5の段",
    "difficulty": "ふつう"
  },
  {
    "id": "31-32",
    "unitNumber": 31,
    "subNumber": 32,
    "title": "ステップ32の仕上げ",
    "description": "i + 1 で、1 から数える",
    "difficulty": "ふつう"
  },
  {
    "id": "31-33",
    "unitNumber": 31,
    "subNumber": 33,
    "title": "ステップ33の仕上げ",
    "description": "for でリストの中身を1つずつ",
    "difficulty": "ふつう"
  },
  {
    "id": "31-34",
    "unitNumber": 31,
    "subNumber": 34,
    "title": "ステップ34の仕上げ",
    "description": "for の中に for で、九九",
    "difficulty": "ふつう"
  },
  {
    "id": "31-35",
    "unitNumber": 31,
    "subNumber": 35,
    "title": "ステップ35の仕上げ",
    "description": "for の中に if で、偶数だけ",
    "difficulty": "ふつう"
  },
  {
    "id": "31-36",
    "unitNumber": 31,
    "subNumber": 36,
    "title": "ステップ36の仕上げ",
    "description": "break と continue で、くり返しを とちゅうで おしまいに",
    "difficulty": "ふつう"
  },
  {
    "id": "31-37",
    "unitNumber": 31,
    "subNumber": 37,
    "title": "ステップ37の仕上げ",
    "description": "while で、条件が合うあいだ くり返す",
    "difficulty": "ふつう"
  },
  {
    "id": "31-38",
    "unitNumber": 31,
    "subNumber": 38,
    "title": "ステップ38の仕上げ",
    "description": "and と while で、じゃんけんを作る",
    "difficulty": "ふつう"
  },
  {
    "id": "31-39",
    "unitNumber": 31,
    "subNumber": 39,
    "title": "ステップ39の仕上げ",
    "description": "for と 数える箱で、3回勝負の点数を出す",
    "difficulty": "ふつう"
  },
  {
    "id": "31-40",
    "unitNumber": 31,
    "subNumber": 40,
    "title": "ステップ40の仕上げ",
    "description": "def で関数を作って、呼び出そう",
    "difficulty": "ふつう"
  },
  {
    "id": "31-41",
    "unitNumber": 31,
    "subNumber": 41,
    "title": "ステップ41の仕上げ",
    "description": "関数に、文字や数をわたそう（引数）",
    "difficulty": "ふつう"
  },
  {
    "id": "31-42",
    "unitNumber": 31,
    "subNumber": 42,
    "title": "ステップ42の仕上げ",
    "description": "引数と return（戻り値）",
    "difficulty": "ふつう"
  },
  {
    "id": "31-43",
    "unitNumber": 31,
    "subNumber": 43,
    "title": "ステップ43の仕上げ",
    "description": "引数を2つにした関数",
    "difficulty": "ふつう"
  },
  {
    "id": "31-45",
    "unitNumber": 31,
    "subNumber": 45,
    "title": "ステップ45の仕上げ",
    "description": "じゃんけんの判定を judge( ) 関数に",
    "difficulty": "ふつう"
  },
  {
    "id": "31-49",
    "unitNumber": 31,
    "subNumber": 49,
    "title": "ステップ49の仕上げ",
    "description": "tkinter で、窓・ラベル・ボタンのアプリ",
    "difficulty": "ふつう"
  },
  {
    "id": "31-50",
    "unitNumber": 31,
    "subNumber": 50,
    "title": "ステップ50の仕上げ",
    "description": "ボタンでくじを引く、おみくじアプリ",
    "difficulty": "ふつう"
  },
  {
    "id": "31-51",
    "unitNumber": 31,
    "subNumber": 51,
    "title": "ステップ51の仕上げ",
    "description": "ファイルをえらんで、画像を窓に出すアプリ",
    "difficulty": "ふつう"
  },
  {
    "id": "31-53",
    "unitNumber": 31,
    "subNumber": 53,
    "title": "ステップ53の仕上げ",
    "description": "convert と resize で、白黒とモザイク",
    "difficulty": "ふつう"
  },
  {
    "id": "31-54",
    "unitNumber": 31,
    "subNumber": 54,
    "title": "ステップ54の仕上げ",
    "description": "ボタンで切りかえる、画像加工アプリ",
    "difficulty": "ふつう"
  }
];

export const finishStepMissions: Record<string, Mission[]> = {
  "31-2": [
    {
      "id": 1,
      "type": "quiz",
      "title": "どっちが先？",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(9 - 4 * 2)",
      "choices": [
        "10",
        "1",
        "9 - 4 * 2"
      ],
      "correctAnswer": 1,
      "expectedOutput": "1",
      "hint": "かけ算と、ひき算。どちらが先に計算されるかな？",
      "explanation": "かけ算が先。4 * 2 = 8 を先に計算して、9 - 8 = 1 だよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "わり算の答え",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(8 / 4)",
      "choices": [
        "2.0",
        "2",
        "8 / 4"
      ],
      "correctAnswer": 0,
      "expectedOutput": "2.0",
      "hint": "パイソンのわり算の答えには、何がつくかな？",
      "explanation": "わり算の答えには .0 がつく。8 / 4 は 2.0 だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「SyntaxError: invalid character '×'」と出た。どう直す？",
      "codeToRead": "print(3 × 5)",
      "choices": [
        "3 と 5 を \" \" でかこむ",
        "かっこをもう1つ足す",
        "× を * にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "× を * にする",
      "hint": "× は、パイソンでつかえるかな？",
      "explanation": "パイソンのかけ算は * （アスタリスク）。× はつかえないので SyntaxError になるよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "おつりを出そう",
      "description": "100円で 30円の あめを買った。おつりを計算して表示しよう！",
      "expectedOutput": "70",
      "correctCode": "print(100 - 30)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "100",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b3",
          "text": "-",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "30",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "-"
          ],
          "message": "おつりは、ひき算（-）で出すよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "かっこで先に",
      "description": "4 + 6 を先に計算してから、3 をかけよう！",
      "expectedOutput": "30",
      "correctCode": "print((4 + 6) * 3)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "4",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b3",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "6",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "*",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b7",
          "text": "3",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b8",
          "text": "×",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "rules": [
        {
          "forbids": [
            "×"
          ],
          "message": "かけ算は × ではなく、* で書くよ！"
        },
        {
          "requires": [
            "(4 + 6)"
          ],
          "message": "先にしたい 4 + 6 を、かっこでかこもう！"
        }
      ]
    }
  ],
  "31-3": [
    {
      "id": 1,
      "type": "quiz",
      "title": "あまりは？",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(17 % 5)",
      "choices": [
        "3",
        "2",
        "3.4"
      ],
      "correctAnswer": 1,
      "expectedOutput": "2",
      "hint": "% は、わり算の何を出すかな？",
      "explanation": "17 ÷ 5 = 3 あまり 2。% は、あまりの 2 を出すよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "// の答え",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(9 // 2)",
      "choices": [
        "4",
        "4.5",
        "1"
      ],
      "correctAnswer": 0,
      "expectedOutput": "4",
      "hint": "スラッシュ2つは、小数のところをどうするかな？",
      "explanation": "9 / 2 は 4.5。// は小数のところを切りすてて 4 になるよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「ZeroDivisionError: division by zero」と出た。どう直す？",
      "codeToRead": "print(10 / 0)",
      "choices": [
        "/ を // にする",
        "かっこをもう1つ足す",
        "0 ではない数でわる"
      ],
      "correctAnswer": 2,
      "expectedOutput": "0 ではない数でわる",
      "hint": "0 で、わり算はできるかな？",
      "explanation": "算数と同じで、0 ではわれない。// にしても ZeroDivisionError になるよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "あまりを出そう",
      "description": "23 を 4 でわった、あまりを表示しよう！",
      "expectedOutput": "3",
      "correctCode": "print(23 % 4)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "23",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b3",
          "text": "%",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "4",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "//",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "%"
          ],
          "message": "あまりは % で出すよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "何こ買える？",
      "description": "1こ 30円のガム。200円で何こ買えるかな？ 整数の答えを表示しよう！",
      "expectedOutput": "6",
      "correctCode": "print(200 // 30)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "200",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b3",
          "text": "//",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "30",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "/",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "//"
          ],
          "message": "整数の答えは // で出すよ！"
        }
      ]
    }
  ],
  "31-4": [
    {
      "id": 1,
      "type": "quiz",
      "title": "箱の中身は？",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "hako = 7\nprint(hako)",
      "choices": [
        "hako",
        "7",
        "エラーになる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "7",
      "hint": "print の中の hako には、\" \" がついていないね。",
      "explanation": "hako は箱の名前。print(hako) で、中身の 7 が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "\" \" をつけると？",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tate = 5\nprint(\"tate\")",
      "choices": [
        "tate",
        "5",
        "エラーになる"
      ],
      "correctAnswer": 0,
      "expectedOutput": "tate",
      "hint": "print の中の tate は、\" \" でかこんであるね。",
      "explanation": "\" \" でかこむと、ただの文字 tate が出る。箱の中身を出すなら print(tate) だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「NameError: name 'haba' is not defined」と出た。どう直す？",
      "codeToRead": "print(haba)",
      "choices": [
        "haba を \" \" でかこむ",
        "print を Print にする",
        "print の前に haba = 4 のように、箱を作る"
      ],
      "correctAnswer": 2,
      "expectedOutput": "print の前に haba = 4 のように、箱を作る",
      "hint": "NameError は「その名前が、まだ作られていないよ」という意味。",
      "explanation": "haba という箱をまだ作っていないので NameError。先に haba = 4 のように作ろう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "箱を作って表示",
      "description": "変数 kazu に 12 を入れて、kazu の中身を表示しよう！",
      "expectedOutput": "12",
      "correctCode": "kazu = 12\nprint(kazu)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "kazu",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b2",
          "text": "12",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "nl3",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b4",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b5",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "\"kazu\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "rules": [
        {
          "forbids": [
            "\"kazu\""
          ],
          "message": "\" \" でかこむと、箱の中身ではなく文字のまま出るよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "たて × よこ",
      "description": "tate と yoko の箱を使って、長方形の面積を表示しよう！",
      "expectedOutput": "48",
      "correctCode": "print(tate * yoko)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "tate",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "*",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "yoko",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "×",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b7",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "tate = 6\nyoko = 8",
      "rules": [
        {
          "forbids": [
            "×"
          ],
          "message": "かけ算は × ではなく、* で書くよ！"
        },
        {
          "requires": [
            "tate",
            "yoko"
          ],
          "message": "数ではなく、箱の名前で計算しよう！"
        }
      ]
    }
  ],
  "31-5": [
    {
      "id": 1,
      "type": "quiz",
      "title": "台形の面積",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "ue = 3\nshita = 5\ntakasa = 4\nprint((ue + shita) * takasa / 2)",
      "choices": [
        "16",
        "16.0",
        "32.0"
      ],
      "correctAnswer": 1,
      "expectedOutput": "16.0",
      "hint": "わり算 / が入っていると、答えに何がつくかな？",
      "explanation": "(3 + 5) × 4 ÷ 2 = 16。わり算なので 16.0 と出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "箱に入れた答え",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tate = 3\nyoko = 4\nmenseki = tate * yoko\nprint(menseki)",
      "choices": [
        "12",
        "menseki",
        "tate * yoko"
      ],
      "correctAnswer": 0,
      "expectedOutput": "12",
      "hint": "menseki の箱には、何が入っているかな？",
      "explanation": "menseki には tate * yoko の答え 12 が入る。print(menseki) で 12 が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「NameError: name 'menseki' is not defined」と出た。どう直す？",
      "codeToRead": "print(menseki)\nmenseki = 6 * 4",
      "choices": [
        "menseki を \" \" でかこむ",
        "* を × にする",
        "menseki = 6 * 4 の行を、print より上に書く"
      ],
      "correctAnswer": 2,
      "expectedOutput": "menseki = 6 * 4 の行を、print より上に書く",
      "hint": "パイソンは、上の行から順番に動くよ。",
      "explanation": "1行目では menseki をまだ作っていないので NameError。箱を作る行を、先に書こう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "台形の面積",
      "description": "ue・shita・takasa の箱を使って、台形の面積を表示しよう！",
      "expectedOutput": "21.0",
      "correctCode": "print((ue + shita) * takasa / 2)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "ue",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "shita",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "*",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b7",
          "text": "takasa",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b8",
          "text": "/",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b9",
          "text": "2",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b10",
          "text": "×",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b11",
          "text": "÷",
          "type": "variable",
          "color": "bg-sky-200"
        }
      ],
      "prefixCode": "ue = 3\nshita = 4\ntakasa = 6",
      "rules": [
        {
          "forbids": [
            "×",
            "÷"
          ],
          "message": "かけ算は *、わり算は / で書くよ！"
        },
        {
          "requires": [
            "(ue + shita)"
          ],
          "message": "上の辺と下の辺を、かっこで先にたそう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "答えを箱に入れる",
      "description": "三角形の面積を menseki に入れて、menseki を表示しよう！",
      "expectedOutput": "12.0",
      "correctCode": "menseki = teihen * takasa / 2\nprint(menseki)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "menseki",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b2",
          "text": "teihen",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "*",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "takasa",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": "/",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "2",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "nl7",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b8",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b9",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b10",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "\"menseki\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "teihen = 6\ntakasa = 4",
      "rules": [
        {
          "forbids": [
            "\"menseki\""
          ],
          "message": "\" \" でかこむと、箱の中身ではなく文字のまま出るよ！"
        }
      ]
    }
  ],
  "31-6": [
    {
      "id": 1,
      "type": "quiz",
      "title": "つなぐと？",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(\"たこ\" + \"やき\")",
      "choices": [
        "たこ やき",
        "たこやき",
        "エラーになる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "たこやき",
      "hint": "＋ は、文字と文字をどうするかな？",
      "explanation": "＋ で文字と文字をつなぐと、あいだにスペースは入らない。たこやき と出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "くりかえすと？",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(\"ニャー\" * 2)",
      "choices": [
        "ニャーニャー",
        "ニャー2",
        "エラーになる"
      ],
      "correctAnswer": 0,
      "expectedOutput": "ニャーニャー",
      "hint": "＊ 2 は、何回くりかえすかな？",
      "explanation": "文字 * 2 で、2回くりかえす。ニャーニャー と出るよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「TypeError: can only concatenate str (not \"int\") to str」と出た。どう直す？",
      "codeToRead": "print(\"レベル\" + 5)",
      "choices": [
        "+ を * にする",
        "レベル の \" \" をとる",
        "5 を \"5\" のように \" \" でかこむ"
      ],
      "correctAnswer": 2,
      "expectedOutput": "5 を \"5\" のように \" \" でかこむ",
      "hint": "文字と数は、＋ でつなげるかな？",
      "explanation": "文字と数は ＋ でつなげないので TypeError。数も \" \" でかこんで \"5\" にすれば、レベル5 と出るよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "名前とつなぐ",
      "description": "namae の箱を使って「ゆうきさん、こんにちは」と表示しよう！",
      "expectedOutput": "ゆうきさん、こんにちは",
      "correctCode": "print(namae + \"さん、こんにちは\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "namae",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "\"さん、こんにちは\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "\"namae\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "namae = \"ゆうき\"",
      "rules": [
        {
          "forbids": [
            "\"namae\""
          ],
          "message": "\" \" でかこむと、箱の中身ではなく文字のまま出るよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "線をひく",
      "description": "「=」を 15回 くりかえして、線を表示しよう！",
      "expectedOutput": "===============",
      "correctCode": "print(\"=\" * 15)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"=\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": "*",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "15",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "*"
          ],
          "message": "くりかえすときは ＊ を使うよ！"
        }
      ]
    }
  ],
  "31-7": [
    {
      "id": 1,
      "type": "quiz",
      "title": "入れた答えは？",
      "description": "このコードを実行して「はると」と入れると、何が出る？",
      "codeToRead": "namae = input(\"なまえは？\")\nprint(namae + \"さん\")",
      "choices": [
        "namaeさん",
        "はるとさん",
        "なまえは？さん"
      ],
      "correctAnswer": 1,
      "expectedOutput": "はるとさん",
      "hint": "namae の箱には、何が入るかな？",
      "explanation": "「はると」と入れると、namae の箱に はると が入る。namae + \"さん\" で はるとさん と出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "\" \" をつけると？",
      "description": "このコードを実行して「あお」と入れると、何が出る？",
      "codeToRead": "iro = input(\"すきないろは？\")\nprint(\"iro\")",
      "choices": [
        "iro",
        "あお",
        "エラーになる"
      ],
      "correctAnswer": 0,
      "expectedOutput": "iro",
      "hint": "print の中の iro は、\" \" でかこんであるね。",
      "explanation": "\" \" でかこむと、ただの文字 iro が出る。入れた答えを出すなら print(iro) だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "「いちか」と入れたら「NameError: name 'namae' is not defined」と出た。どう直す？",
      "codeToRead": "input(\"なまえは？\")\nprint(namae + \"さん\")",
      "choices": [
        "namae を \"namae\" にする",
        "input を print にする",
        "1行目を namae = input(\"なまえは？\") にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "1行目を namae = input(\"なまえは？\") にする",
      "hint": "入れた答えを、箱に入れているかな？",
      "explanation": "input の答えを箱に入れていないので、namae がなくて NameError。namae = input(…) で箱に入れよう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "答えを使って出す",
      "description": "namae には、input で入れた「はると」が入っているよ。「はるとさん、ようこそ」と表示しよう！",
      "expectedOutput": "はるとさん、ようこそ",
      "correctCode": "print(namae + \"さん、ようこそ\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "namae",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "\"さん、ようこそ\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "\"namae\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "namae = \"はると\"",
      "rules": [
        {
          "forbids": [
            "\"namae\""
          ],
          "message": "\" \" でかこむと、箱の中身ではなく文字のまま出るよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "2つの答えをつなぐ",
      "description": "namae と doubutsu には、input で入れた答えが入っているよ。「ゆうとはイヌがすき」と表示しよう！",
      "expectedOutput": "ゆうとはイヌがすき",
      "correctCode": "print(namae + \"は\" + doubutsu + \"がすき\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "namae",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "\"は\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b5",
          "text": "doubutsu",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b6",
          "text": "\"がすき\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b7",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b8",
          "text": "\"doubutsu\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "namae = \"ゆうと\"\ndoubutsu = \"イヌ\"",
      "rules": [
        {
          "forbids": [
            "\"doubutsu\""
          ],
          "message": "\" \" でかこむと、箱の中身ではなく文字のまま出るよ！"
        }
      ]
    }
  ],
  "31-8": [
    {
      "id": 1,
      "type": "quiz",
      "title": "入れた数で計算",
      "description": "このコードを実行して「3」と入れると、何が出る？",
      "codeToRead": "kazu = float(input(\"数は？\"))\nprint(kazu * 2)",
      "choices": [
        "6",
        "6.0",
        "33"
      ],
      "correctAnswer": 1,
      "expectedOutput": "6.0",
      "hint": "float で数になった 3 を、2ばいすると…？",
      "explanation": "float で 3 が数の 3.0 になる。3.0 * 2 で 6.0。float の数には .0 がつくよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "float がないと？",
      "description": "このコードを実行して「2」と「3」を入れると、何が出る？",
      "codeToRead": "a = input(\"数は？\")\nb = input(\"数は？\")\nprint(a + b)",
      "choices": [
        "23",
        "5",
        "5.0"
      ],
      "correctAnswer": 0,
      "expectedOutput": "23",
      "hint": "input の答えは、数に見えても文字だったね。",
      "explanation": "文字の 2 と 3 を + でつなぐので 23。足し算にするなら、float でかこんで数にしよう。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "「4」と入れたら「TypeError」と出た。どう直す？",
      "codeToRead": "nagasa = input(\"長さは？\")\nprint(nagasa * 3 / 2)",
      "choices": [
        "nagasa を \"nagasa\" にする",
        "3 を \"3\" にする",
        "1行目を nagasa = float(input(\"長さは？\")) にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "1行目を nagasa = float(input(\"長さは？\")) にする",
      "hint": "input の答えは、まだ文字のままだよ。",
      "explanation": "文字のままでは計算できないので TypeError。float(input(…)) で数にしてから計算しよう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "カンマでならべて出す",
      "description": "menseki には 45.0 が入っているよ。「面積は 45.0 です」と表示しよう！",
      "expectedOutput": "面積は 45.0 です",
      "correctCode": "print(\"面積は\", menseki, \"です\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"面積は\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b4",
          "text": "menseki",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": "\"です\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "\"menseki\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "menseki = 45.0",
      "rules": [
        {
          "forbids": [
            "\"menseki\""
          ],
          "message": "\" \" でかこむと、箱の中身ではなく文字のまま出るよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "長方形の面積",
      "description": "tate と yoko には、float で数にした 4.0 と 6.0 が入っているよ。「面積は 24.0」と表示しよう！",
      "expectedOutput": "面積は 24.0",
      "correctCode": "print(\"面積は\", tate * yoko)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"面積は\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b4",
          "text": "tate",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": "*",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "yoko",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b7",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b8",
          "text": "tate + yoko",
          "type": "variable",
          "color": "bg-sky-200"
        }
      ],
      "prefixCode": "tate = 4.0\nyoko = 6.0",
      "rules": [
        {
          "forbids": [
            "tate + yoko"
          ],
          "message": "長方形の面積は、たて × よこ（*）だよ！"
        }
      ]
    }
  ],
  "31-9": [
    {
      "id": 1,
      "type": "quiz",
      "title": "型を調べる",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(type(10))",
      "choices": [
        "<class 'str'>",
        "<class 'int'>",
        "<class 'float'>"
      ],
      "correctAnswer": 1,
      "expectedOutput": "<class 'int'>",
      "hint": "10 は、点のない数だね。",
      "explanation": "10 は整数なので int。4.5 のように点があると float、\" \" でかこむと str だよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "input の答えの型",
      "description": "このコードを実行して「7」と入れると、何が出る？",
      "codeToRead": "kotae = input(\"数は？\")\nprint(type(kotae))",
      "choices": [
        "<class 'str'>",
        "<class 'int'>",
        "7"
      ],
      "correctAnswer": 0,
      "expectedOutput": "<class 'str'>",
      "hint": "input の答えは、数に見えても…？",
      "explanation": "input の答えはいつも文字（str）。数にするなら int( ) か float( ) でかこもう。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "「TypeError」と出た。どう直す？",
      "codeToRead": "nensei = 3\nprint(\"ぼくは\" + nensei + \"年生\")",
      "choices": [
        "nensei を \"nensei\" にする",
        "3 を 3.0 にする",
        "2行目の nensei を str(nensei) にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "2行目の nensei を str(nensei) にする",
      "hint": "文字と数は、+ でつなげないね。",
      "explanation": "数の 3 を str( ) で文字にすると、+ でつなげる。\" \" でかこむと、ただの文字 nensei になってしまうよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "くりかえして出す",
      "description": "「ワンワンワン」と表示しよう！",
      "expectedOutput": "ワンワンワン",
      "correctCode": "print(\"ワン\" * 3)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"ワン\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": "*",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "3",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "rules": [
        {
          "forbids": [
            "+"
          ],
          "message": "文字 × 数（*）で、くりかえしてみよう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "数を文字にしてつなぐ",
      "description": "toshi には 10 が入っているよ。「10さいです」と表示しよう！",
      "expectedOutput": "10さいです",
      "correctCode": "print(str(toshi) + \"さいです\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "str",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b3",
          "text": "toshi",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b4",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "\"さいです\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b7",
          "text": "\"toshi\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "toshi = 10",
      "rules": [
        {
          "forbids": [
            "\"toshi\""
          ],
          "message": "\" \" でかこむと、箱の中身ではなく文字のまま出るよ！"
        },
        {
          "requires": [
            "str("
          ],
          "message": "数と文字を + でつなぐときは、str( ) で文字にしよう！"
        }
      ]
    }
  ],
  "31-10": [
    {
      "id": 1,
      "type": "quiz",
      "title": "+= の意味",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "point = 5\npoint += 3\nprint(point)",
      "choices": [
        "3",
        "8",
        "53"
      ],
      "correctAnswer": 1,
      "expectedOutput": "8",
      "hint": "point の中身の 5 に、3 をたすと…？",
      "explanation": "point += 3 は point = point + 3 と同じ。5 + 3 で 8 だよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "じゅんばんに計算",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "okane = 100\nokane -= 40\nokane *= 2\nprint(okane)",
      "choices": [
        "120",
        "60",
        "160"
      ],
      "correctAnswer": 0,
      "expectedOutput": "120",
      "hint": "上から じゅんばんに。100 から 40 をひいて、そのあと 2ばい。",
      "explanation": "100 − 40 = 60、60 × 2 = 120。上の行から じゅんばんに計算するよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "「NameError: name 'point' is not defined」と出た。どう直す？",
      "codeToRead": "point += 10\nprint(point)",
      "choices": [
        "point += 10 を point = 10 + にする",
        "print(point) を print(\"point\") にする",
        "1行目の前に point = 0 を書く"
      ],
      "correctAnswer": 2,
      "expectedOutput": "1行目の前に point = 0 を書く",
      "hint": "たす前に、point の箱はあるかな？",
      "explanation": "+= は「今の中身」にたすので、先に point = 0 のように箱を作っておこう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "+= で うしろにつなぐ",
      "description": "namae には「はると」が入っているよ。+= で「くん」をつけて、「はるとくん」と表示しよう！",
      "expectedOutput": "はるとくん",
      "correctCode": "namae += \"くん\"\nprint(namae)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "namae",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "+=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b2",
          "text": "\"くん\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "nl3",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b4",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b5",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "-=",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "namae = \"はると\"",
      "rules": [
        {
          "forbids": [
            "-="
          ],
          "message": "文字をうしろにつなぐのは += だよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "/= で分ける",
      "description": "ame には 12 が入っているよ。/= で 3人に分けて、「4.0」と表示しよう！",
      "expectedOutput": "4.0",
      "correctCode": "ame /= 3\nprint(ame)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "ame",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "/=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b2",
          "text": "3",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "nl3",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b4",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b5",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "*=",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "ame = 12",
      "rules": [
        {
          "forbids": [
            "*="
          ],
          "message": "分けるのは わり算の /= だよ！"
        }
      ]
    }
  ],
  "31-11": [
    {
      "id": 1,
      "type": "quiz",
      "title": "ごうけいの計算",
      "description": "このコードを実行して「50」と「4」を入れると、何が出る？",
      "codeToRead": "nedan = int(input(\"1こいくら？\"))\nkosu = int(input(\"いくつ買う？\"))\nprint(nedan * kosu)",
      "choices": [
        "504",
        "200",
        "54"
      ],
      "correctAnswer": 1,
      "expectedOutput": "200",
      "hint": "int で数にしてから、かけ算するよ。",
      "explanation": "50 と 4 は int で数になるので、50 × 4 で 200。int がないと文字のままになるよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "おつり",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "goukei = 360\nprint(\"おつりは\", 1000 - goukei, \"円\")",
      "choices": [
        "おつりは 640 円",
        "おつりは 1360 円",
        "おつりは1000-goukei円"
      ],
      "correctAnswer": 0,
      "expectedOutput": "おつりは 640 円",
      "hint": "1000 から goukei の 360 をひくと…？",
      "explanation": "1000 − 360 で 640。カンマでならべると、間に空白が入って「おつりは 640 円」。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "「3」と入れたら「TypeError」と出た。どう直す？",
      "codeToRead": "kosu = input(\"いくつ？\")\nprint(kosu + 1)",
      "choices": [
        "kosu + 1 を kosu + \"1\" にする",
        "print を input にする",
        "1行目を kosu = int(input(\"いくつ？\")) にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "1行目を kosu = int(input(\"いくつ？\")) にする",
      "hint": "input の答えは、まだ文字のままだよ。",
      "explanation": "文字と数は + で計算できないので TypeError。int(input(…)) で数にしよう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "長方形の面積アプリ",
      "description": "tate と yoko には、使う人が入れた 4 と 5 が入っているよ。「面積は 20」と表示しよう！",
      "expectedOutput": "面積は 20",
      "correctCode": "print(\"面積は\", tate * yoko)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"面積は\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b4",
          "text": "tate",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": "*",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "yoko",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b7",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b8",
          "text": "tate + yoko",
          "type": "variable",
          "color": "bg-sky-200"
        }
      ],
      "prefixCode": "tate = 4\nyoko = 5",
      "rules": [
        {
          "forbids": [
            "tate + yoko"
          ],
          "message": "長方形の面積は、たて × よこ（*）だよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "おやつを分けるアプリ",
      "description": "12このおやつを、3人で同じ数ずつ分けるよ。「1人 4 こ」と表示しよう！",
      "expectedOutput": "1人 4 こ",
      "correctCode": "print(\"1人\", oyatsu // ninzu, \"こ\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"1人\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b4",
          "text": "oyatsu",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": "//",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "ninzu",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b7",
          "text": "\"こ\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b8",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "oyatsu * ninzu",
          "type": "variable",
          "color": "bg-sky-200"
        }
      ],
      "prefixCode": "oyatsu = 12\nninzu = 3",
      "rules": [
        {
          "forbids": [
            "oyatsu * ninzu"
          ],
          "message": "分けるときは、わり算（//）だよ！"
        }
      ]
    }
  ],
  "31-12": [
    {
      "id": 1,
      "type": "quiz",
      "title": "かざりの線",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(\"=\" * 5)",
      "choices": [
        "=5",
        "=====",
        "= * 5"
      ],
      "correctAnswer": 1,
      "expectedOutput": "=====",
      "hint": "文字に かける数をすると…？",
      "explanation": "文字 × 数 はくりかえし。「=」が5こならぶよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "ポイント",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "goukei = 730\nprint(goukei // 100)",
      "choices": [
        "7",
        "7.3",
        "30"
      ],
      "correctAnswer": 0,
      "expectedOutput": "7",
      "hint": "スラッシュ2つは、わり算の整数の答えだったね。",
      "explanation": "730 // 100 は 7（のこりの 30 は切りすて）。730円なら 7ポイント。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "買い足し",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "goukei = 300\ngoukei += 150\ngoukei += 50\nprint(goukei)",
      "choices": [
        "450",
        "150",
        "500"
      ],
      "correctAnswer": 2,
      "expectedOutput": "500",
      "hint": "上から じゅんばんに たしていこう。",
      "explanation": "300 + 150 = 450、450 + 50 = 500。+= は今の中身にたすよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "わりびき",
      "description": "goukei には 400 が入っているよ。50円のわりびきで、goukei から 50 をひいて「350」と表示しよう！",
      "expectedOutput": "350",
      "correctCode": "goukei -= 50\nprint(goukei)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "goukei",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "-=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b2",
          "text": "50",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "nl3",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b4",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b5",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "+=",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "goukei = 400",
      "rules": [
        {
          "forbids": [
            "+="
          ],
          "message": "ひくのは -= だよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "ポイントを出す",
      "description": "goukei には 860 が入っているよ。100円ごとに1ポイントで、「ポイントは 8」と表示しよう！",
      "expectedOutput": "ポイントは 8",
      "correctCode": "print(\"ポイントは\", goukei // 100)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"ポイントは\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b4",
          "text": "goukei",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": "//",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "100",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b7",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b8",
          "text": "goukei % 100",
          "type": "variable",
          "color": "bg-sky-200"
        }
      ],
      "prefixCode": "goukei = 860",
      "rules": [
        {
          "forbids": [
            "%"
          ],
          "message": "ポイントは スラッシュ2つ（//）で計算しよう！"
        }
      ]
    }
  ],
  "31-13": [
    {
      "id": 1,
      "type": "quiz",
      "title": "文字数を数える",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(len(\"ありがとう\"))",
      "choices": [
        "4",
        "5",
        "6"
      ],
      "correctAnswer": 1,
      "expectedOutput": "5",
      "hint": "1文字ずつ数えてみよう。",
      "explanation": "あ・り・が・と・う で 5文字だよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "小さい字と記号",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "print(len(\"きっぷ！\"))",
      "choices": [
        "4",
        "3",
        "2"
      ],
      "correctAnswer": 0,
      "expectedOutput": "4",
      "hint": "小さい「っ」や「！」も数えるよ。",
      "explanation": "き・っ・ぷ・！ で 4文字。小さい字も記号も1文字だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "のばす棒",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tweet = \"ケーキたべた\"\nprint(\"文字数は\", len(tweet))",
      "choices": [
        "文字数は 5",
        "文字数は ケーキたべた",
        "文字数は 6"
      ],
      "correctAnswer": 2,
      "expectedOutput": "文字数は 6",
      "hint": "のばす棒「ー」も1文字だよ。",
      "explanation": "ケ・ー・キ・た・べ・た で 6文字。カンマでならべると「文字数は 6」。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "文字数を表示",
      "description": "len( ) を使って、hello の文字数を表示しよう！",
      "expectedOutput": "4",
      "correctCode": "print(len(hello))",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "len",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b3",
          "text": "hello",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b4",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": "\"hello\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "hello = \"おはよう\"",
      "rules": [
        {
          "forbids": [
            "\"hello\""
          ],
          "message": "\" \" でかこむと、箱の中身ではなく hello という文字の数になるよ！"
        },
        {
          "requires": [
            "len("
          ],
          "message": "文字の数は len( ) で数えるよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "つぶやきの文字数",
      "description": "tweet には「サッカーしてる」が入っているよ。「文字数は 7」と表示しよう！",
      "expectedOutput": "文字数は 7",
      "correctCode": "print(\"文字数は\", len(tweet))",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"文字数は\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b4",
          "text": "len",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b5",
          "text": "tweet",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "\"tweet\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "tweet = \"サッカーしてる\"",
      "rules": [
        {
          "forbids": [
            "\"tweet\""
          ],
          "message": "\" \" でかこむと、tweet という文字の数になるよ！"
        }
      ]
    }
  ],
  "31-14": [
    {
      "id": 1,
      "type": "quiz",
      "title": "番号で取り出す",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "hello = \"こんにちは\"\nprint(hello[1])",
      "choices": [
        "こ",
        "ん",
        "に"
      ],
      "correctAnswer": 1,
      "expectedOutput": "ん",
      "hint": "番号は 0 から数えるよ。",
      "explanation": "「こ」が 0番、「ん」が 1番。だから「ん」が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "はじめから取り出す",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "word = \"プログラミング\"\nprint(word[:3])",
      "choices": [
        "プロ",
        "プログ",
        "ミング"
      ],
      "correctAnswer": 1,
      "expectedOutput": "プログ",
      "hint": "[:3] は、はじめの3文字だよ。",
      "explanation": "プ・ロ・グ の3文字が出るよ。[-3:] なら、うしろの3文字「ミング」だね。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーのわけ",
      "description": "実行したら「IndexError: string index out of range」と出た。なぜ？",
      "codeToRead": "hello = \"ねこ\"\nprint(hello[2])",
      "choices": [
        "「ねこ」は2文字なので、番号は1まで。2番はない",
        "かくかっこを使ったから",
        "print の書き方がまちがっているから"
      ],
      "correctAnswer": 0,
      "expectedOutput": "「ねこ」は2文字なので、番号は1まで。2番はない",
      "hint": "len で数えると何文字？ 番号は 0 から数えるよ。",
      "explanation": "「ね」が 0番、「こ」が 1番。2番はないので、番号がはみ出してエラーになるよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "うしろから取り出す",
      "description": "マイナスの番号を使って、word のうしろの3文字を表示しよう！",
      "expectedOutput": "ゲーム",
      "correctCode": "print(word[-3:])",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "word",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "[",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": "-3",
          "type": "number",
          "color": "bg-blue-200"
        },
        {
          "id": "b5",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "]",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b8",
          "text": "3",
          "type": "number",
          "color": "bg-blue-200"
        }
      ],
      "prefixCode": "word = \"たのしいゲーム\"",
      "rules": [
        {
          "requires": [
            "-3"
          ],
          "message": "うしろから数えるときは、マイナスをつけるよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "つぶやきを短く",
      "description": "tweet のはじめの4文字に \"...\" をつけて、「きょうは...」と表示しよう！",
      "expectedOutput": "きょうは...",
      "correctCode": "print(tweet[:4] + \"...\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "tweet",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "[",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": "4",
          "type": "number",
          "color": "bg-blue-200"
        },
        {
          "id": "b6",
          "text": "]",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b8",
          "text": "\"...\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b9",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b10",
          "text": "-4",
          "type": "number",
          "color": "bg-blue-200"
        }
      ],
      "prefixCode": "tweet = \"きょうはプールにいった\"",
      "rules": [
        {
          "requires": [
            ":4"
          ],
          "message": "はじめの4文字は [:4] だよ！"
        },
        {
          "requires": [
            "+"
          ],
          "message": "\"...\" は + でつなごう！"
        }
      ]
    }
  ],
  "31-15": [
    {
      "id": 1,
      "type": "quiz",
      "title": "if が合うとき",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "if 7 > 4:\n    print(\"あたり\")",
      "choices": [
        "あたり",
        "何も出ない",
        "エラーになる"
      ],
      "correctAnswer": 0,
      "expectedOutput": "あたり",
      "hint": "7 は 4 より大きいかな？",
      "explanation": "7 は 4 より大きいので、条件が合う。字下げした行が動いて「あたり」が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "if の中と外",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "if 2 > 3:\n    print(\"A\")\nprint(\"B\")",
      "choices": [
        "A と B",
        "B だけ",
        "何も出ない"
      ],
      "correctAnswer": 1,
      "expectedOutput": "B だけ",
      "hint": "条件が合わないと、字下げした行はとばされるよ。字下げしていない行は？",
      "explanation": "2 は 3 より大きくないので、if の中の print(\"A\") はとばされる。字下げしていない print(\"B\") は if の外なので、いつでも動くよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「IndentationError」と出た。どう直す？",
      "codeToRead": "if 5 > 3:\nprint(\"5のほうが大きい\")",
      "choices": [
        "print の行のはじめに、半角スペース4つ（字下げ）を入れる",
        "行のおわりに : をつける",
        "if を IF にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "print の行のはじめに、半角スペース4つ（字下げ）を入れる",
      "hint": "インデントは、字下げのことだよ。",
      "explanation": "if のすぐ下には、字下げした行が1行は必要。print の行のはじめに半角スペース4つを入れよう（Tab キーでも入るよ）。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "もしも 10 より大きかったら",
      "description": "point が 10 より大きいときだけ、「ごうかく」と表示しよう！",
      "expectedOutput": "ごうかく",
      "correctCode": "if point > 10:\n    print(\"ごうかく\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-pink-200"
        },
        {
          "id": "b1",
          "text": "point",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": ">",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "10",
          "type": "number",
          "color": "bg-blue-200"
        },
        {
          "id": "b4",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-gray-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b8",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "\"ごうかく\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b10",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "=",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "point = 12",
      "rules": [
        {
          "requires": [
            "\n    "
          ],
          "message": "if の中の行は、半角4つの字下げ（インデント）をつけよう！"
        },
        {
          "requires": [
            ":"
          ],
          "message": "条件のあとに : （コロン）をつけよう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "長いときだけ短く",
      "description": "tweet が 10 文字より長いときだけ、はじめの6文字と \"...\" を表示しよう！",
      "expectedOutput": "きょうは公園...",
      "correctCode": "if len(tweet) > 10:\n    print(tweet[:6] + \"...\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-pink-200"
        },
        {
          "id": "b1",
          "text": "len",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b2",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b3",
          "text": "tweet",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b4",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": ">",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "10",
          "type": "number",
          "color": "bg-blue-200"
        },
        {
          "id": "b7",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-gray-200"
        },
        {
          "id": "ind9",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b10",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b11",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b12",
          "text": "tweet",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b13",
          "text": "[",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b14",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "b15",
          "text": "6",
          "type": "number",
          "color": "bg-blue-200"
        },
        {
          "id": "b16",
          "text": "]",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b17",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b18",
          "text": "\"...\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b19",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b20",
          "text": "-6",
          "type": "number",
          "color": "bg-blue-200"
        }
      ],
      "prefixCode": "tweet = \"きょうは公園でサッカーしてる\"",
      "rules": [
        {
          "requires": [
            "\n    "
          ],
          "message": "if の中の行は、半角4つの字下げ（インデント）をつけよう！"
        },
        {
          "requires": [
            ":6]"
          ],
          "message": "はじめの6文字は [:6] だよ！"
        }
      ]
    }
  ],
  "31-16": [
    {
      "id": 1,
      "type": "quiz",
      "title": "ちょうど10文字",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tweet = \"あしたはえんそくだよ\"\nif len(tweet) > 10:\n    print(\"文字数が多すぎるよ\")\nelse:\n    print(tweet)",
      "choices": [
        "文字数が多すぎるよ",
        "あしたはえんそくだよ",
        "何も出ない"
      ],
      "correctAnswer": 1,
      "expectedOutput": "あしたはえんそくだよ",
      "hint": "「あしたはえんそくだよ」は何文字？ 10 は 10 より大きいかな？",
      "explanation": "「あしたはえんそくだよ」はちょうど10文字。10 は 10 より大きくないので、条件が合わない。だから else の中が動いて、つぶやきがそのまま出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "if の外に書くと",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tweet = \"きょうは公園でサッカーしてる\"\nif len(tweet) > 10:\n    print(\"文字数が多すぎるよ\")\nprint(tweet)",
      "choices": [
        "文字数が多すぎるよ だけ",
        "文字数が多すぎるよ と きょうは公園でサッカーしてる",
        "きょうは公園でサッカーしてる だけ"
      ],
      "correctAnswer": 1,
      "expectedOutput": "文字数が多すぎるよ と きょうは公園でサッカーしてる",
      "hint": "print(tweet) は字下げしていないね。if の中？ それとも外？",
      "explanation": "14文字なので、if の中の「文字数が多すぎるよ」が出る。print(tweet) は if の外なので、いつでも動いて、つぶやきも出てしまうよ。短いときだけ出したいなら、else の中に書こう。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「SyntaxError: invalid syntax」と出た。どう直す？",
      "codeToRead": "tweet = \"ねてる\"\nif len(tweet) > 10:\n    print(\"文字数が多すぎるよ\")\n    else:\n    print(tweet)",
      "choices": [
        "else の前の字下げを消して、if と はしをそろえる",
        "else のうしろに、条件を書く",
        "else を ELSE にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "else の前の字下げを消して、if と はしをそろえる",
      "hint": "else は if の中ではないよ。どこから書くんだったかな？",
      "explanation": "else は、if と はしをそろえて書くよ。else の前の字下げを消そう。else のうしろには、条件は書かずに、コロンだけ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "ごうかく？ ざんねん？",
      "description": "point が 10 より大きければ「ごうかく」、でなければ「ざんねん」と表示しよう！",
      "expectedOutput": "ざんねん",
      "correctCode": "if point > 10:\n    print(\"ごうかく\")\nelse:\n    print(\"ざんねん\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-pink-200"
        },
        {
          "id": "b1",
          "text": "point",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": ">",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "10",
          "type": "number",
          "color": "bg-blue-200"
        },
        {
          "id": "b4",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-gray-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b8",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "\"ごうかく\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b10",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "nl11",
          "text": "↵",
          "type": "newline",
          "color": "bg-gray-200"
        },
        {
          "id": "b12",
          "text": "else",
          "type": "keyword",
          "color": "bg-pink-200"
        },
        {
          "id": "b13",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl14",
          "text": "↵",
          "type": "newline",
          "color": "bg-gray-200"
        },
        {
          "id": "ind15",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b16",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b17",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b18",
          "text": "\"ざんねん\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b19",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b20",
          "text": "=",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "point = 8",
      "rules": [
        {
          "requires": [
            "else:"
          ],
          "message": "else のあとに : （コロン）をつけよう！"
        },
        {
          "requires": [
            "\nelse"
          ],
          "message": "else は、if と はしをそろえて書こう（else の前に字下げを入れない）！"
        },
        {
          "requires": [
            "\n    print"
          ],
          "message": "if の中と else の中の行は、半角4つの字下げ（インデント）をつけよう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "つぶやきアプリの完成",
      "description": "tweet が 10 文字より長いときは、はじめの6文字と \"...\"、でなければ tweet をそのまま表示しよう！",
      "expectedOutput": "ねてる",
      "correctCode": "if len(tweet) > 10:\n    print(tweet[:6] + \"...\")\nelse:\n    print(tweet)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-pink-200"
        },
        {
          "id": "b1",
          "text": "len",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b2",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b3",
          "text": "tweet",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b4",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": ">",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "10",
          "type": "number",
          "color": "bg-blue-200"
        },
        {
          "id": "b7",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-gray-200"
        },
        {
          "id": "ind9",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b10",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b11",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b12",
          "text": "tweet",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b13",
          "text": "[",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b14",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "b15",
          "text": "6",
          "type": "number",
          "color": "bg-blue-200"
        },
        {
          "id": "b16",
          "text": "]",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b17",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b18",
          "text": "\"...\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b19",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "nl20",
          "text": "↵",
          "type": "newline",
          "color": "bg-gray-200"
        },
        {
          "id": "b21",
          "text": "else",
          "type": "keyword",
          "color": "bg-pink-200"
        },
        {
          "id": "b22",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl23",
          "text": "↵",
          "type": "newline",
          "color": "bg-gray-200"
        },
        {
          "id": "ind24",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b25",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b26",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b27",
          "text": "tweet",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b28",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        }
      ],
      "prefixCode": "tweet = \"ねてる\"",
      "rules": [
        {
          "requires": [
            "tweet[:6]",
            "\"...\""
          ],
          "message": "長いときは、はじめの6文字 tweet[:6] と \"...\" をつなげよう！"
        },
        {
          "requires": [
            "\nelse:"
          ],
          "message": "else は、if と はしをそろえて、else: と書こう！"
        },
        {
          "requires": [
            "\n    print(tweet)"
          ],
          "message": "else の中で、tweet をそのまま print しよう（字下げを忘れずに）！"
        }
      ]
    }
  ],
  "31-17": [
    {
      "id": 1,
      "type": "quiz",
      "title": "ちょうど10文字",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tweet = \"あしたはえんそくだよ\"\nif len(tweet) >= 10:\n    print(\"文字数が多すぎるよ\")\nelse:\n    print(tweet)",
      "choices": [
        "文字数が多すぎるよ",
        "あしたはえんそくだよ",
        "何も出ない"
      ],
      "correctAnswer": 0,
      "expectedOutput": "文字数が多すぎるよ",
      "hint": ">= は「以上」。10 は 10 以上かな？",
      "explanation": "「あしたはえんそくだよ」はちょうど10文字。>= は「以上」なので、10 もふくむ。条件が合って、if の中が動くよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "ちがうとき",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "word = \"ひらけ\"\nif word != \"ひらけごま\":\n    print(\"ちがうよ\")\nelse:\n    print(\"とびらがひらいた\")",
      "choices": [
        "とびらがひらいた",
        "エラーになる",
        "ちがうよ"
      ],
      "correctAnswer": 2,
      "expectedOutput": "ちがうよ",
      "hint": "!= は「ちがう」。ひらけ と ひらけごま は同じ？",
      "explanation": "「ひらけ」と「ひらけごま」はちがうので、!= の条件が合う。if の中の「ちがうよ」が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「SyntaxError: invalid syntax」と出た。どう直す？",
      "codeToRead": "word = \"ひらけごま\"\nif word = \"ひらけごま\":\n    print(\"とびらがひらいた\")",
      "choices": [
        "\"ひらけごま\" の \" \" をとる",
        "= を == にする",
        "= を >= にする"
      ],
      "correctAnswer": 1,
      "expectedOutput": "= を == にする",
      "hint": "くらべるときは、= を何個書くんだったかな？",
      "explanation": "= 1つは、箱に入れるとき。くらべるときは = を2つ（==）書くよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "80点以上なら",
      "description": "score が 80 以上なら「ごうかく」、でなければ「もう少し」と表示しよう！",
      "expectedOutput": "ごうかく",
      "correctCode": "if score >= 80:\n    print(\"ごうかく\")\nelse:\n    print(\"もう少し\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "score",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": ">=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "80",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b4",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b8",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "\"ごうかく\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b10",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "else",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b12",
          "text": "\"もう少し\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b13",
          "text": ">",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "score = 80",
      "rules": [
        {
          "requires": [
            ">="
          ],
          "message": "80 もふくめるときは >= （以上）だよ！"
        },
        {
          "requires": [
            "\nelse"
          ],
          "message": "else は、if と はしをそろえて書こう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "!= であいことば",
      "description": "word が「ひらけごま」と ちがうときは「ちがうよ」、でなければ「とびらがひらいた」と表示しよう！",
      "expectedOutput": "ちがうよ",
      "correctCode": "if word != \"ひらけごま\":\n    print(\"ちがうよ\")\nelse:\n    print(\"とびらがひらいた\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "word",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "!=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "\"ひらけごま\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b4",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b8",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "\"ちがうよ\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b10",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "else",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b12",
          "text": "\"とびらがひらいた\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b13",
          "text": "==",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "word = \"ひらけ\"",
      "rules": [
        {
          "requires": [
            "!="
          ],
          "message": "「ちがう」は != （びっくりマークとイコール）だよ！"
        }
      ]
    }
  ],
  "31-18": [
    {
      "id": 1,
      "type": "quiz",
      "title": "上から順に",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "score = 90\nif score >= 80:\n    print(\"ごうかく\")\nelif score >= 60:\n    print(\"おしい\")\nelse:\n    print(\"もう少し\")",
      "choices": [
        "おしい",
        "ごうかく",
        "ごうかく と おしい"
      ],
      "correctAnswer": 1,
      "expectedOutput": "ごうかく",
      "hint": "上から順に調べるよ。はじめに合うのはどこ？",
      "explanation": "90 は 80 以上なので、if の中の「ごうかく」が動く。はじめに合ったところだけが動くので、「おしい」は出ないよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "順番を逆にすると",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "score = 90\nif score >= 60:\n    print(\"おしい\")\nelif score >= 80:\n    print(\"ごうかく\")",
      "choices": [
        "おしい",
        "ごうかく",
        "おしい と ごうかく"
      ],
      "correctAnswer": 0,
      "expectedOutput": "おしい",
      "hint": "上から順に調べるよ。90 は 60 以上かな？",
      "explanation": "90 は 60 以上なので、はじめの if で合ってしまい「おしい」が出る。大きい数から順に書こう。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「SyntaxError: expected ':'」と出た。どう直す？",
      "codeToRead": "score = 70\nif score >= 80:\n    print(\"ごうかく\")\nelse if score >= 60:\n    print(\"おしい\")",
      "choices": [
        "else if のあとの : を消す",
        "if を2つ書く",
        "else if を elif にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "else if を elif にする",
      "hint": "Python では「でなければ、もし」をどう書くんだったかな？",
      "explanation": "Python では else if ではなく、elif とくっつけて書くよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "ねだんで 3つに",
      "description": "nedan が 1000 以上なら「たかい」、500 以上なら「ふつう」、でなければ「やすい」と表示しよう！",
      "expectedOutput": "ふつう",
      "correctCode": "if nedan >= 1000:\n    print(\"たかい\")\nelif nedan >= 500:\n    print(\"ふつう\")\nelse:\n    print(\"やすい\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "nedan",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": ">=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "1000",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b4",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b8",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "\"たかい\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b10",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "elif",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b12",
          "text": "500",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b13",
          "text": "\"ふつう\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b14",
          "text": "else",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b15",
          "text": "\"やすい\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "nedan = 700",
      "rules": [
        {
          "requires": [
            "\nelif"
          ],
          "message": "2つめの条件は elif で書こう！"
        },
        {
          "requires": [
            "\nelse"
          ],
          "message": "else は、いちばん最後に書こう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "4つに 分けよう",
      "description": "score が 80 以上なら「ごうかく」、60 以上なら「おしい」、40 以上なら「がんばったね」、でなければ「もう少し」と表示しよう！",
      "expectedOutput": "がんばったね",
      "correctCode": "if score >= 80:\n    print(\"ごうかく\")\nelif score >= 60:\n    print(\"おしい\")\nelif score >= 40:\n    print(\"がんばったね\")\nelse:\n    print(\"もう少し\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "score",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": ">=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "80",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b4",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b8",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "\"ごうかく\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b10",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "elif",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b12",
          "text": "60",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b13",
          "text": "\"おしい\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b14",
          "text": "40",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b15",
          "text": "\"がんばったね\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b16",
          "text": "else",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b17",
          "text": "\"もう少し\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "score = 45",
      "rules": [
        {
          "requires": [
            "elif score >= 40"
          ],
          "message": "40 以上も elif でふやそう！"
        }
      ]
    }
  ],
  "31-19": [
    {
      "id": 1,
      "type": "quiz",
      "title": "and のとき",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "kokugo = 90\nsansu = 70\nif kokugo >= 80 and sansu >= 80:\n    print(\"どちらも ごうかく\")\nelse:\n    print(\"もう少し\")",
      "choices": [
        "どちらも ごうかく",
        "どちらも ごうかく と もう少し",
        "もう少し"
      ],
      "correctAnswer": 2,
      "expectedOutput": "もう少し",
      "hint": "and は、両方の条件が合ったときだけ。sansu は 80 以上かな？",
      "explanation": "kokugo は 80 以上だけど、sansu の 70 は 80 以上ではない。and は両方合わないと動かないので、else の「もう少し」だよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "or のとき",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "nedan = 300\npoint = 5\nif nedan >= 500 or point >= 5:\n    print(\"おまけつき\")\nelse:\n    print(\"おまけなし\")",
      "choices": [
        "おまけつき",
        "おまけなし",
        "おまけつき と おまけなし"
      ],
      "correctAnswer": 0,
      "expectedOutput": "おまけつき",
      "hint": "or は、どちらか1つでも合えば動くよ。",
      "explanation": "nedan の 300 は 500 以上ではないけど、point の 5 は 5 以上。or は1つ合えば動くので「おまけつき」だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "まちがいを直そう",
      "description": "tenki は「はれ」なのに「てるてるぼうずを作ろう」と出た。どう直す？",
      "codeToRead": "tenki = \"はれ\"\nif tenki == \"あめ\" or \"ゆき\":\n    print(\"てるてるぼうずを作ろう\")",
      "choices": [
        "\"ゆき\" を \"はれ\" にする",
        "or \"ゆき\" を or tenki == \"ゆき\" にする",
        "if を elif にする"
      ],
      "correctAnswer": 1,
      "expectedOutput": "or \"ゆき\" を or tenki == \"ゆき\" にする",
      "hint": "or の右がわは、何とくらべているかな？",
      "explanation": "or の右が \"ゆき\" だけだと、何ともくらべていないので、いつでも合ってしまう。or の右にも tenki == を書こう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "and で はんいを見る",
      "description": "jikan が 9 以上、かつ、17 より小さいなら「あいている」、でなければ「しまっている」と表示しよう！（jikan には 20 が入っているよ）",
      "expectedOutput": "しまっている",
      "correctCode": "if jikan >= 9 and jikan < 17:\n    print(\"あいている\")\nelse:\n    print(\"しまっている\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "jikan",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": ">=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "9",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b4",
          "text": "and",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b5",
          "text": "<",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "17",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b7",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind9",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b10",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b11",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b12",
          "text": "\"あいている\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b13",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b14",
          "text": "else",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b15",
          "text": "\"しまっている\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b16",
          "text": "or",
          "type": "keyword",
          "color": "bg-blue-200"
        }
      ],
      "prefixCode": "jikan = 20",
      "rules": [
        {
          "requires": [
            "and"
          ],
          "message": "「かつ」は and で書くよ！"
        },
        {
          "forbids": [
            "or"
          ],
          "message": "両方 合うときだけ動くのは and だよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "or で 2つの文字",
      "description": "kudamono が「りんご」または「みかん」なら「ある」、でなければ「ない」と表示しよう！（kudamono には「ぶどう」が入っているよ）",
      "expectedOutput": "ない",
      "correctCode": "if kudamono == \"りんご\" or kudamono == \"みかん\":\n    print(\"ある\")\nelse:\n    print(\"ない\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "kudamono",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "==",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "\"りんご\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b4",
          "text": "or",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b5",
          "text": "\"みかん\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b6",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl7",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind8",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b10",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "\"ある\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b12",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b13",
          "text": "else",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b14",
          "text": "\"ない\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b15",
          "text": "and",
          "type": "keyword",
          "color": "bg-blue-200"
        }
      ],
      "prefixCode": "kudamono = \"ぶどう\"",
      "rules": [
        {
          "requires": [
            "or"
          ],
          "message": "「または」は or で書くよ！"
        },
        {
          "forbids": [
            "and"
          ],
          "message": "どちらか1つで動くのは or だよ！"
        }
      ]
    }
  ],
  "31-20": [
    {
      "id": 1,
      "type": "quiz",
      "title": "上から順に",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tweet = \"ねむい\"\nif len(tweet) >= 10:\n    print(tweet[:6] + \"...\")\nelif tweet == \"ねてる\" or tweet == \"ねむい\":\n    print(\"おやすみ\")\nelse:\n    print(tweet)",
      "choices": [
        "ねむい",
        "おやすみ",
        "ねむい と おやすみ"
      ],
      "correctAnswer": 1,
      "expectedOutput": "おやすみ",
      "hint": "上から順に調べるよ。「ねむい」は10文字以上かな？ つぎの elif は？",
      "explanation": "「ねむい」は3文字なので、if の条件は合わない。つぎの elif で「ねむい」と同じなので「おやすみ」。はじめに合ったところだけが動くので、else は動かないよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "if の外の行",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tweet = \"きょうは公園でサッカーしてる\"\nif len(tweet) >= 10:\n    print(tweet[:6] + \"...\")\nelse:\n    print(tweet)\nprint(\"文字数は\", len(tweet))",
      "choices": [
        "きょうは公園... だけ",
        "きょうは公園... と 文字数は 14",
        "文字数は 14 だけ"
      ],
      "correctAnswer": 1,
      "expectedOutput": "きょうは公園...\n文字数は 14",
      "hint": "いちばん下の行は、字下げしているかな？",
      "explanation": "14文字なので if の中が動いて「きょうは公園...」。いちばん下の print は字下げしていないので if の外。どの道を通っても動くので「文字数は 14」も出るよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "まちがいを直そう",
      "description": "長いつぶやきを入れると、文字数が出ない。どう直す？",
      "codeToRead": "tweet = \"きょうは公園でサッカーしてる\"\nif len(tweet) >= 10:\n    print(tweet[:6] + \"...\")\nelse:\n    print(tweet)\n    print(\"文字数は\", len(tweet))",
      "choices": [
        "いちばん下の print の字下げをなくす",
        "else を elif にする",
        ">= を > にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "いちばん下の print の字下げをなくす",
      "hint": "文字数の行は、どこの中に入っているかな？",
      "explanation": "文字数の行が字下げされて else の中に入っている。長いときは if の中が動いて else は通らないので、文字数が出ない。字下げをなくして if の外にしよう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "or で 返事",
      "description": "tweet が「ねてる」または「ねむい」なら「おやすみ」、でなければ tweet をそのまま表示しよう！（tweet には「おなかすいた」が入っているよ）",
      "expectedOutput": "おなかすいた",
      "correctCode": "if tweet == \"ねてる\" or tweet == \"ねむい\":\n    print(\"おやすみ\")\nelse:\n    print(tweet)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "tweet",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "==",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "\"ねてる\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b4",
          "text": "or",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b5",
          "text": "\"ねむい\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b6",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl7",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind8",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b10",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "\"おやすみ\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b12",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b13",
          "text": "else",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b14",
          "text": "and",
          "type": "keyword",
          "color": "bg-blue-200"
        }
      ],
      "prefixCode": "tweet = \"おなかすいた\"",
      "rules": [
        {
          "requires": [
            "or"
          ],
          "message": "「または」は or で書くよ！"
        },
        {
          "forbids": [
            "and"
          ],
          "message": "どちらか1つで動くのは or だよ！"
        },
        {
          "requires": [
            "else"
          ],
          "message": "どちらでもないときは else で tweet を出そう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "長いときだけ短く",
      "description": "tweet が10文字以上なら、はじめの6文字と ... を、でなければ tweet をそのまま表示しよう！（tweet には「あしたはえんそくだよ」が入っているよ）",
      "expectedOutput": "あしたはえん...",
      "correctCode": "if len(tweet) >= 10:\n    print(tweet[:6] + \"...\")\nelse:\n    print(tweet)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "len",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b2",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b3",
          "text": "tweet",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b4",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": ">=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b6",
          "text": "10",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b7",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind9",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b10",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b11",
          "text": "[",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b12",
          "text": "6",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b13",
          "text": "]",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b14",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b15",
          "text": "\"...\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b16",
          "text": "else",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b17",
          "text": ">",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "tweet = \"あしたはえんそくだよ\"",
      "rules": [
        {
          "requiresPattern": ">=\\s*10",
          "message": "10文字以上は >= 10 と書くよ！"
        },
        {
          "requires": [
            "else"
          ],
          "message": "短いときは else で tweet をそのまま出そう！"
        }
      ]
    }
  ],
  "31-21": [
    {
      "id": 1,
      "type": "quiz",
      "title": "番号はゼロから",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "lunch = [\"ラーメン\", \"カレー\", \"ハンバーガー\", \"うどん\"]\nprint(lunch[1])",
      "choices": [
        "ラーメン",
        "カレー",
        "ハンバーガー"
      ],
      "correctAnswer": 1,
      "expectedOutput": "カレー",
      "hint": "番号は 0 から数えるよ。ラーメンが 0 なら、1 は？",
      "explanation": "番号はゼロから。ラーメンが 0、カレーが 1、ハンバーガーが 2、うどんが 3。だから lunch[1] は「カレー」だよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "ない番号",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "iro = [\"あか\", \"あお\", \"きいろ\"]\nprint(iro[3])",
      "choices": [
        "きいろ",
        "あか",
        "エラーになる"
      ],
      "correctAnswer": 2,
      "expectedOutput": "エラーになる",
      "hint": "iro は 3つ。番号は いくつまで あるかな？",
      "explanation": "3つのリストの番号は 0・1・2 まで。3番は ないので、IndexError（インデックスエラー）になるよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "まちがいを直そう",
      "description": "3つのメニューが出るはずなのに、2つしか出ない。どう直す？",
      "codeToRead": "lunch = [\"ラーメン\" \"カレー\", \"うどん\"]\nprint(lunch)",
      "choices": [
        "\"ラーメン\" のあとに カンマ（,）を書く",
        "かくかっこを ( ) にする",
        "print を 2回 書く"
      ],
      "correctAnswer": 0,
      "expectedOutput": "\"ラーメン\" のあとに カンマ（,）を書く",
      "hint": "データとデータのあいだには、何が必要だったかな？",
      "explanation": "カンマがないと、\"ラーメン\" と \"カレー\" がくっついて「ラーメンカレー」という1つのデータになる。出るのは ['ラーメンカレー', 'うどん'] の2つ。カンマで区切ろう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "「うどん」を取り出そう",
      "description": "lunch から「うどん」だけを表示しよう！（lunch には [\"ラーメン\", \"カレー\", \"うどん\"] が入っているよ）",
      "expectedOutput": "うどん",
      "correctCode": "print(lunch[2])",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "lunch",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "[",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": "2",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b5",
          "text": "]",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "3",
          "type": "number",
          "color": "bg-yellow-100"
        }
      ],
      "prefixCode": "lunch = [\"ラーメン\", \"カレー\", \"うどん\"]"
    },
    {
      "id": 5,
      "title": "リストを作ろう",
      "description": "iro に「あか」「あお」「きいろ」の3つを入れたリストを作って、表示しよう！",
      "expectedOutput": "['あか', 'あお', 'きいろ']",
      "correctCode": "iro = [\"あか\", \"あお\", \"きいろ\"]\nprint(iro)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "iro",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b2",
          "text": "[",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b3",
          "text": "\"あか\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b4",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b5",
          "text": "\"あお\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b6",
          "text": "\"きいろ\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b7",
          "text": "]",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b9",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b10",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "["
          ],
          "message": "リストは かくかっこ [ ] で作るよ！"
        }
      ]
    }
  ],
  "31-22": [
    {
      "id": 1,
      "type": "quiz",
      "title": "import をわすれると",
      "description": "このコードを実行すると、どうなる？",
      "codeToRead": "omikuji = [\"大吉\", \"中吉\", \"小吉\"]\nkekka = random.choice(omikuji)\nprint(kekka)",
      "choices": [
        "大吉・中吉・小吉 のどれかが出る",
        "エラー（NameError）になる",
        "何も出ない"
      ],
      "correctAnswer": 1,
      "expectedOutput": "エラー（NameError）になる",
      "hint": "いちばん上に、何か足りない行はないかな？",
      "explanation": "import random がないので、パソコンは random という名前を知らない。だから NameError になるよ。いちばん上に import random を書こう。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "出ることがないのは？",
      "description": "このコードを何回も実行したとき、ぜったいに出ないのはどれ？",
      "codeToRead": "import random\nte = [\"グー\", \"チョキ\", \"パー\"]\nprint(random.choice(te))",
      "choices": [
        "グー",
        "パー",
        "大吉"
      ],
      "correctAnswer": 2,
      "expectedOutput": "大吉",
      "hint": "random.choice は、かっこの中のリストから選ぶよ",
      "explanation": "random.choice(te) は、te のリスト（グー・チョキ・パー）の中から1つ選ぶ。リストにない「大吉」は出ないよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "何回も実行すると",
      "description": "おみくじアプリを3回実行したら、3回とも「大吉」だった。どういうこと？",
      "codeToRead": "import random\n\nomikuji = [\"大吉\", \"中吉\", \"小吉\"]\nkekka = random.choice(omikuji)\nprint(\"今日の運勢は\" + kekka)",
      "choices": [
        "コードがまちがっている",
        "ランダムだから、同じものが続くこともある",
        "パソコンがこわれた"
      ],
      "correctAnswer": 1,
      "expectedOutput": "ランダムだから、同じものが続くこともある",
      "hint": "ランダムは「なにが出るか決まっていない」こと。続けて同じものが出ることは？",
      "explanation": "実行するたびにパソコンが選びなおすので、同じくじが続けて出ることもある。それもランダムだからだよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "運勢を出そう",
      "description": "kekka には「大吉」が入っているよ。「今日の運勢は大吉」と表示しよう！",
      "expectedOutput": "今日の運勢は大吉",
      "correctCode": "print(\"今日の運勢は\" + kekka)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"今日の運勢は\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b4",
          "text": "kekka",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "\"大吉\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "kekka = \"大吉\"",
      "rules": [
        {
          "requires": [
            "kekka"
          ],
          "message": "箱の kekka を使って、+ でつなごう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "ぜんぶ大吉のおみくじ",
      "description": "くじが ぜんぶ 大吉の おみくじだよ（omikuji = [\"大吉\", \"大吉\", \"大吉\"]）。だから、どれが選ばれても大吉。random.choice で1つ選んで kekka に入れ、表示しよう！",
      "expectedOutput": "大吉",
      "correctCode": "kekka = random.choice(omikuji)\nprint(kekka)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "kekka",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b2",
          "text": "random",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": ".",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b4",
          "text": "choice",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b5",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "omikuji",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b7",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b9",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b10",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "kekka",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b12",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        }
      ],
      "prefixCode": "import random\nomikuji = [\"大吉\", \"大吉\", \"大吉\"]",
      "rules": [
        {
          "requires": [
            "random.choice"
          ],
          "message": "random.choice( ) で選ぼう！"
        }
      ]
    }
  ],
  "31-23": [
    {
      "id": 1,
      "type": "quiz",
      "title": "中吉のとき",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "kekka = \"中吉\"\nif kekka == \"大吉\":\n    print(\"最高の一日になるよ！\")\nelif kekka == \"中吉\":\n    print(\"いいことがありそう\")\nelse:\n    print(\"のんびりいこう\")",
      "choices": [
        "最高の一日になるよ！",
        "いいことがありそう",
        "のんびりいこう"
      ],
      "correctAnswer": 1,
      "expectedOutput": "いいことがありそう",
      "hint": "kekka は「中吉」。上から順に、くらべてみよう",
      "explanation": "kekka は「中吉」なので、if の「大吉」とは同じでない。つぎの elif の「中吉」と同じなので「いいことがありそう」が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "リストにないくじ",
      "description": "kekka に「凶」が入っていたら、何が出る？",
      "codeToRead": "kekka = \"凶\"\nif kekka == \"大吉\":\n    print(\"最高の一日になるよ！\")\nelif kekka == \"中吉\":\n    print(\"いいことがありそう\")\nelse:\n    print(\"のんびりいこう\")",
      "choices": [
        "最高の一日になるよ！",
        "何も出ない",
        "のんびりいこう"
      ],
      "correctAnswer": 2,
      "expectedOutput": "のんびりいこう",
      "hint": "else は「それ以外ぜんぶ」だったね",
      "explanation": "「凶」は大吉でも中吉でもないので、else のところが動いて「のんびりいこう」が出る。凶にべつのひとことを出したいときは、elif で分けよう。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "\" \" をわすれると",
      "description": "このコードを実行すると、どうなる？",
      "codeToRead": "kekka = \"大吉\"\nif kekka == 大吉:\n    print(\"最高の一日になるよ！\")",
      "choices": [
        "最高の一日になるよ！ が出る",
        "エラー（NameError）になる",
        "何も出ない"
      ],
      "correctAnswer": 1,
      "expectedOutput": "エラー（NameError）になる",
      "hint": "大吉 のまわりに、何か足りないものはないかな？",
      "explanation": "\" \" がないと、パソコンは 大吉 を箱の名前だと思ってさがす。そんな箱はないので NameError になるよ。文字とくらべるときは \" \" でかこもう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "大吉のひとこと",
      "description": "kekka には「大吉」が入っているよ。大吉のときに「最高の一日になるよ！」と表示しよう！",
      "expectedOutput": "最高の一日になるよ！",
      "correctCode": "if kekka == \"大吉\":\n    print(\"最高の一日になるよ！\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "kekka",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "==",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b3",
          "text": "\"大吉\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b4",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b8",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "\"最高の一日になるよ！\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b10",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": "=",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "kekka = \"大吉\"",
      "rules": [
        {
          "requires": [
            "=="
          ],
          "message": "くらべるときは = を2つ（==）にしよう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "それ以外のひとこと",
      "description": "kekka には「小吉」が入っているよ。上の if のあとに else を足して、「のんびりいこう」と表示しよう！",
      "expectedOutput": "のんびりいこう",
      "correctCode": "else:\n    print(\"のんびりいこう\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "else",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl2",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind3",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b5",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "\"のんびりいこう\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b7",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b8",
          "text": "elif",
          "type": "keyword",
          "color": "bg-blue-200"
        }
      ],
      "prefixCode": "kekka = \"小吉\"\nif kekka == \"大吉\":\n    print(\"最高の一日になるよ！\")",
      "rules": [
        {
          "requires": [
            "else"
          ],
          "message": "それ以外のときは else: で分けよう！"
        }
      ]
    }
  ],
  "31-24": [
    {
      "id": 1,
      "type": "quiz",
      "title": "いちばん小さい数",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "kaisu = [35, 42, 28, 50]\nprint(min(kaisu))",
      "choices": [
        "50",
        "28",
        "155"
      ],
      "correctAnswer": 1,
      "expectedOutput": "28",
      "hint": "min は「いちばん小さい」だったね",
      "explanation": "min(kaisu) は、リストの中でいちばん小さい数。35・42・28・50 の中では 28 だよ。いちばん大きい数は max。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "len は何を数える？",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tensu = [80, 60, 70]\nprint(len(tensu))",
      "choices": [
        "3",
        "210",
        "80"
      ],
      "correctAnswer": 0,
      "expectedOutput": "3",
      "hint": "len は、リストに入っている数の「こ数」だよ",
      "explanation": "len(tensu) は、リストに入っている数のこ数。80・60・70 の3つなので 3 だよ。合計（210）は sum。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "5日め",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "kaisu = [35, 42, 28, 50, 45]\nprint(sum(kaisu))",
      "choices": [
        "155",
        "200",
        "45"
      ],
      "correctAnswer": 1,
      "expectedOutput": "200",
      "hint": "45 も足した合計だよ",
      "explanation": "35+42+28+50 は 155。そこに 45 を足して 200 だよ。リストをかえると、sum も計算しなおしてくれる。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "いちばん多い回数",
      "description": "kaisu = [35, 42, 28, 50] のいちばん大きい数を表示しよう！",
      "expectedOutput": "50",
      "correctCode": "print(max(kaisu))",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "max",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b3",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": "kaisu",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "min",
          "type": "function",
          "color": "bg-yellow-200"
        }
      ],
      "prefixCode": "kaisu = [35, 42, 28, 50]",
      "rules": [
        {
          "requires": [
            "max"
          ],
          "message": "いちばん大きい数は max だよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "おこづかいの合計",
      "description": "okozukai = [300, 500, 200] の合計を表示しよう！",
      "expectedOutput": "1000",
      "correctCode": "print(sum(okozukai))",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "sum",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b3",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": "okozukai",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "len",
          "type": "function",
          "color": "bg-yellow-200"
        }
      ],
      "prefixCode": "okozukai = [300, 500, 200]",
      "rules": [
        {
          "requires": [
            "sum"
          ],
          "message": "合計は sum だよ！"
        }
      ]
    }
  ],
  "31-25": [
    {
      "id": 1,
      "type": "quiz",
      "title": "sorted のあとのリスト",
      "description": "このコードを実行すると、さいごの行で何が出る？",
      "codeToRead": "kaisu = [35, 42, 28, 50]\nprint(sorted(kaisu))\nprint(kaisu)",
      "choices": [
        "[28, 35, 42, 50]",
        "[35, 42, 28, 50]",
        "[50, 42, 35, 28]"
      ],
      "correctAnswer": 1,
      "expectedOutput": "[35, 42, 28, 50]",
      "hint": "sorted は、リストの中をかえるかな？",
      "explanation": "sorted(kaisu) は、ならべた答えを出すだけ。kaisu の中はかわらないので、さいごの print(kaisu) は、もとのままの [35, 42, 28, 50] だよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "append のあと",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "tensu = [80, 60]\ntensu.append(70)\nprint(tensu)",
      "choices": [
        "[70, 80, 60]",
        "[80, 60, 70]",
        "[60, 70, 80]"
      ],
      "correctAnswer": 1,
      "expectedOutput": "[80, 60, 70]",
      "hint": "append は、リストのどこに足すかな？",
      "explanation": "append は、リストのうしろに足すよ。ならべかえはしないので [80, 60, 70] になる。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "何番にある？",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "kaisu = [35, 42, 28, 50]\nprint(kaisu.index(28))",
      "choices": [
        "3",
        "2",
        "28"
      ],
      "correctAnswer": 1,
      "expectedOutput": "2",
      "hint": "番号は 0 から数えるよ",
      "explanation": "35 が 0番、42 が 1番、28 が 2番。index は、その数が何番にあるかを教えてくれるので 2 だよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「NameError: name 'append' is not defined」と出た。どう直す？",
      "codeToRead": "kaisu = [35, 42, 28, 50]\nappend(kaisu, 45)",
      "choices": [
        "2行目を kaisu.append(45) にする",
        "append を Append にする",
        "45 を \"45\" にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "2行目を kaisu.append(45) にする",
      "hint": "append は、sorted とちがう書き方だったね",
      "explanation": "append は、リストの名前のあとに . をつけて、kaisu.append(45) と書くよ。ドットは「の」。kaisu の append だね。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "いちばんうしろを取り出す",
      "description": "kaisu のいちばんうしろの 45 を取り出して、kaisu を表示しよう！",
      "expectedOutput": "[35, 42, 28, 50]",
      "correctCode": "kaisu.pop()\nprint(kaisu)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "kaisu",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": ".",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b2",
          "text": "pop",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b3",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b6",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b7",
          "text": "append",
          "type": "function",
          "color": "bg-yellow-200"
        }
      ],
      "prefixCode": "kaisu = [35, 42, 28, 50, 45]",
      "rules": [
        {
          "requires": [
            "pop("
          ],
          "message": "いちばんうしろを取り出すのは .pop( ) だよ！"
        }
      ]
    }
  ],
  "31-26": [
    {
      "id": 1,
      "type": "quiz",
      "title": "出ない数",
      "description": "このコードを実行したとき、出ることがない数はどれ？",
      "codeToRead": "import random\nsaikoro = random.randint(1, 6)\nprint(saikoro)",
      "choices": [
        "1",
        "6",
        "7"
      ],
      "correctAnswer": 2,
      "expectedOutput": "7",
      "hint": "randint(1, 6) は、1 から 6 のどれかだよ",
      "explanation": "randint(1, 6) は、1 から 6 までのどれか。両はしの 1 と 6 も出るけれど、7 は出ないよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "両はしが同じ数",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "import random\nprint(random.randint(5, 5))",
      "choices": [
        "5",
        "0 から 5 のどれか",
        "エラーになる"
      ],
      "correctAnswer": 0,
      "expectedOutput": "5",
      "hint": "いちばん小さい数も、いちばん大きい数も 5 だね",
      "explanation": "randint(5, 5) は、5 から 5 までのどれか。5 しかないので、何回実行しても 5 だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「TypeError: Random.randint() missing 1 required positional argument: 'b'」と出た。どう直す？",
      "codeToRead": "import random\nsaikoro = random.randint(6)\nprint(saikoro)",
      "choices": [
        "random.randint[6] にする",
        "random.randint(1, 6) にする",
        "import random を消す"
      ],
      "correctAnswer": 1,
      "expectedOutput": "random.randint(1, 6) にする",
      "hint": "randint の ( ) の中には、数がいくつ要るかな？",
      "explanation": "randint には、いちばん小さい数と、いちばん大きい数の2つが要るよ。random.randint(1, 6) と書こう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "サイコロ2つの合計",
      "description": "サイコロを2つふって、2つの目の合計を出したい。正しいコードはどれ？",
      "codeToRead": "import random\nsai1 = random.randint(1, 6)\nsai2 = random.randint(1, 6)",
      "choices": [
        "print(sai1, sai2)",
        "print(random.randint(2, 12))",
        "print(sai1 + sai2)"
      ],
      "correctAnswer": 2,
      "expectedOutput": "print(sai1 + sai2)",
      "hint": "サイコロは1つずつふって、2つの目を足すよ",
      "explanation": "sai1 と sai2 を + で足すと、2 から 12 のどれかになるよ。print(sai1, sai2) は2つの目がならぶだけで、足し算はしないよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "type": "quiz",
      "title": "くじびきの番号",
      "description": "「あなたの番号は 37」のように出したい。bango = random.randint(1, 100) のつぎの行に書くのはどれ？",
      "codeToRead": "import random\nbango = random.randint(1, 100)",
      "choices": [
        "print(\"あなたの番号は\" + bango)",
        "print(\"あなたの番号は\", bango)",
        "print(\"あなたの番号は\", \"bango\")"
      ],
      "correctAnswer": 1,
      "expectedOutput": "print(\"あなたの番号は\", bango)",
      "hint": "文字と数をならべるときは、+ とカンマのどっち？",
      "explanation": "カンマで区切ると、文字と数をならべて出せるよ。+ でつなぐとエラーになり、\"bango\" と書くと bango という文字が出てしまうよ。",
      "availableBlocks": []
    }
  ],
  "31-27": [
    {
      "id": 1,
      "type": "quiz",
      "title": "文字と数をくらべる",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "kotae = \"5\"\nif kotae == 5:\n    print(\"同じ\")\nelse:\n    print(\"ちがう\")",
      "choices": [
        "同じ",
        "ちがう",
        "エラーになる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "ちがう",
      "hint": "\"5\" は文字、5 は数だよ",
      "explanation": "\"5\" は文字、5 は数なので、== でくらべると「ちがう」ものになるよ。だから「ちがう」が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "数にしてから足す",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "moji = \"5\"\nprint(int(moji) + 3)",
      "choices": [
        "53",
        "エラーになる",
        "8"
      ],
      "correctAnswer": 2,
      "expectedOutput": "8",
      "hint": "int(moji) で、文字の \"5\" が数の 5 になるよ",
      "explanation": "int(moji) で数の 5 になるので、5 + 3 で 8 が出るよ。int( ) がないと、文字と数は + でつなげずにエラーになるよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "いつも「ざんねん」を直そう",
      "description": "正しい答えを入れても、いつも「ざんねん。答えは 〇」と出てしまう。どう直す？",
      "codeToRead": "import random\nsuji1 = random.randint(1, 100)\nsuji2 = random.randint(1, 100)\ngoukei = suji1 + suji2\nmondai = str(suji1) + \"たす\" + str(suji2) + \"は？\"\nkotae = input(mondai)\nif kotae == goukei:\n    print(\"正解！\")\nelse:\n    print(\"ざんねん。答えは\", goukei)",
      "choices": [
        "kotae = int(input(mondai)) にする",
        "goukei = suji1 - suji2 にする",
        "if kotae = goukei: にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "kotae = int(input(mondai)) にする",
      "hint": "input の答えは、文字かな？数かな？",
      "explanation": "input の答えは文字なので、数の goukei とくらべると、いつもちがうものになるよ。int(input(mondai)) で数にしてからくらべよう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "文字の数を数にして足す",
      "description": "moji = \"119\" を数にして、1 を足した数を表示しよう！",
      "expectedOutput": "120",
      "correctCode": "print(int(moji) + 1)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "int",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b3",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": "moji",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b7",
          "text": "1",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b8",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "str",
          "type": "function",
          "color": "bg-yellow-200"
        }
      ],
      "prefixCode": "moji = \"119\"",
      "rules": [
        {
          "requires": [
            "int"
          ],
          "message": "文字を数にするのは int だよ！"
        }
      ]
    },
    {
      "id": 5,
      "type": "quiz",
      "title": "問題の文を作る",
      "description": "suji1 = 4、suji2 = 7 のとき、「4たす7は？」という問題の文を作りたい。正しいのはどれ？",
      "codeToRead": "suji1 = 4\nsuji2 = 7",
      "choices": [
        "mondai = suji1 + \"たす\" + suji2 + \"は？\"",
        "mondai = str(suji1), \"たす\", str(suji2), \"は？\"",
        "mondai = str(suji1) + \"たす\" + str(suji2) + \"は？\""
      ],
      "correctAnswer": 2,
      "expectedOutput": "mondai = str(suji1) + \"たす\" + str(suji2) + \"は？\"",
      "hint": "数を文字とつなぐときは、何で文字にするかな？",
      "explanation": "数を文字と + でつなぐときは、str( ) で文字にしてからつなぐよ。str( ) がないとエラー、カンマで区切ると1つの文字にならないよ。",
      "availableBlocks": []
    }
  ],
  "31-28": [
    {
      "id": 1,
      "type": "quiz",
      "title": "同じ番号のペア",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "nazo = [\"動物のパン\", \"すわれないイス\", \"こわくないトラ\"]\nseikai = [\"パンダ\", \"アドバイス\", \"トランプ\"]\nprint(nazo[2], seikai[2])",
      "choices": [
        "すわれないイス アドバイス",
        "こわくないトラ トランプ",
        "エラーになる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "こわくないトラ トランプ",
      "hint": "番号は 0 から数えるよ。2 は何こめかな？",
      "explanation": "番号は 0 から数えるので、2 は3つめ。nazo[2] は「こわくないトラ」、seikai[2] は「トランプ」。同じ番号どうしのペアが出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "番号を 3 にすると",
      "description": "このコードを何回も実行すると、どうなる？",
      "codeToRead": "import random\nnazo = [\"動物のパン\", \"すわれないイス\", \"こわくないトラ\"]\nseikai = [\"パンダ\", \"アドバイス\", \"トランプ\"]\nban = random.randint(0, 3)\nprint(nazo[ban], seikai[ban])",
      "choices": [
        "いつも、なぞなぞと答えが出る",
        "ときどき IndexError になる",
        "いつも IndexError になる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "ときどき IndexError になる",
      "hint": "randint(0, 3) は、0・1・2・3 のどれかを選ぶよ。リストにある番号は？",
      "explanation": "リストの番号は 0・1・2 まで。3 が選ばれたときだけ IndexError になるよ。4回に1回くらいなので、何回か実行しないと気づかないこともあるよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "答えがずれているのを直そう",
      "description": "「動物のパンは？」に「パンダ」と入れたのに「ざんねん。答えは アドバイス」と出た。どう直す？",
      "codeToRead": "nazo = [\"動物のパン\", \"すわれないイス\", \"こわくないトラ\"]\nseikai = [\"アドバイス\", \"パンダ\", \"トランプ\"]\nban = 0\nkotae = input(nazo[ban] + \"は？\")\nif kotae == seikai[ban]:\n    print(\"正解！\")\nelse:\n    print(\"ざんねん。答えは\", seikai[ban])",
      "choices": [
        "seikai の \"アドバイス\" と \"パンダ\" を入れかえる",
        "ban = 0 を ban = 1 にする",
        "if kotae = seikai[ban]: にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "seikai の \"アドバイス\" と \"パンダ\" を入れかえる",
      "hint": "問題のリストと答えのリストは、同じ順にならんでいるかな？",
      "explanation": "答えのリストの順が、問題とずれているよ。同じ番号どうしがペアになるように、\"パンダ\" を 0番、\"アドバイス\" を 1番にならべかえよう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "同じ番号で出す",
      "description": "ban が 1 のとき、問題と答えをペアで表示しよう！",
      "expectedOutput": "すわれないイス アドバイス",
      "correctCode": "print(nazo[ban], seikai[ban])",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "nazo",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "[",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": "ban",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b5",
          "text": "]",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b6",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b7",
          "text": "seikai",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b8",
          "text": "[",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b9",
          "text": "ban",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b10",
          "text": "]",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b11",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b12",
          "text": "1",
          "type": "number",
          "color": "bg-yellow-100"
        }
      ],
      "prefixCode": "nazo = [\"動物のパン\", \"すわれないイス\", \"こわくないトラ\"]\nseikai = [\"パンダ\", \"アドバイス\", \"トランプ\"]\nban = 1",
      "rules": [
        {
          "requiresPattern": "nazo\\[\\s*ban\\s*\\][\\s\\S]*seikai\\[\\s*ban\\s*\\]",
          "message": "nazo も seikai も、同じ番号 ban を使おう！"
        }
      ]
    },
    {
      "id": 5,
      "type": "quiz",
      "title": "答えとくらべる行",
      "description": "なぞなぞを出して、同じ番号の答えとくらべたい。（　）に入る正しい行はどれ？",
      "codeToRead": "import random\nnazo = [\"動物のパン\", \"すわれないイス\", \"こわくないトラ\"]\nseikai = [\"パンダ\", \"アドバイス\", \"トランプ\"]\nban = random.randint(0, 2)\nkotae = input(nazo[ban] + \"は？\")\n（　）\n    print(\"正解！\")\nelse:\n    print(\"ざんねん。答えは\", seikai[ban])",
      "choices": [
        "if kotae == seikai[0]:",
        "if kotae == random.choice(seikai):",
        "if kotae == seikai[ban]:"
      ],
      "correctAnswer": 2,
      "expectedOutput": "if kotae == seikai[ban]:",
      "hint": "問題を選んだ番号は、どの名前に入っているかな？",
      "explanation": "問題は nazo[ban] で出したので、答えも同じ番号 ban の seikai[ban] とくらべるよ。seikai[0] はいつも「パンダ」、choice はべつの答えを選んでしまうことがあるよ。",
      "availableBlocks": []
    }
  ],
  "31-29": [
    {
      "id": 1,
      "type": "quiz",
      "title": "いちばんうしろの番号",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "mondai = [\"首が長い\", \"鼻が長い\", \"耳が長い\", \"足が速い\"]\nprint(len(mondai) - 1)",
      "choices": [
        "4",
        "3",
        "エラーになる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "3",
      "hint": "len(mondai) は、mondai に入っているもののこ数だよ",
      "explanation": "mondai には4つ入っているので len(mondai) は 4。4 - 1 で 3 が出るよ。番号は 0 から数えるので、いちばんうしろの番号が 3 だね。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "答えを足しわすれると",
      "description": "seikai に「チーター」を足しわすれた。何回も実行すると、エラーになるのはどのとき？",
      "codeToRead": "import random\nmondai = [\"首が長い\", \"鼻が長い\", \"耳が長い\", \"足が速い\"]\nseikai = [\"キリン\", \"ゾウ\", \"ウサギ\"]\nban = random.randint(0, len(mondai) - 1)\nkotae = input(mondai[ban] + \"のは？\")\nif kotae == seikai[ban]:\n    print(\"正解！\")\nelse:\n    print(\"ざんねん。答えは\", seikai[ban])",
      "choices": [
        "ban が 0 のとき",
        "ban が 3 のとき",
        "いつもエラーになる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "ban が 3 のとき",
      "hint": "len が数えるのは mondai だけ。seikai には何番まであるかな？",
      "explanation": "len(mondai) は 4 なので、ban は 0〜3。seikai は 0〜2 番までしかないので、ban が 3 のときだけ seikai[ban] で IndexError になるよ。4つめの問題が出たときしかエラーにならないので、気づきにくいよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "ときどきエラーを直そう",
      "description": "問題を出すと、ときどき IndexError になる。どう直す？",
      "codeToRead": "import random\nmondai = [\"首が長い\", \"鼻が長い\", \"耳が長い\", \"足が速い\"]\nseikai = [\"キリン\", \"ゾウ\", \"ウサギ\", \"チーター\"]\nban = random.randint(0, len(mondai))\nkotae = input(mondai[ban] + \"のは？\")\nif kotae == seikai[ban]:\n    print(\"正解！\")\nelse:\n    print(\"ざんねん。答えは\", seikai[ban])",
      "choices": [
        "random.randint(0, len(mondai) - 1) にする",
        "random.randint(1, len(mondai)) にする",
        "seikai を len(seikai) にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "random.randint(0, len(mondai) - 1) にする",
      "hint": "番号は 0 から。4つなら、いちばんうしろの番号はいくつ？",
      "explanation": "len(mondai) は 4 なので、randint(0, 4) になり、ないはずの 4番が選ばれることがあるよ。番号は 0 から数えるので、- 1 をつけて randint(0, len(mondai) - 1) にしよう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "答えを足す場所を直そう",
      "description": "「足が速いのは？」に「チーター」と入れたのに「ざんねん。答えは ウサギ」と出た。どう直す？",
      "codeToRead": "mondai = [\"首が長い\", \"鼻が長い\", \"耳が長い\", \"足が速い\"]\nseikai = [\"チーター\", \"キリン\", \"ゾウ\", \"ウサギ\"]\nban = 3\nkotae = input(mondai[ban] + \"のは？\")\nif kotae == seikai[ban]:\n    print(\"正解！\")\nelse:\n    print(\"ざんねん。答えは\", seikai[ban])",
      "choices": [
        "seikai の \"チーター\" を、いちばんうしろに動かす",
        "ban = 3 を ban = 0 にする",
        "mondai の \"足が速い\" を消す"
      ],
      "correctAnswer": 0,
      "expectedOutput": "seikai の \"チーター\" を、いちばんうしろに動かす",
      "hint": "問題は mondai のいちばんうしろに足したよ。答えはどこに足したかな？",
      "explanation": "問題はうしろに足したのに、答えの \"チーター\" をいちばん前に足したので、番号がずれているよ。問題と答えは、いつもセットで、同じ順（同じ場所）に足そう。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、いちばんうしろの問題と答えを表示しよう！（ban は len を使って決めるよ）",
      "expectedOutput": "足が速いのは？ チーター",
      "correctCode": "mondai = [\"首が長い\", \"鼻が長い\", \"耳が長い\", \"足が速い\"]\nseikai = [\"キリン\", \"ゾウ\", \"ウサギ\", \"チーター\"]\nban = len(mondai) - 1\nprint(mondai[ban] + \"のは？\", seikai[ban])",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print(mondai[ban] + \"のは？\", seikai[ban])",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "ban = len(mondai) - 1",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "seikai = [\"キリン\", \"ゾウ\", \"ウサギ\", \"チーター\"]",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "mondai = [\"首が長い\", \"鼻が長い\", \"耳が長い\", \"足が速い\"]",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b4",
          "text": "ban = len(mondai)",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "len(mondai) - 1"
          ],
          "message": "いちばんうしろの番号は len(mondai) - 1 だよ！"
        }
      ]
    }
  ],
  "31-30": [
    {
      "id": 1,
      "type": "quiz",
      "title": "i に入る数",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "for i in range(3):\n    print(i)",
      "choices": [
        "0・1・2",
        "1・2・3",
        "0・1・2・3"
      ],
      "correctAnswer": 0,
      "expectedOutput": "0・1・2",
      "hint": "i には 0 から順に数が入るよ。range(3) は何回くり返す？",
      "explanation": "range(3) は 3回くり返して、i には 0・1・2 が順に入るよ。i の箱は for の行が作って、数を入れてくれるので、イコールはいらないんだ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "何行出る？",
      "description": "このコードを実行すると、全部で何行出る？",
      "codeToRead": "for i in range(4):\n    print(\"ジャンプ\")\nprint(\"おしまい\")",
      "choices": [
        "2行",
        "5行",
        "8行"
      ],
      "correctAnswer": 1,
      "expectedOutput": "5行",
      "hint": "くり返すのは、字下げした行だけだよ",
      "explanation": "字下げした「ジャンプ」は 4回。字下げしていない「おしまい」は for の外なので、くり返しがおわってから1回だけ。4 + 1 で 5行だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう①",
      "description": "実行したら「SyntaxError: expected ':'」と出た。どう直す？",
      "codeToRead": "for i in range(4)\n    print(i)",
      "choices": [
        "print(i) の字下げを消す",
        "range(4) のうしろに : をつける",
        "range(4) を range(5) にする"
      ],
      "correctAnswer": 1,
      "expectedOutput": "range(4) のうしろに : をつける",
      "hint": "if の行のおわりには、何をつけたかな？",
      "explanation": "for の行のおわりにも、if と同じようにコロン（:）をつけるよ。for i in range(4): と書くと、0・1・2・3 が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "エラーを直そう②",
      "description": "実行したら「TypeError: 'int' object is not iterable」と出た。どう直す？",
      "codeToRead": "for i in 4:\n    print(i)",
      "choices": [
        "4 を \"4\" にする",
        "for を if にする",
        "4 を range(4) にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "4 を range(4) にする",
      "hint": "くり返す回数は、何でかこむんだったかな？",
      "explanation": "4 は、ただの数1つ。i に順に入れる数がならんでいないので、エラーになるよ。range(4) でかこむと 0・1・2・3 の4つがならんで、1つずつ i に入るよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、「がんばれ！」を3回出したあとに「ゴール！」を1回出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "がんばれ！\nがんばれ！\nがんばれ！\nゴール！",
      "correctCode": "for i in range(3):\n    print(\"がんばれ！\")\nprint(\"ゴール！\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print(\"ゴール！\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "for i in range(3):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b2",
          "text": "print(\"がんばれ！\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b3",
          "text": "for i in 3:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "ind4",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "range(3)"
          ],
          "message": "くり返す回数は range( ) でかこもう！"
        }
      ]
    }
  ],
  "31-31": [
    {
      "id": 1,
      "type": "quiz",
      "title": "i を計算に使うと",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "for i in range(3):\n    print(2 * i)",
      "choices": [
        "0・2・4",
        "2・4・6",
        "0・1・2"
      ],
      "correctAnswer": 0,
      "expectedOutput": "0・2・4",
      "hint": "i には 0・1・2 が順に入るよ。2 をかけると？",
      "explanation": "i は 0・1・2。それぞれに 2 をかけて、0・2・4 が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "いちばんうしろの行",
      "description": "このコードを実行すると、いちばんうしろに出る行は？",
      "codeToRead": "for i in range(4):\n    print(\"10 ×\", i, \"=\", 10 * i)",
      "choices": [
        "10 × 4 = 40",
        "10 × 3 = 30",
        "10 × i = 10 * i"
      ],
      "correctAnswer": 1,
      "expectedOutput": "10 × 3 = 30",
      "hint": "range(4) のとき、i のいちばんうしろの数はいくつ？",
      "explanation": "range(4) で、i のいちばんうしろは 4 ひく 1 で 3。10 × 3 = 30 が出るよ。かぎかっこの外の i と 10 * i は、中の数におきかわるよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「SyntaxError: invalid character '×'」と出た。どう直す？",
      "codeToRead": "for i in range(10):\n    print(\"5 ×\", i, \"=\", 5 × i)",
      "choices": [
        "かぎかっこの中の × を * にする",
        "i をかぎかっこでかこむ",
        "うしろの 5 × i の × を * にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "うしろの 5 × i の × を * にする",
      "hint": "かぎかっこの中の × と、外の × は、どうちがうかな？",
      "explanation": "かぎかっこの中の × は、見せるだけの文字なので使えるよ。計算するかけ算は * で書くので、うしろの × だけを * にしよう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "式の数を出そう",
      "description": "「4 × i = 0」「4 × i = 4」…と出た。「4 × 1 = 4」のように数を出すには？",
      "codeToRead": "for i in range(10):\n    print(\"4 × i =\", 4 * i)",
      "choices": [
        "うしろの 4 * i をかぎかっこでかこむ",
        "i をかぎかっこの外に出して \"4 ×\", i, \"=\" にする",
        "range(10) を range(4) にする"
      ],
      "correctAnswer": 1,
      "expectedOutput": "i をかぎかっこの外に出して \"4 ×\", i, \"=\" にする",
      "hint": "かぎかっこの中の i は、箱の中身かな？ ただの文字かな？",
      "explanation": "かぎかっこの中の i は、ただの文字。箱の中身を出すときは、かぎかっこでかこまないよ（ステップ4）。\"4 ×\", i, \"=\" のようにカンマでならべよう。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、2の段（2 × 0 = 0 から 2 × 9 = 18）を出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "2 × 0 = 0\n2 × 1 = 2\n2 × 2 = 4\n2 × 3 = 6\n2 × 4 = 8\n2 × 5 = 10\n2 × 6 = 12\n2 × 7 = 14\n2 × 8 = 16\n2 × 9 = 18",
      "correctCode": "for i in range(10):\n    print(\"2 ×\", i, \"=\", 2 * i)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print(\"2 ×\", i, \"=\", 2 × i)",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "for i in range(9):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b2",
          "text": "print(\"2 ×\", i, \"=\", 2 * i)",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b3",
          "text": "for i in range(10):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "ind4",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "2 * i"
          ],
          "message": "計算のかけ算は * だよ！"
        }
      ]
    }
  ],
  "31-32": [
    {
      "id": 1,
      "type": "quiz",
      "title": "1 たして出すと",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "for i in range(3):\n    print(i + 1)",
      "choices": [
        "0・1・2",
        "1・2・3",
        "1・2・3・4"
      ],
      "correctAnswer": 1,
      "expectedOutput": "1・2・3",
      "hint": "i には 0・1・2 が順に入るよ。出すときに 1 たすと？",
      "explanation": "i は 0・1・2。1 たして出すから 1・2・3。range(3) だから3回だよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "いちばんうしろの行",
      "description": "このコードを実行すると、いちばんうしろに出る行は？",
      "codeToRead": "for i in range(4):\n    print(i + 1, \"ばんめ\")",
      "choices": [
        "5 ばんめ",
        "3 ばんめ",
        "4 ばんめ"
      ],
      "correctAnswer": 2,
      "expectedOutput": "4 ばんめ",
      "hint": "range(4) のとき、i のいちばんうしろの数はいくつ？",
      "explanation": "range(4) で、i のいちばんうしろは 4 ひく 1 で 3。1 たして 4。だから「4 ばんめ」だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "答えがちがう！",
      "description": "2の段を書いたら「2 × 1 = 1」「2 × 2 = 3」「2 × 3 = 5」…と出た。どう直す？",
      "codeToRead": "for i in range(9):\n    print(\"2 ×\", i + 1, \"=\", 2 * i + 1)",
      "choices": [
        "前の i + 1 を (i + 1) にする",
        "うしろを 2 * (i + 1) にする",
        "range の数を1ふやす"
      ],
      "correctAnswer": 1,
      "expectedOutput": "うしろを 2 * (i + 1) にする",
      "hint": "かけ算とたし算、どちらが先に計算されるかな？",
      "explanation": "かけ算が先なので、i が 0 のとき 2 * 0 で 0、そのあと 1 たして 1 になるよ。2 * (i + 1) とかっこでかこむと、たし算が先になるよ（ステップ2）。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "range の数は？",
      "description": "1 から 6 まで出したい。□ に入る数は？",
      "codeToRead": "for i in range(□):\n    print(i + 1)",
      "choices": [
        "6",
        "7",
        "5"
      ],
      "correctAnswer": 0,
      "expectedOutput": "6",
      "hint": "1 から 6 までは、何回くり返す？",
      "explanation": "6回くり返すから range(6)。i は 0〜5 で、1 たして 1〜6 が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、3の段（3 × 1 = 3 から 3 × 9 = 27）を出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "3 × 1 = 3\n3 × 2 = 6\n3 × 3 = 9\n3 × 4 = 12\n3 × 5 = 15\n3 × 6 = 18\n3 × 7 = 21\n3 × 8 = 24\n3 × 9 = 27",
      "correctCode": "for i in range(9):\n    print(\"3 ×\", i + 1, \"=\", 3 * (i + 1))",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print(\"3 ×\", i + 1, \"=\", 3 * i + 1)",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "for i in range(10):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b2",
          "text": "print(\"3 ×\", i + 1, \"=\", 3 * (i + 1))",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b3",
          "text": "for i in range(9):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "ind4",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "3 * (i + 1)"
          ],
          "message": "かけ算の i + 1 は かっこで かこもう！"
        }
      ]
    }
  ],
  "31-33": [
    {
      "id": 1,
      "type": "quiz",
      "title": "箱の名前が k でも",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "for k in range(3):\n    print(k)",
      "choices": [
        "k・k・k",
        "0・1・2",
        "エラーになる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "0・1・2",
      "hint": "for のうしろの名前は、for が作る箱の名前だよ",
      "explanation": "for のうしろの名前は、for が作る箱の名前。i でなくても、0・1・2 が順に入るよ。かぎかっこがないから、k という文字は出ないよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "リストを1つずつ",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "iro = [\"あか\", \"あお\", \"きいろ\"]\nfor kore in iro:\n    print(kore)",
      "choices": [
        "0・1・2",
        "['あか', 'あお', 'きいろ'] が3回",
        "あか・あお・きいろ"
      ],
      "correctAnswer": 2,
      "expectedOutput": "あか・あお・きいろ",
      "hint": "in のうしろは、リストだね",
      "explanation": "in のうしろがリストだから、中身が前から1つずつ kore に入るよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "リストが3回出た！",
      "description": "[72, 95, 88] が3回出た。1つずつ出すには、どう直す？",
      "codeToRead": "tensu = [72, 95, 88]\nfor ten in tensu:\n    print(tensu)",
      "choices": [
        "print(ten) にする",
        "print(tensu[0]) にする",
        "range(tensu) にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "print(ten) にする",
      "hint": "1つずつ入るのは、どの名前の箱かな？",
      "explanation": "tensu はリストぜんぶ。1つずつ入るのは、for のうしろに書いた箱の ten だよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "1文字ずつ出た！",
      "description": "i・r・o と1文字ずつ出た。リストの中身を出すには、どう直す？",
      "codeToRead": "iro = [\"あか\", \"あお\", \"きいろ\"]\nfor kore in \"iro\":\n    print(kore)",
      "choices": [
        "iro をかくかっこでかこむ",
        "かぎかっこを消す",
        "print の中を \"iro\" にする"
      ],
      "correctAnswer": 1,
      "expectedOutput": "かぎかっこを消す",
      "hint": "かぎかっこでかこむと、何になるかな？",
      "explanation": "かぎかっこでかこむと、ただの文字になるよ（ステップ4）。リストの名前は、かこまないで書こう。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、「35 回」「42 回」「28 回」「50 回」を出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "35 回\n42 回\n28 回\n50 回",
      "correctCode": "kaisu = [35, 42, 28, 50]\nfor kai in kaisu:\n    print(kai, \"回\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "for kai in range(kaisu):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "print(kai, \"回\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b2",
          "text": "kaisu = [35, 42, 28, 50]",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": "print(kaisu, \"回\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b4",
          "text": "for kai in kaisu:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "ind5",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl6",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "in kaisu:",
            "print(kai,"
          ],
          "message": "in の うしろは リストの 名前・print の 中は 箱の 名前！"
        }
      ]
    }
  ],
  "31-34": [
    {
      "id": 1,
      "type": "quiz",
      "title": "for の中に for",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "for a in [1, 2]:\n    for b in [\"あ\", \"い\"]:\n        print(a, b)",
      "choices": [
        "1 あ・2 い",
        "1 あ・2 あ・1 い・2 い",
        "1 あ・1 い・2 あ・2 い"
      ],
      "correctAnswer": 2,
      "expectedOutput": "1 あ・1 い・2 あ・2 い",
      "hint": "1つめの a に 1 が入ったとき、2つめの for は何回まわる？",
      "explanation": "1つめの a に 1 が入ると、2つめの b に「あ」「い」がぜんぶ入るよ。そのあと a に 2 が入って、また「あ」「い」。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "★ は何こ？",
      "description": "このコードを実行すると、★ は何こ出る？",
      "codeToRead": "for a in range(3):\n    for b in range(4):\n        print(\"★\")",
      "choices": [
        "7こ",
        "12こ",
        "4こ"
      ],
      "correctAnswer": 1,
      "expectedOutput": "12こ",
      "hint": "1つめの for が1回まわるたびに、2つめの for は何回まわる？",
      "explanation": "1つめの for が3回、そのたびに2つめの for が4回。3 × 4 で 12こだよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "IndentationError が出た！",
      "description": "実行したら IndentationError（インデンテーションエラー）が出た。どう直す？",
      "codeToRead": "for dan in [1, 2]:\n    for i in range(9):\n    print(dan, \"×\", i + 1, \"=\", dan * (i + 1))",
      "choices": [
        "print の行を、もう1つ字下げする",
        "for i の行の字下げを消す",
        "print の行の字下げを消す"
      ],
      "correctAnswer": 0,
      "expectedOutput": "print の行を、もう1つ字下げする",
      "hint": "print は、どの for の中に入れたいのかな？",
      "explanation": "print が2つめの for と同じはしにそろうと、2つめの for の中がからっぽになるよ。print は字下げを2つにしよう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "同じ組み合わせしか出ない！",
      "description": "「グー と グー」「チョキ と チョキ」「パー と パー」しか出ない。ぜんぶの組み合わせを出すには、どう直す？",
      "codeToRead": "te = [\"グー\", \"チョキ\", \"パー\"]\nfor a in te:\n    for a in te:\n        print(a, \"と\", a)",
      "choices": [
        "te のリストを2つ作る",
        "2つめの箱を b にして、print(a, \"と\", b) にする",
        "print を2つにする"
      ],
      "correctAnswer": 1,
      "expectedOutput": "2つめの箱を b にして、print(a, \"と\", b) にする",
      "hint": "2つの for の箱の名前を見てみよう",
      "explanation": "2つの for の箱が同じ名前だと、2つめの for が、1つめの箱の中身をかきかえてしまうよ。箱の名前は、べつべつにしよう。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、「赤 1」「赤 2」「青 1」「青 2」を出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "赤 1\n赤 2\n青 1\n青 2",
      "correctCode": "for x in [\"赤\", \"青\"]:\n    for y in range(2):\n        print(x, y + 1)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print(x, y + 1)",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "for x in range(2):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b2",
          "text": "for y in range(2):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b3",
          "text": "print(x, y)",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b4",
          "text": "for x in [\"赤\", \"青\"]:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "ind5",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl6",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "        print(x, y + 1)"
          ],
          "message": "2つめの for の 中は 字下げ 2つ！"
        }
      ]
    }
  ],
  "31-35": [
    {
      "id": 1,
      "type": "quiz",
      "title": "奇数のときだけ",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "for i in range(6):\n    if i % 2 == 1:\n        print(i)",
      "choices": [
        "0・2・4",
        "1・3・5",
        "0・1・2・3・4・5"
      ],
      "correctAnswer": 1,
      "expectedOutput": "1・3・5",
      "hint": "2でわったあまりが 1 になるのは、どの数？",
      "explanation": "i に 0〜5 が1つずつ入って、そのたびに if が調べるよ。2でわったあまりが 1 の回だけ print が動くから、1・3・5。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "a と b",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "for i in range(4):\n    print(\"a\")\n    if i % 2 == 0:\n        print(\"b\")",
      "choices": [
        "a・a・a・a・b・b",
        "a・b・a・b・a・b・a・b",
        "a・b・a・a・b・a"
      ],
      "correctAnswer": 2,
      "expectedOutput": "a・b・a・a・b・a",
      "hint": "字下げ1つの print と、字下げ2つの print。それぞれ、どの中かな？",
      "explanation": "字下げ1つの print(\"a\") は for の中なので毎回。字下げ2つの print(\"b\") は if の中なので、i が 0 と 2 のときだけ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "SyntaxError が出た！",
      "description": "実行したら SyntaxError（Maybe you meant '=='）が出た。どう直す？",
      "codeToRead": "for i in range(10):\n    if i % 2 = 0:\n        print(i)",
      "choices": [
        "0 を \"0\" にする",
        "= を2つ（==）にする",
        "コロンを消す"
      ],
      "correctAnswer": 1,
      "expectedOutput": "= を2つ（==）にする",
      "hint": "くらべるときの記号は？（ステップ17）",
      "explanation": "= 1つは、箱に入れるときの記号。くらべるときは == だよ（ステップ17）。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "奇数が1つしか出ない！",
      "description": "「0 は偶数」「2 は偶数」「4 は偶数」「5 は奇数」しか出ない。0 から 5 まで、ぜんぶ出すには、どう直す？",
      "codeToRead": "for i in range(6):\n    if i % 2 == 0:\n        print(i, \"は偶数\")\nelse:\n    print(i, \"は奇数\")",
      "choices": [
        "else を消す",
        "if の行の字下げを消す",
        "else を if と はしをそろえて、下の print も もう1つ字下げする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "else を if と はしをそろえて、下の print も もう1つ字下げする",
      "hint": "else は、どの行と はしをそろえるのかな？",
      "explanation": "else は if と はしをそろえるよ（字下げ1つ）。for と同じはしにあると、if のなかまではなくなってしまうんだ。中の print は字下げ2つ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、「1」「3」「5」を出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "1\n3\n5",
      "correctCode": "for i in range(6):\n    if i % 2 == 1:\n        print(i)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print(i)",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "if i % 2 = 1:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b2",
          "text": "for i in range(6):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b3",
          "text": "if i % 2 == 0:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b4",
          "text": "if i % 2 == 1:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "ind5",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl6",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "        print(i)"
          ],
          "message": "if の 中は 字下げ 2つ！"
        },
        {
          "requires": [
            "== 1"
          ],
          "message": "奇数は あまり 1！ くらべる ときは =="
        }
      ]
    }
  ],
  "31-36": [
    {
      "id": 1,
      "type": "quiz",
      "title": "print が上の break",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "for i in range(5):\n    print(i)\n    if i == 2:\n        break",
      "choices": [
        "0・1",
        "0・1・2",
        "0・1・2・3・4"
      ],
      "correctAnswer": 1,
      "expectedOutput": "0・1・2",
      "hint": "print と break、どちらが上にあるかな？",
      "explanation": "print が break より上にあるので、i が 2 の回は、2 を出してから ぬけ出すよ。のこりの 3・4 の回は、もうない。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "continue",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "for i in range(5):\n    if i == 2:\n        continue\n    print(i)",
      "choices": [
        "0・1",
        "2",
        "0・1・3・4"
      ],
      "correctAnswer": 2,
      "expectedOutput": "0・1・3・4",
      "hint": "continue は、くり返しぜんぶ？ その回だけ？",
      "explanation": "i が 2 の回だけ、continue で おしまい。下の print まで行かずに、つぎの回（3）へ。くり返しは つづくよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "SyntaxError が出た！",
      "description": "実行したら SyntaxError（'break' outside loop）が出た。どう直す？",
      "codeToRead": "for i in range(10):\n    print(i)\nif i == 3:\n    break",
      "choices": [
        "if と break の行を、もう1つずつ字下げして for の中に入れる",
        "break を continue にする",
        "if の行を消す"
      ],
      "correctAnswer": 0,
      "expectedOutput": "if と break の行を、もう1つずつ字下げして for の中に入れる",
      "hint": "outside は「外」、loop は「くり返し」。break は どこで使える？",
      "explanation": "break と continue は、くり返し（for）の中でしか使えないよ。for の外にあると、ぬけ出すくり返しがない。for の中に入れると 0・1・2・3 が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "5 から先が出ない！",
      "description": "「5 だけ 出さないで、0〜9 を出したい」のに、0・1・2・3・4 しか出ない。どう直す？",
      "codeToRead": "for i in range(10):\n    if i == 5:\n        break\n    print(i)",
      "choices": [
        "== を != にする",
        "break を continue にする",
        "print を if の上にする"
      ],
      "correctAnswer": 1,
      "expectedOutput": "break を continue にする",
      "hint": "くり返しぜんぶ おしまい？ その回だけ おしまい？",
      "explanation": "break は、くり返しから ぬけ出すので、5 から先が ぜんぶ出ない。その回だけ おしまいにするのは continue だよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、「0」「1」「3」「おわり！」を出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "0\n1\n3\nおわり！",
      "correctCode": "for i in range(4):\n    if i == 2:\n        continue\n    print(i)\nprint(\"おわり！\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print(i)",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "break",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b2",
          "text": "for i in range(4):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b3",
          "text": "print(\"おわり！\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b4",
          "text": "if i == 2:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b5",
          "text": "continue",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl7",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "continue"
          ],
          "message": "その 回だけ おしまいは continue！"
        },
        {
          "requires": [
            "\nprint(\"おわり！\")"
          ],
          "message": "おわり！は for の 外！ 字下げ なし"
        }
      ]
    }
  ],
  "31-37": [
    {
      "id": 1,
      "type": "quiz",
      "title": "3 以下の あいだ",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "n = 1\nwhile n <= 3:\n    print(n)\n    n = n + 1",
      "choices": [
        "2・3・4",
        "1・2・3",
        "1・2・3・4"
      ],
      "correctAnswer": 1,
      "expectedOutput": "1・2・3",
      "hint": "n が 4 になったら、条件の「3 以下」に 合う？",
      "explanation": "n は 1・2・3 と ふえて、出してから 1 たす。n が 4 になると、条件の「3 以下」に合わなくなって、おしまい。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "さいしょから合わない",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "n = 10\nwhile n < 5:\n    print(n)\n    n = n + 1\nprint(\"おわり\")",
      "choices": [
        "10・おわり",
        "ずっと止まらない",
        "おわり"
      ],
      "correctAnswer": 2,
      "expectedOutput": "おわり",
      "hint": "n は 10。さいしょの「n は 5 より小さい？」に 合う？",
      "explanation": "さいしょから条件が合わないので、while の中は1回も動かない。while の外の print だけが動くよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "止まらない！",
      "description": "実行したら、1 がずっと出て止まらない。どう直す？",
      "codeToRead": "n = 1\nwhile n <= 5:\n    print(n)\nn = n + 1",
      "choices": [
        "n = n + 1 を字下げして、while の中に入れる",
        "<= を < にする",
        "print を while の外に出す"
      ],
      "correctAnswer": 0,
      "expectedOutput": "n = n + 1 を字下げして、while の中に入れる",
      "hint": "くり返しの中で、n は かわっている？",
      "explanation": "n = n + 1 が while の外にあると、くり返しの中で n は 1 のまま。条件がずっと合うんだ。中に入れると 1・2・3・4・5 が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "ちがうよ が止まらない！",
      "description": "「ひらけ」と入れると、ちがうよ がずっと出て止まらない。どう直す？",
      "codeToRead": "word = input(\"あいことばは？\")\nwhile word != \"ひらけごま\":\n    print(\"ちがうよ\")\nprint(\"とびらがひらいた\")",
      "choices": [
        "while を if にする",
        "while の中に word = input(\"あいことばは？\") を足す",
        "!= を == にする"
      ],
      "correctAnswer": 1,
      "expectedOutput": "while の中に word = input(\"あいことばは？\") を足す",
      "hint": "while の中で、word は かわっている？",
      "explanation": "while の中で word がかわらないと、ずっと「ひらけ」のまま。中で聞き直すと、ひらけごま が入ったときに止まるよ。（if にすると止まるけれど、1回しか聞かない。）",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、「3」「2」「1」「はっしゃ！」を出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "3\n2\n1\nはっしゃ！",
      "correctCode": "n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint(\"はっしゃ！\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print(n)",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "while n >= 0:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b2",
          "text": "n = n - 1",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": "print(\"はっしゃ！\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b4",
          "text": "n = 3",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b5",
          "text": "while n > 0:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl7",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "while n > 0:"
          ],
          "message": "0 に なったら おしまい！ 0 は 出さないよ"
        },
        {
          "requires": [
            "\nprint(\"はっしゃ！\")"
          ],
          "message": "はっしゃは while の 外！ 字下げ なし"
        }
      ]
    }
  ],
  "31-38": [
    {
      "id": 1,
      "type": "quiz",
      "title": "どれで かち？",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "jibun = \"チョキ\"\ncom = \"パー\"\nif jibun == \"グー\" and com == \"チョキ\":\n    print(\"あなたのかち！\")\nelif jibun == \"チョキ\" and com == \"パー\":\n    print(\"あなたのかち！\")\nelif jibun == \"パー\" and com == \"グー\":\n    print(\"あなたのかち！\")\nelse:\n    print(\"あなたのまけ\")",
      "choices": [
        "あなたのまけ",
        "あなたのかち！",
        "何も出ない"
      ],
      "correctAnswer": 1,
      "expectedOutput": "あなたのかち！",
      "hint": "上から順に調べよう。jibun は チョキ、com は パー。両方の条件が合うのは どの行？",
      "explanation": "上から順に調べて、2つめの「jibun == \"チョキ\" and com == \"パー\"」で、両方の条件が合う。だから あなたのかち！",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "and は 両方",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "jibun = \"グー\"\ncom = \"パー\"\nif jibun == \"グー\" and com == \"チョキ\":\n    print(\"かち\")\nelse:\n    print(\"まけ\")",
      "choices": [
        "かち",
        "何も出ない",
        "まけ"
      ],
      "correctAnswer": 2,
      "expectedOutput": "まけ",
      "hint": "jibun は グー。com は チョキ？",
      "explanation": "jibun は グー で合うけど、com は チョキ ではない。and は、両方の条件が合ったときだけ合うので、else の まけ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "パーなのに かち！",
      "description": "グー と パー なのに「かち」が出た。どう直す？",
      "codeToRead": "jibun = \"グー\"\ncom = \"パー\"\nif jibun == \"グー\" and \"チョキ\":\n    print(\"かち\")\nelse:\n    print(\"まけ\")",
      "choices": [
        "and の右を com == \"チョキ\" にする",
        "and を or にする",
        "\"チョキ\" を消す"
      ],
      "correctAnswer": 0,
      "expectedOutput": "and の右を com == \"チョキ\" にする",
      "hint": "and の右は、なにと くらべている？",
      "explanation": "and の右にも、なにとくらべるかを書く（ステップ19）。com == \"チョキ\" にすると、グー と パー では まけ が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "スペースが全角",
      "description": "実行すると、アプリが「3行目の 空白（スペース） が全角になっているよ」と知らせた（赤い点線の所）。どう直す？",
      "codeToRead": "jibun = \"グー\"\ncom = \"チョキ\"\nif jibun == \"グー\"　and com == \"チョキ\":\n    print(\"あなたのかち！\")",
      "choices": [
        "and を大文字にする",
        "全角のスペースを消して、半角のスペースを打つ",
        "かっこでかこむ"
      ],
      "correctAnswer": 1,
      "expectedOutput": "全角のスペースを消して、半角のスペースを打つ",
      "hint": "全角のスペースは、見た目は にているけど 使えないよ",
      "explanation": "かぎかっこの中は全角でいいけど、外のスペースは半角。かぎかっこを とじたら、半角のまま スペースを打とう。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、「あいこ」「コンピュータは パー」を出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "あいこ\nコンピュータは パー",
      "correctCode": "jibun = \"グー\"\ncom = \"グー\"\nwhile jibun == com:\n    print(\"あいこ\")\n    com = \"パー\"\nprint(\"コンピュータは\", com)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print(\"あいこ\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "while jibun != com:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b2",
          "text": "com = \"パー\"",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": "jibun = \"グー\"",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b4",
          "text": "print(\"コンピュータは\", com)",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b5",
          "text": "while jibun == com:",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b6",
          "text": "jibun = \"パー\"",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b7",
          "text": "com = \"グー\"",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "ind8",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl9",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "while jibun == com:"
          ],
          "message": "あいこの あいだ くり返す！ あいこは 同じ だから ==（イコール 2つ）"
        },
        {
          "requires": [
            "\n    com = \"パー\""
          ],
          "message": "中で コンピュータの 手を かえる！ 字下げして while の 中へ"
        }
      ]
    }
  ],
  "31-39": [
    {
      "id": 1,
      "type": "quiz",
      "title": "for の中で ふやす",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "kachi = 0\nfor i in range(3):\n    kachi = kachi + 1\nprint(kachi)",
      "choices": [
        "3",
        "1",
        "0"
      ],
      "correctAnswer": 0,
      "expectedOutput": "3",
      "hint": "for の中の行は 何回 動く？ print は for の中？ 外？",
      "explanation": "for の中の kachi = kachi + 1 は3回動くので、0 → 1 → 2 → 3。print は for の外なので、3回 おわってから1回だけ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "グー の ときだけ",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "te = [\"グー\", \"パー\", \"グー\"]\nkachi = 0\nfor x in te:\n    if x == \"グー\":\n        kachi = kachi + 1\nprint(kachi)",
      "choices": [
        "2",
        "3",
        "1"
      ],
      "correctAnswer": 0,
      "expectedOutput": "2",
      "hint": "x には、リストの中身が1つずつ入るよ。条件が合うのは 何回？",
      "explanation": "x が グー のときだけ条件が合って ふえる（ステップ33・35 の形）。グー は2つなので 2。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "3 に したいのに 1",
      "description": "3 を出したいのに、1 が出た。どう直す？",
      "codeToRead": "for i in range(3):\n    kachi = 0\n    kachi = kachi + 1\nprint(kachi)",
      "choices": [
        "kachi = 0 を for の上（左はし）に出す",
        "range(3) を range(1) にする",
        "print を字下げする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "kachi = 0 を for の上（左はし）に出す",
      "hint": "for の中の行は、毎回 動くよ。kachi = 0 も？",
      "explanation": "for の中の kachi = 0 は毎回動いて、0 にもどる。for の上に出すと、はじめに1回だけ動いて 3 になるよ。print を字下げすると 1 が3回出る。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "字下げを わすれた",
      "description": "実行すると「3行目の行のはじめに、半角スペース4つ（字下げ）が必要だよ」と出た。どう直す？",
      "codeToRead": "kachi = 0\nfor i in range(3):\nkachi = kachi + 1\nprint(kachi)",
      "choices": [
        "kachi = kachi + 1 の行を字下げする",
        "for の行を消す",
        "コロンを消す"
      ],
      "correctAnswer": 0,
      "expectedOutput": "kachi = kachi + 1 の行を字下げする",
      "hint": "for の中に入れる行は、どう書く？",
      "explanation": "for の中に入れる行は字下げ（ステップ30）。kachi = kachi + 1 を字下げすると、3 が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "title": "行をならべかえよう",
      "description": "行のブロックを正しい順にならべて、「1 回目」「2 回目」「3 回目」「かったのは 3 回」を出そう！（字下げのブロックも使うよ）",
      "expectedOutput": "1 回目\n2 回目\n3 回目\nかったのは 3 回",
      "correctCode": "kachi = 0\nfor i in range(3):\n    print(i + 1, \"回目\")\n    kachi = kachi + 1\nprint(\"かったのは\", kachi, \"回\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "kachi = kachi + 1",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b1",
          "text": "print(i, \"回目\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b2",
          "text": "kachi = 0",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": "print(\"かったのは\", kachi, \"回\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b4",
          "text": "kachi + 1",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b5",
          "text": "for i in range(3):",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b6",
          "text": "kachi = 1",
          "type": "variable",
          "color": "bg-green-200"
        },
        {
          "id": "b7",
          "text": "print(i + 1, \"回目\")",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "ind8",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "nl9",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "kachi = 0\nfor i in range(3):"
          ],
          "message": "箱を作るのは for の上！ kachi = 0 は for の すぐ上（左はし）"
        },
        {
          "requires": [
            "\n    kachi = kachi + 1"
          ],
          "message": "数えるのは for の中！ kachi = kachi + 1 を 字下げして for の中へ"
        },
        {
          "requires": [
            "\nprint(\"かったのは\", kachi, \"回\")"
          ],
          "message": "出すのは いちばん下（for の外）！ print は 字下げしない"
        }
      ]
    }
  ],
  "31-40": [
    {
      "id": 1,
      "type": "quiz",
      "title": "2回呼ぶと",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "def hello():\n    print(\"こんにちは\")\nhello()\nhello()",
      "choices": [
        "こんにちは",
        "こんにちは・こんにちは",
        "何も出ない"
      ],
      "correctAnswer": 1,
      "expectedOutput": "こんにちは・こんにちは",
      "hint": "hello() は何回書いてある？",
      "explanation": "呼び出した2回だけ動くので、2行出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "作っただけだと",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "def hello():\n    print(\"こんにちは\")",
      "choices": [
        "何も出ない",
        "こんにちは",
        "エラーになる"
      ],
      "correctAnswer": 0,
      "expectedOutput": "何も出ない",
      "hint": "関数は、作っただけで動くかな？",
      "explanation": "def で作っただけでは動かない。hello() で呼び出したときに動くよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "まちがいを直そう",
      "description": "「やあ」と出したいのに、何も出ない。どう直す？",
      "codeToRead": "def hello():\n    print(\"やあ\")\nhello",
      "choices": [
        "def を消す",
        "print を2回書く",
        "hello を hello() にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "hello を hello() にする",
      "hint": "呼び出すときに、何か足りないね。",
      "explanation": "関数を動かすには、かっこをつけて hello() と書くよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "関数を作って呼ぶ",
      "description": "「おはよう」と出す関数 aisatsu を作って、呼び出そう！",
      "expectedOutput": "おはよう",
      "correctCode": "def aisatsu():\n    print(\"おはよう\")\naisatsu()",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "def",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "aisatsu",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b3",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl5",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind6",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b8",
          "text": "\"おはよう\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b9",
          "text": "return",
          "type": "keyword",
          "color": "bg-blue-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "\naisatsu()"
          ],
          "message": "作っただけでは動かないよ。さいごに aisatsu() で呼び出そう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "for で3回呼ぶ",
      "description": "for を使って、hello を3回呼び出そう！",
      "expectedOutput": "こんにちは\nこんにちは\nこんにちは",
      "correctCode": "for i in range(3):\n    hello()",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "for",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "i",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "in",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b3",
          "text": "range",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b4",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": "3",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind9",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b10",
          "text": "hello",
          "type": "variable",
          "color": "bg-sky-200"
        }
      ],
      "prefixCode": "def hello():\n    print(\"こんにちは\")",
      "rules": [
        {
          "requires": [
            "hello()"
          ],
          "message": "呼び出すときは hello() とかっこをつけよう！"
        }
      ]
    }
  ],
  "31-41": [
    {
      "id": 1,
      "type": "quiz",
      "title": "文字をわたす",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "def yobu(namae):\n    print(namae + \"ちゃん、あそぼう\")\nyobu(\"みく\")",
      "choices": [
        "namaeちゃん、あそぼう",
        "みくちゃん、あそぼう",
        "エラーになる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "みくちゃん、あそぼう",
      "hint": "namae の箱には、何が入るかな？",
      "explanation": "yobu(\"みく\") で、namae の箱に「みく」が入る。namae は \" \" でかこんでいないので、中身の みく が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "2回呼ぶと",
      "description": "このコードを実行すると、何が出る？（出る行を「・」でならべたよ）",
      "codeToRead": "def hata(kazu):\n    print(\"▲\" * kazu)\nhata(2)\nhata(4)",
      "choices": [
        "▲▲・▲▲▲▲",
        "▲▲▲▲▲▲",
        "▲2・▲4"
      ],
      "correctAnswer": 0,
      "expectedOutput": "▲▲・▲▲▲▲",
      "hint": "kazu に入る数は、1回目と2回目でちがうね。",
      "explanation": "1回目は kazu に 2、2回目は 4 が入る。わたす数で、出る ▲ の数がかわるよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「TypeError: aizu() missing 1 required positional argument: 'kotoba'」と出た。どう直す？",
      "codeToRead": "def aizu(kotoba):\n    print(kotoba + \"！\")\naizu()",
      "choices": [
        "kotoba を \"kotoba\" にする",
        "print を2回書く",
        "aizu() を aizu(\"よーい\") のように、かっこの中にわたすものを書く"
      ],
      "correctAnswer": 2,
      "expectedOutput": "aizu() を aizu(\"よーい\") のように、かっこの中にわたすものを書く",
      "hint": "def のかっこには、kotoba という箱があるね。",
      "explanation": "def のかっこに箱があるときは、呼び出すときにも、かっこの中にわたすもの（引数）を書くよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "文字をわたして呼ぶ",
      "description": "youkoso はもう作ってあるよ。ゆうと をわたして呼び出し、「ゆうとさん、ようこそ」と出そう！",
      "expectedOutput": "ゆうとさん、ようこそ",
      "correctCode": "youkoso(\"ゆうと\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "youkoso",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "\"ゆうと\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b3",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": "\"namae\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "def youkoso(namae):\n    print(namae + \"さん、ようこそ\")",
      "rules": [
        {
          "forbids": [
            "\"namae\""
          ],
          "message": "わたすのは箱の名前ではなく、箱に入れる文字だよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "数をわたして かいだん",
      "description": "kaidan はもう作ってあるよ。1・2・3 の じゅんにわたして、■ のかいだんを作ろう！",
      "expectedOutput": "■\n■■\n■■■",
      "correctCode": "kaidan(1)\nkaidan(2)\nkaidan(3)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "kaidan",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "1",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b3",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "nl4",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b5",
          "text": "2",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b6",
          "text": "3",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b7",
          "text": "\"3\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "def kaidan(dan):\n    print(\"■\" * dan)",
      "rules": [
        {
          "forbids": [
            "\"3\""
          ],
          "message": "数は \" \" でかこまないで、そのままわたそう！"
        }
      ]
    }
  ],
  "31-42": [
    {
      "id": 1,
      "type": "quiz",
      "title": "消費税",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "def shohizei(kingaku):\n    return kingaku * 0.1\nprint(shohizei(500))",
      "choices": [
        "500",
        "50.0",
        "5000"
      ],
      "correctAnswer": 1,
      "expectedOutput": "50.0",
      "hint": "500 × 0.1 はいくつ？",
      "explanation": "引数の kingaku に 500 が入り、500 × 0.1 = 50.0 が戻ってくるよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "引数で名前をわたす",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "def hello2(name):\n    print(name + \"さん、こんにちは\")\nhello2(\"ひかり\")",
      "choices": [
        "ひかりさん、こんにちは",
        "nameさん、こんにちは",
        "エラーになる"
      ],
      "correctAnswer": 0,
      "expectedOutput": "ひかりさん、こんにちは",
      "hint": "name には何が入るかな？",
      "explanation": "hello2(\"ひかり\") で、name に「ひかり」が入るよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "まちがいを直そう",
      "description": "10 を出したいのに「None」が出た。どう直す？",
      "codeToRead": "def baisu(kazu):\n    kekka = kazu * 2\nprint(baisu(5))",
      "choices": [
        "print を消す",
        "kazu を 2 にする",
        "kekka のあとに return kekka を足す"
      ],
      "correctAnswer": 2,
      "expectedOutput": "kekka のあとに return kekka を足す",
      "hint": "関数の答えを外にわたすには？",
      "explanation": "return がないと、関数は答えを返さず None になる。return kekka を足そう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "引数のある関数",
      "description": "name を受け取って「〇〇さん、ようこそ」と出す関数 welcome を作り、welcome(\"いちか\") で呼ぼう！",
      "expectedOutput": "いちかさん、ようこそ",
      "correctCode": "def welcome(name):\n    print(name + \"さん、ようこそ\")\nwelcome(\"いちか\")",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "def",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "welcome",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b3",
          "text": "name",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b4",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl6",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind7",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b8",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b9",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b10",
          "text": "\"さん、ようこそ\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b11",
          "text": "\"いちか\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b12",
          "text": "\"name\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "rules": [
        {
          "forbids": [
            "\"name\""
          ],
          "message": "\" \" でかこむと、引数の中身ではなく文字の name になるよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "関数を使う",
      "description": "shohizei を使って、1000円の消費税を表示しよう！",
      "expectedOutput": "100.0",
      "correctCode": "print(shohizei(1000))",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "shohizei",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "1000",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b4",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b5",
          "text": "kingaku",
          "type": "variable",
          "color": "bg-sky-200"
        }
      ],
      "prefixCode": "def shohizei(kingaku):\n    return kingaku * 0.1",
      "rules": [
        {
          "requires": [
            "shohizei(1000)"
          ],
          "message": "shohizei( ) のカッコに 1000 をわたそう！"
        }
      ]
    }
  ],
  "31-43": [
    {
      "id": 1,
      "type": "quiz",
      "title": "面積の関数",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "def menseki(tate, yoko):\n    return tate * yoko\nprint(menseki(6, 7))",
      "choices": [
        "13",
        "42",
        "67"
      ],
      "correctAnswer": 1,
      "expectedOutput": "42",
      "hint": "tate と yoko には何が入る？",
      "explanation": "tate に 6、yoko に 7。6 × 7 = 42 だよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "わたす順番",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "def hiku(a, b):\n    return a - b\nprint(hiku(3, 10))",
      "choices": [
        "-7",
        "7",
        "エラーになる"
      ],
      "correctAnswer": 0,
      "expectedOutput": "-7",
      "hint": "a と b に入るのは、どっちの数？",
      "explanation": "順番どおり a に 3、b に 10。3 - 10 = -7 だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "エラーを直そう",
      "description": "実行したら「TypeError: menseki() missing 1 required positional argument: 'yoko'」と出た。どう直す？",
      "codeToRead": "def menseki(tate, yoko):\n    return tate * yoko\nprint(menseki(4))",
      "choices": [
        "return を print にする",
        "def を消す",
        "menseki(4) を menseki(4, 5) のように2つわたす"
      ],
      "correctAnswer": 2,
      "expectedOutput": "menseki(4) を menseki(4, 5) のように2つわたす",
      "hint": "引数はいくつ必要かな？",
      "explanation": "menseki は tate と yoko の2つを受け取る。カンマで区切って2つわたそう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "たし算の関数",
      "description": "a と b を受け取って足した答えを返す関数 tasu を作り、tasu(2, 3) を表示しよう！",
      "expectedOutput": "5",
      "correctCode": "def tasu(a, b):\n    return a + b\nprint(tasu(2, 3))",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "def",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "tasu",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b3",
          "text": "a",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b4",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b5",
          "text": "b",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind9",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b10",
          "text": "return",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b11",
          "text": "+",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b12",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b13",
          "text": "2",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b14",
          "text": "3",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b15",
          "text": "*",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "return "
          ],
          "message": "関数の答えは return で返そう！"
        }
      ]
    },
    {
      "id": 5,
      "title": "面積を表示",
      "description": "menseki を使って、たて 12・よこ 8 の面積を表示しよう！",
      "expectedOutput": "96",
      "correctCode": "print(menseki(12, 8))",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b1",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b2",
          "text": "menseki",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "12",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b4",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b5",
          "text": "8",
          "type": "number",
          "color": "bg-yellow-100"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": "×",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "prefixCode": "def menseki(tate, yoko):\n    return tate * yoko",
      "rules": [
        {
          "requires": [
            "menseki(12, 8)"
          ],
          "message": "たて・よこの順に、カンマで区切ってわたそう！"
        }
      ]
    }
  ],
  "31-45": [
    {
      "id": 1,
      "type": "quiz",
      "title": "judge の結果①",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "def judge(you, com):\n    if you == com:\n        return \"あいこ\"\n    elif (you == \"グー\" and com == \"チョキ\") or (you == \"チョキ\" and com == \"パー\") or (you == \"パー\" and com == \"グー\"):\n        return \"あなたの勝ち！\"\n    else:\n        return \"あなたの負け…\"\nprint(judge(\"チョキ\", \"パー\"))",
      "choices": [
        "あいこ",
        "あなたの勝ち！",
        "あなたの負け…"
      ],
      "correctAnswer": 1,
      "expectedOutput": "あなたの勝ち！",
      "hint": "チョキとパーは、どちらが勝つ？",
      "explanation": "あなたがチョキ・コンピュータがパーなので、あなたの勝ち！",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "judge の結果②",
      "description": "このコードを実行すると、何が出る？",
      "codeToRead": "def judge(you, com):\n    if you == com:\n        return \"あいこ\"\n    elif (you == \"グー\" and com == \"チョキ\") or (you == \"チョキ\" and com == \"パー\") or (you == \"パー\" and com == \"グー\"):\n        return \"あなたの勝ち！\"\n    else:\n        return \"あなたの負け…\"\nprint(judge(\"グー\", \"パー\"))",
      "choices": [
        "あなたの負け…",
        "あいこ",
        "あなたの勝ち！"
      ],
      "correctAnswer": 0,
      "expectedOutput": "あなたの負け…",
      "hint": "グーとパーは、どちらが勝つ？",
      "explanation": "パーがグーに勝つので、あなたの負け…だよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "まちがいを直そう",
      "description": "result に「あいこ」を入れたいのに、None になった。どう直す？",
      "codeToRead": "def judge(you, com):\n    if you == com:\n        print(\"あいこ\")\nresult = judge(\"グー\", \"グー\")\nprint(result)",
      "choices": [
        "judge を Judge にする",
        "if を while にする",
        "print(\"あいこ\") を return \"あいこ\" にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "print(\"あいこ\") を return \"あいこ\" にする",
      "hint": "関数の答えを外にわたすのは？",
      "explanation": "print では result に何も入らず None になる。return で返そう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "title": "あいこを返す",
      "description": "同じ手なら「あいこ」を返す関数 judge を作り、judge(\"パー\", \"パー\") を表示しよう！",
      "expectedOutput": "あいこ",
      "correctCode": "def judge(you, com):\n    if you == com:\n        return \"あいこ\"\nprint(judge(\"パー\", \"パー\"))",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "def",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b1",
          "text": "judge",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b2",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b3",
          "text": "you",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b4",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b5",
          "text": "com",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b6",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b7",
          "text": ":",
          "type": "colon",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "ind9",
          "text": "    ",
          "type": "indent",
          "color": "bg-gray-200"
        },
        {
          "id": "b10",
          "text": "if",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b11",
          "text": "==",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b12",
          "text": "return",
          "type": "keyword",
          "color": "bg-blue-200"
        },
        {
          "id": "b13",
          "text": "\"あいこ\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b14",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b15",
          "text": "\"パー\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b16",
          "text": "=",
          "type": "operator",
          "color": "bg-orange-200"
        }
      ],
      "rules": [
        {
          "requires": [
            "return "
          ],
          "message": "関数の答えは return で返そう！"
        },
        {
          "requires": [
            "=="
          ],
          "message": "くらべるときは == だよ！"
        }
      ]
    },
    {
      "id": 5,
      "title": "judge を使う",
      "description": "judge で「グー」と「チョキ」の結果を result に入れて、表示しよう！",
      "expectedOutput": "あなたの勝ち！",
      "correctCode": "result = judge(\"グー\", \"チョキ\")\nprint(result)",
      "availableBlocks": [
        {
          "id": "b0",
          "text": "result",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b1",
          "text": "=",
          "type": "operator",
          "color": "bg-orange-200"
        },
        {
          "id": "b2",
          "text": "judge",
          "type": "variable",
          "color": "bg-sky-200"
        },
        {
          "id": "b3",
          "text": "(",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "b4",
          "text": "\"グー\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b5",
          "text": ",",
          "type": "separator",
          "color": "bg-purple-200"
        },
        {
          "id": "b6",
          "text": "\"チョキ\"",
          "type": "string",
          "color": "bg-green-200"
        },
        {
          "id": "b7",
          "text": ")",
          "type": "bracket",
          "color": "bg-gray-200"
        },
        {
          "id": "nl8",
          "text": "↵",
          "type": "newline",
          "color": "bg-pink-200"
        },
        {
          "id": "b9",
          "text": "print",
          "type": "function",
          "color": "bg-yellow-200"
        },
        {
          "id": "b10",
          "text": "\"result\"",
          "type": "string",
          "color": "bg-green-200"
        }
      ],
      "prefixCode": "def judge(you, com):\n    if you == com:\n        return \"あいこ\"\n    elif (you == \"グー\" and com == \"チョキ\") or (you == \"チョキ\" and com == \"パー\") or (you == \"パー\" and com == \"グー\"):\n        return \"あなたの勝ち！\"\n    else:\n        return \"あなたの負け…\"",
      "rules": [
        {
          "forbids": [
            "\"result\""
          ],
          "message": "\" \" でかこむと、箱の中身ではなく文字のまま出るよ！"
        }
      ]
    }
  ],
  "31-49": [
    {
      "id": 1,
      "type": "quiz",
      "title": "窓の大きさ",
      "description": "この窓の「たて」の大きさは？",
      "codeToRead": "root.geometry(\"300x200\")",
      "choices": [
        "300",
        "200",
        "500"
      ],
      "correctAnswer": 1,
      "expectedOutput": "200",
      "hint": "\"よこxたて\" の順で書くよ。",
      "explanation": "300 がよこ、200 がたての大きさだよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "窓に出すには",
      "description": "ラベルとボタンを作った。窓に出すには？",
      "codeToRead": "lbl = tk.Label(text=\"ラベル\")\nbtn = tk.Button(text=\"プッシュ\")",
      "choices": [
        "lbl.pack() と btn.pack() を書く",
        "print(lbl) と書く",
        "何もしなくても出る"
      ],
      "correctAnswer": 0,
      "expectedOutput": "lbl.pack() と btn.pack() を書く",
      "hint": "作っただけでは、窓にはならばないよ。",
      "explanation": ".pack() で窓にならべると表示されるよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "まちがいを直そう",
      "description": "実行しても、窓がすぐ消えてしまう。さいごに足りない1行は？",
      "codeToRead": "import tkinter as tk\nroot = tk.Tk()\nlbl = tk.Label(text=\"こんにちは\")\nlbl.pack()",
      "choices": [
        "root.title()",
        "lbl.config()",
        "tk.mainloop()"
      ],
      "correctAnswer": 2,
      "expectedOutput": "tk.mainloop()",
      "hint": "窓を出したままにする1行があったね。",
      "explanation": "さいごに tk.mainloop() を書くと、窓が開いたままになるよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "command=",
      "description": "このボタンを押すと、何が起きる？",
      "codeToRead": "btn = tk.Button(text=\"プッシュ\", command=change_label)",
      "choices": [
        "ボタンが消える",
        "change_label 関数が動く",
        "「プッシュ」と2回出る"
      ],
      "correctAnswer": 1,
      "expectedOutput": "change_label 関数が動く",
      "hint": "command= には、押したときに動く関数を書くよ。",
      "explanation": "ボタンを押すと、command= に書いた change_label が動くよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "type": "quiz",
      "title": "config",
      "description": "この行は、何をする？",
      "codeToRead": "lbl.config(text=\"こんにちは\")",
      "choices": [
        "ラベルの文字を「こんにちは」に書きかえる",
        "ボタンを作る",
        "窓の大きさを変える"
      ],
      "correctAnswer": 0,
      "expectedOutput": "ラベルの文字を「こんにちは」に書きかえる",
      "hint": "config は「設定を変える」だよ。",
      "explanation": "lbl.config(text=…) で、ラベルの文字を書きかえられるよ。",
      "availableBlocks": []
    }
  ],
  "31-50": [
    {
      "id": 1,
      "type": "quiz",
      "title": "title",
      "description": "この行で、どこの文字が変わる？",
      "codeToRead": "root.title(\"おみくじ\")",
      "choices": [
        "ラベルの文字",
        "ボタンの文字",
        "窓の上のタイトル"
      ],
      "correctAnswer": 2,
      "expectedOutput": "窓の上のタイトル",
      "hint": "title は「題名」だよ。",
      "explanation": "root.title( ) で、窓の上に出るタイトルが変わるよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "くじを引く",
      "description": "kekka に入るのは？",
      "codeToRead": "kuji = [\"大吉\", \"中吉\", \"小吉\", \"凶\"]\nkekka = random.choice(kuji)",
      "choices": [
        "いつも大吉",
        "4つのどれか1つ（毎回かわる）",
        "4つ全部"
      ],
      "correctAnswer": 1,
      "expectedOutput": "4つのどれか1つ（毎回かわる）",
      "hint": "choice は「えらぶ」だよ。",
      "explanation": "random.choice で、リストからランダムに1つえらぶよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "まちがいを直そう",
      "description": "ボタンを押しても、くじが引けない。どう直す？",
      "codeToRead": "btn = tk.Button(text=\"占う\", command=uranau())",
      "choices": [
        "uranau() を uranau にする（カッコをとる）",
        "text を command にする",
        "占う を \"占う\" にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "uranau() を uranau にする（カッコをとる）",
      "hint": "command= に書くのは、関数の名前だけだよ。",
      "explanation": "カッコをつけると、窓を作るときに1回動くだけ。command=uranau とカッコなしで書こう。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "書く場所",
      "description": "def uranau(): は、どこに書く？",
      "codeToRead": "def uranau():",
      "choices": [
        "tk.mainloop() の下",
        "どこでもよい",
        "btn を作る行より上"
      ],
      "correctAnswer": 2,
      "expectedOutput": "btn を作る行より上",
      "hint": "使う前に作っておく必要があるよ。",
      "explanation": "command=uranau で使うので、btn の行より上で作っておくよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "type": "quiz",
      "title": "ラベルに出るもの",
      "description": "ボタンを押したあと、ラベルに出るのは？",
      "codeToRead": "lbl.config(text=kekka)",
      "choices": [
        "kekka という文字",
        "引いたくじ（大吉など）",
        "今日のあなたの運勢は"
      ],
      "correctAnswer": 1,
      "expectedOutput": "引いたくじ（大吉など）",
      "hint": "kekka は \" \" でかこんでいないね。",
      "explanation": "kekka の中身（引いたくじ）が、ラベルに出るよ。",
      "availableBlocks": []
    }
  ],
  "31-51": [
    {
      "id": 1,
      "type": "quiz",
      "title": "PIL",
      "description": "この行は、何のため？",
      "codeToRead": "import PIL.Image",
      "choices": [
        "画像を使う道具（Pillow）を読みこむ",
        "窓を作る",
        "ファイルを消す"
      ],
      "correctAnswer": 0,
      "expectedOutput": "画像を使う道具（Pillow）を読みこむ",
      "hint": "PIL は画像の道具だったね。",
      "explanation": "Pillow（PIL）は、画像を開いたり加工したりする外部ライブラリだよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "ファイルをえらぶ",
      "description": "この行は、何をする？",
      "codeToRead": "fpath = fd.askopenfilename()",
      "choices": [
        "画像を白黒にする",
        "ボタンを作る",
        "ファイルをえらぶ画面を出して、えらんだ場所を fpath に入れる"
      ],
      "correctAnswer": 2,
      "expectedOutput": "ファイルをえらぶ画面を出して、えらんだ場所を fpath に入れる",
      "hint": "ask は「たずねる」、open は「開く」。",
      "explanation": "ファイルをえらぶ画面が出て、えらんだファイルの場所が fpath に入るよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "まちがいを直そう",
      "description": "ボタンは出るのに、えらんだ画像が窓に出ない。どう直す？",
      "codeToRead": "btn = tk.Button(text=\"ファイルを開く\", command=openFile)\nimageLabel = tk.Label()\nbtn.pack()",
      "choices": [
        "import random を足す",
        "imageLabel.pack() を足す",
        "btn.pack() を消す"
      ],
      "correctAnswer": 1,
      "expectedOutput": "imageLabel.pack() を足す",
      "hint": "作った部品は、窓にならべないと出ないよ。",
      "explanation": "imageLabel も .pack() で窓にならべると、画像が出るよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "resize",
      "description": "resize((300, 300)) は、何をする？",
      "codeToRead": "PIL.Image.open(path).resize((300, 300))",
      "choices": [
        "画像の大きさを よこ300・たて300 にする",
        "画像を300回出す",
        "画像を白黒にする"
      ],
      "correctAnswer": 0,
      "expectedOutput": "画像の大きさを よこ300・たて300 にする",
      "hint": "resize は「大きさを変える」だよ。",
      "explanation": "開いた画像を、よこ300・たて300 の大きさにするよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "type": "quiz",
      "title": "dispPhoto",
      "description": "openFile の中の dispPhoto(fpath) は、何をしている？",
      "codeToRead": "dispPhoto(fpath)",
      "choices": [
        "ファイルを消している",
        "窓を閉じている",
        "えらんだ画像を窓に出す関数を呼んでいる"
      ],
      "correctAnswer": 2,
      "expectedOutput": "えらんだ画像を窓に出す関数を呼んでいる",
      "hint": "dispPhoto は、自分で作った関数だったね。",
      "explanation": "えらんだファイルの場所をわたして、画像を窓に出しているよ。",
      "availableBlocks": []
    }
  ],
  "31-53": [
    {
      "id": 1,
      "type": "quiz",
      "title": "convert(\"L\")",
      "description": "convert(\"L\") をつけると？",
      "codeToRead": "PIL.Image.open(path).convert(\"L\")",
      "choices": [
        "モザイクの画像になる",
        "白黒の画像になる",
        "大きい画像になる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "白黒の画像になる",
      "hint": "L は白黒のモードだよ。",
      "explanation": "convert(\"L\") で、画像を白黒にできるよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "resize を2回",
      "description": "この書き方で、画像はどうなる？",
      "codeToRead": "PIL.Image.open(path).resize((32, 32)).resize((300, 300))",
      "choices": [
        "モザイクになる",
        "白黒になる",
        "何も変わらない"
      ],
      "correctAnswer": 0,
      "expectedOutput": "モザイクになる",
      "hint": "一度小さくしてから、大きくもどしているね。",
      "explanation": "小さくすると細かいところが消えるので、大きくもどすとモザイクになるよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "細かくするには",
      "description": "モザイクの四角を、もっと小さく（細かく）したい。どう直す？",
      "codeToRead": "PIL.Image.open(path).resize((32, 32)).resize((300, 300), resample=0)",
      "choices": [
        "32 を 16 にする",
        "300 を 30 にする",
        "32 を 64 にする"
      ],
      "correctAnswer": 2,
      "expectedOutput": "32 を 64 にする",
      "hint": "小さくするときの数を大きくすると、四角は…？",
      "explanation": "64 にすると、四角が小さく細かいモザイクになる。16 にすると、もっと大きな四角になるよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "resample=0",
      "description": "resample=0 をつけると？",
      "codeToRead": ".resize((300, 300), resample=0)",
      "choices": [
        "画像が消える",
        "四角がくっきりしたモザイクになる",
        "色がつく"
      ],
      "correctAnswer": 1,
      "expectedOutput": "四角がくっきりしたモザイクになる",
      "hint": "resample=0 は、ぼかさずに大きくするよ。",
      "explanation": "ぼかさずに大きくするので、四角がはっきりしたモザイクになるよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "type": "quiz",
      "title": "白黒のモザイク",
      "description": "白黒のモザイクにするには、どれ？",
      "codeToRead": "newImage = （どれ？）",
      "choices": [
        "PIL.Image.open(path).convert(\"L\").resize((32, 32)).resize((300, 300))",
        "PIL.Image.open(path).resize((300, 300))",
        "PIL.Image.open(path).convert(\"L\")"
      ],
      "correctAnswer": 0,
      "expectedOutput": "PIL.Image.open(path).convert(\"L\").resize((32, 32)).resize((300, 300))",
      "hint": "白黒にする部分と、小さくして大きくもどす部分の両方が要るよ。",
      "explanation": "convert(\"L\") で白黒にして、resize を2回でモザイクにするよ。",
      "availableBlocks": []
    }
  ],
  "31-54": [
    {
      "id": 1,
      "type": "quiz",
      "title": "押すと動く関数",
      "description": "このボタンを押すと動く関数は？",
      "codeToRead": "tk.Button(window, text=\"白黒\", command=to_gray)",
      "choices": [
        "to_mosaic",
        "open_image",
        "to_gray"
      ],
      "correctAnswer": 2,
      "expectedOutput": "to_gray",
      "hint": "command= のあとを見てみよう。",
      "explanation": "「白黒」ボタンを押すと、command= の to_gray が動くよ。",
      "availableBlocks": []
    },
    {
      "id": 2,
      "type": "quiz",
      "title": "// の数を変える",
      "description": "// 20 を // 10 に変えると？",
      "codeToRead": "small = original.resize((original.width // 20, original.height // 20))",
      "choices": [
        "モザイクの四角が大きくなる",
        "モザイクの四角が小さく（細かく）なる",
        "白黒になる"
      ],
      "correctAnswer": 1,
      "expectedOutput": "モザイクの四角が小さく（細かく）なる",
      "hint": "// 10 にすると、small は大きい？小さい？",
      "explanation": "// 10 だと小さくする度合いが弱くなり、四角が小さい細かいモザイクになるよ。",
      "availableBlocks": []
    },
    {
      "id": 3,
      "type": "quiz",
      "title": "しくみを読もう",
      "description": "画像を開く前に「白黒」を押しても、エラーにならないのはなぜ？",
      "codeToRead": "def to_gray():\n    if original is not None:\n        show(original.convert(\"L\"))",
      "choices": [
        "画像があるときだけ白黒にするから",
        "convert が何もしないから",
        "ボタンが押せないから"
      ],
      "correctAnswer": 0,
      "expectedOutput": "画像があるときだけ白黒にするから",
      "hint": "is not None は「からっぽではない」だよ。",
      "explanation": "original に画像が入っているときだけ動くので、開く前に押してもエラーにならないよ。",
      "availableBlocks": []
    },
    {
      "id": 4,
      "type": "quiz",
      "title": "side=tk.LEFT",
      "description": "ボタンの .pack( ) にこれをつけると？",
      "codeToRead": ".pack(side=tk.LEFT, expand=True)",
      "choices": [
        "ボタンをたてにならべる",
        "ボタンを消す",
        "ボタンを左から横にならべる"
      ],
      "correctAnswer": 2,
      "expectedOutput": "ボタンを左から横にならべる",
      "hint": "LEFT は「左」だよ。",
      "explanation": "side=tk.LEFT で、左から横にならべるよ。",
      "availableBlocks": []
    },
    {
      "id": 5,
      "type": "quiz",
      "title": "show",
      "description": "この show 関数は、何をする？",
      "codeToRead": "def show(img):\n    global photo\n    photo = ImageTk.PhotoImage(img)\n    label.config(image=photo)",
      "choices": [
        "画像を保存する",
        "わたされた画像を、窓のラベルに出す",
        "画像を白黒にする"
      ],
      "correctAnswer": 1,
      "expectedOutput": "わたされた画像を、窓のラベルに出す",
      "hint": "label.config(image=…) は何をする？",
      "explanation": "わたされた画像を窓に出せる形にして、ラベルに出すよ。",
      "availableBlocks": []
    }
  ]
};

export const finishStepTutorials: LessonTutorial[] = [
  {
    "lessonId": "31-2",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "print(9 - 5)  # 4"
        }
      }
    ]
  },
  {
    "lessonId": "31-3",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "print(7 % 2)  # 1"
        }
      }
    ]
  },
  {
    "lessonId": "31-4",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "tate = 10\nprint(tate)  # 10"
        }
      }
    ]
  },
  {
    "lessonId": "31-5",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "ue = 5\nshita = 10\ntakasa = 6\nprint((ue + shita) * takasa / 2)  # 45.0"
        }
      }
    ]
  },
  {
    "lessonId": "31-6",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "print(\"パイ\" + \"ソン\")  # パイソン"
        }
      }
    ]
  },
  {
    "lessonId": "31-7",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "kotae = input(\"すきなきせつは？\")  # 答えが kotae に入る"
        }
      }
    ]
  },
  {
    "lessonId": "31-8",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "ue = float(input(\"上の辺は？\"))  # 数にして箱に入れる"
        }
      }
    ]
  },
  {
    "lessonId": "31-9",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "print(type(\"ハロー\"))  # <class 'str'>"
        }
      }
    ]
  },
  {
    "lessonId": "31-10",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "point += 5  # point = point + 5 と同じ"
        }
      }
    ]
  },
  {
    "lessonId": "31-11",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "nedan = int(input(\"ねだんは？\"))  # 数を聞く"
        }
      }
    ]
  },
  {
    "lessonId": "31-12",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "print(\"-\" * 10)  # かざりの線"
        }
      }
    ]
  },
  {
    "lessonId": "31-13",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "print(len(\"ねこ\"))  # 2"
        }
      }
    ]
  },
  {
    "lessonId": "31-14",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "hello = \"こんにちは、いちかです\"\nprint(hello[:5])  # こんにちは"
        }
      }
    ]
  },
  {
    "lessonId": "31-15",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "if 5 > 3:\n    print(\"5のほうが大きい\")  # 字下げした行が if の中"
        }
      }
    ]
  },
  {
    "lessonId": "31-16",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "if len(tweet) > 10:\n    print(\"文字数が多すぎるよ\")\nelse:\n    print(tweet)  # else は if と はしをそろえる"
        }
      }
    ]
  },
  {
    "lessonId": "31-17",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "score = 70\nif score >= 70:\n    print(\"ごうかく\")  # >= は「以上」"
        }
      }
    ]
  },
  {
    "lessonId": "31-18",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "jikan = 7\nif jikan >= 8:\n    print(\"ねぼう\")\nelif jikan >= 6:\n    print(\"ちょうどいい\")  # 上から順に調べる"
        }
      }
    ]
  },
  {
    "lessonId": "31-19",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "kion = 20\nif kion >= 15 and kion < 25:\n    print(\"ちょうどいい\")  # 両方 合えば 動く"
        }
      }
    ]
  },
  {
    "lessonId": "31-20",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "if len(tweet) >= 10:\n    print(tweet[:6] + \"...\")\nelse:\n    print(tweet)\nprint(len(tweet))  # if の外は いつでも 動く"
        }
      }
    ]
  },
  {
    "lessonId": "31-21",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "lunch = [\"ラーメン\", \"カレー\", \"うどん\"]\nprint(lunch[0])  # 番号は 0 から"
        }
      }
    ]
  },
  {
    "lessonId": "31-22",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "import random\nkekka = random.choice([\"大吉\", \"中吉\", \"小吉\"])\nprint(kekka)  # 実行するたびにかわる"
        }
      }
    ]
  },
  {
    "lessonId": "31-23",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "if kekka == \"大吉\":\n    print(\"最高の一日になるよ！\")\nelse:\n    print(\"のんびりいこう\")"
        }
      }
    ]
  },
  {
    "lessonId": "31-24",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "kaisu = [35, 42, 28, 50]\nprint(sum(kaisu))  # 155"
        }
      }
    ]
  },
  {
    "lessonId": "31-25",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "kaisu = [35, 42, 28, 50]\nkaisu.append(45)\nprint(kaisu)  # [35, 42, 28, 50, 45]"
        }
      }
    ]
  },
  {
    "lessonId": "31-26",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・正しいコードをえらぶ問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "import random\nsaikoro = random.randint(1, 6)\nprint(\"サイコロの目は\", saikoro)"
        }
      }
    ]
  },
  {
    "lessonId": "31-27",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックでコードを作る問題・正しいコードをえらぶ問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "kotae = int(input(mondai))\nif kotae == goukei:\n    print(\"正解！\")"
        }
      }
    ]
  },
  {
    "lessonId": "31-28",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックでコードを作る問題・正しいコードをえらぶ問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "ban = random.randint(0, 2)\nprint(nazo[ban], seikai[ban])"
        }
      }
    ]
  },
  {
    "lessonId": "31-29",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "ban = random.randint(0, len(mondai) - 1)"
        }
      }
    ]
  },
  {
    "lessonId": "31-30",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "for i in range(5):\n    print(i)\nprint(\"おわり！\")"
        }
      }
    ]
  },
  {
    "lessonId": "31-31",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "for i in range(10):\n    print(\"5 ×\", i, \"=\", 5 * i)"
        }
      }
    ]
  },
  {
    "lessonId": "31-32",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "for i in range(9):\n    print(\"5 ×\", i + 1, \"=\", 5 * (i + 1))"
        }
      }
    ]
  },
  {
    "lessonId": "31-33",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "lunch = [\"ラーメン\", \"カレー\", \"ハンバーガー\", \"うどん\"]\nfor ryouri in lunch:\n    print(ryouri)"
        }
      }
    ]
  },
  {
    "lessonId": "31-34",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "for dan in [1, 2, 3, 4, 5, 6, 7, 8, 9]:\n    for i in range(9):\n        print(dan, \"×\", i + 1, \"=\", dan * (i + 1))"
        }
      }
    ]
  },
  {
    "lessonId": "31-35",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "for i in range(10):\n    if i % 2 == 0:\n        print(i, \"は偶数\")\n    else:\n        print(i, \"は奇数\")"
        }
      }
    ]
  },
  {
    "lessonId": "31-36",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "for i in range(10):\n    if i == 5:\n        continue\n    print(i)\nprint(\"おわり！\")"
        }
      }
    ]
  },
  {
    "lessonId": "31-37",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "n = 1\nwhile n <= 5:\n    print(n)\n    n = n + 1"
        }
      }
    ]
  },
  {
    "lessonId": "31-38",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "作品の回で使った and と while を、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "if jibun == \"グー\" and com == \"チョキ\":\n    print(\"あなたのかち！\")"
        }
      }
    ]
  },
  {
    "lessonId": "31-39",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "アレンジの回で使った for と 数える箱を、5問でたしかめます。結果を予想する問題・まちがいを直す問題・行をならべかえてコードを作る問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "kachi = 0\nfor i in range(3):\n    kachi = kachi + 1\nprint(kachi)"
        }
      }
    ]
  },
  {
    "lessonId": "31-40",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "def bye():\n    print(\"またね\")\nbye()"
        }
      }
    ]
  },
  {
    "lessonId": "31-41",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "def aisatsu(namae):\n    print(namae + \"さん、おはよう\")\naisatsu(\"いちか\")"
        }
      }
    ]
  },
  {
    "lessonId": "31-42",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "def double(n):\n    return n * 2\nprint(double(4))  # 8"
        }
      }
    ]
  },
  {
    "lessonId": "31-43",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "def kakeru(a, b):\n    return a * b\nprint(kakeru(2, 5))  # 10"
        }
      }
    ]
  },
  {
    "lessonId": "31-45",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "作品の回で使った書き方を、5問でたしかめます。結果を予想する問題・まちがいを直す問題・ブロックをならべる問題があります。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "def kotae(x):\n    if x == 1:\n        return \"いち\"\nprint(kotae(1))"
        }
      }
    ]
  },
  {
    "lessonId": "31-49",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。コードを読んで答えるクイズです。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "root = tk.Tk()\nroot.title(\"はじめての窓\")"
        }
      }
    ]
  },
  {
    "lessonId": "31-50",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。コードを読んで答えるクイズです。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "root.geometry(\"400x300\")"
        }
      }
    ]
  },
  {
    "lessonId": "31-51",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。コードを読んで答えるクイズです。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "import tkinter as tk  # 窓を作るモジュール"
        }
      }
    ]
  },
  {
    "lessonId": "31-53",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "さっきの動画で習ったことを、5問でたしかめます。コードを読んで答えるクイズです。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "PIL.Image.open(path).resize((150, 150))"
        }
      }
    ]
  },
  {
    "lessonId": "31-54",
    "characterName": "いちか",
    "characterEmoji": "🙂",
    "characterImage": "/navi/bob_smile.webp",
    "slides": [
      {
        "title": "5問で仕上げよう",
        "content": "作品の回で使った書き方を、5問でたしかめます。コードを読んで答えるクイズです。",
        "characterMessage": "わからなくなったら、ヒントを見てね。",
        "codeExample": {
          "good": "tk.Button(window, text=\"もとにもどす\", command=to_original)"
        }
      }
    ]
  }
];
