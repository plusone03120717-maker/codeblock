// Python ナビ 単元1〜4 検定の問題（3回分・25問ずつ）。手で直さない。
// 元：F:/plusnavi/lesson-videos/_kentei/問題/kai1〜3.py → `python -X utf8 kentei_gen.py ts <このファイル>` で作る
// （4つの選択肢を本物の Python で動かして、正しいコードだけが出力に合うことを確かめてから書き出す）
// プロ検 Python 版レベル2 と同じ形で自作した問題（プロ検の問題は写していない）
import type { KenteiQuestion } from '@/lib/navi/kentei'

export const KENTEI_ROUNDS: KenteiQuestion[][] = [
 [
  {
   "no": 1,
   "unit": 1,
   "step": 3,
   "kind": "prog",
   "output": "1人 3 まい\nのこり 2 まい",
   "choices": [
    "cookies = 17\nfriends = 5\n\neach = cookies / friends\nleft = cookies % friends\n\nprint(\"1人\", each, \"まい\")\nprint(\"のこり\", left, \"まい\")",
    "cookies = 17\nfriends = 5\n\neach = cookies / friends\nleft = cookies - friends\n\nprint(\"1人\", each, \"まい\")\nprint(\"のこり\", left, \"まい\")",
    "cookies = 17\nfriends = 5\n\neach = cookies // friends\nleft = cookies % friends\n\nprint(\"1人\", each, \"まい\")\nprint(\"のこり\", left, \"まい\")",
    "cookies = 17\nfriends = 5\n\neach = cookies // friends\nleft = cookies - friends\n\nprint(\"1人\", each, \"まい\")\nprint(\"のこり\", left, \"まい\")"
   ],
   "answer": 3
  },
  {
   "no": 2,
   "unit": 1,
   "step": 10,
   "kind": "output",
   "code": "coins = 50\ncoins = coins + 20\ncoins -= 30\ncoins *= 2\nprint(coins)",
   "choices": [
    "80",
    "100",
    "40",
    "140"
   ],
   "answer": 1
  },
  {
   "no": 3,
   "unit": 1,
   "step": 12,
   "kind": "prog",
   "output": "レベル 3\n★★★",
   "choices": [
    "mark = \"★\"\nlevel = 3\n\nprint(\"レベル\", level)\nprint(mark + level)",
    "mark = \"★\"\nlevel = 3\n\nprint(\"レベル\" + level)\nprint(mark + level)",
    "mark = \"★\"\nlevel = 3\n\nprint(\"レベル\" + level)\nprint(mark * level)",
    "mark = \"★\"\nlevel = 3\n\nprint(\"レベル\", level)\nprint(mark * level)"
   ],
   "answer": 4
  },
  {
   "no": 4,
   "unit": 2,
   "step": 16,
   "kind": "prog",
   "output": "赤組は まけました",
   "choices": [
    "team = \"赤組\"\nwinner = \"白組\"\n\nif team == winner:\n    print(team + \"の かちです\")\nelse:\n    print(winner + \"は まけました\")",
    "team = \"赤組\"\nwinner = \"白組\"\n\nif team == winner:\n    print(team + \"の かちです\")\nelse:\n    print(team + \"は まけました\")",
    "team = \"赤組\"\nwinner = \"白組\"\n\nif team = winner:\n    print(team + \"の かちです\")\nelse:\n    print(winner + \"は まけました\")",
    "team = \"赤組\"\nwinner = \"白組\"\n\nif team = winner:\n    print(team + \"の かちです\")\nelse:\n    print(team + \"は まけました\")"
   ],
   "answer": 2
  },
  {
   "no": 5,
   "unit": 2,
   "step": 15,
   "kind": "prog",
   "output": "じゅうでんしてください\nのこり 15 %",
   "choices": [
    "battery = 15\n\nif battery > 20:\n    print(\"じゅうでんしてください\")\nprint(\"のこり\", battery, \"%\")",
    "battery = 15\n\nif battery < 20:\n    print(\"じゅうでんしてください\")\nprint(\"のこり\", battery, \"%\")",
    "battery = 15\n\nif battery > 20\n    print(\"じゅうでんしてください\")\nprint(\"のこり\", battery, \"%\")",
    "battery = 15\n\nif battery < 20\n    print(\"じゅうでんしてください\")\nprint(\"のこり\", battery, \"%\")"
   ],
   "answer": 2
  },
  {
   "no": 6,
   "unit": 2,
   "step": 19,
   "kind": "prog",
   "output": "今日は かさを持っていきます",
   "choices": [
    "weather = \"くもり\"\nrain_rate = 60\nmessage = \"\"\n\nif (weather == \"雨\") and (rain_rate >= 50):\n    message = \"かさを持っていきます\"\nelse:\n    message = \"かさはいりません\"\n\nprint(\"今日は \"  message)",
    "weather = \"くもり\"\nrain_rate = 60\nmessage = \"\"\n\nif (weather == \"雨\") or (rain_rate >= 50):\n    message = \"かさを持っていきます\"\nelse:\n    message = \"かさはいりません\"\n\nprint(\"今日は \"  message)",
    "weather = \"くもり\"\nrain_rate = 60\nmessage = \"\"\n\nif (weather == \"雨\") and (rain_rate >= 50):\n    message = \"かさを持っていきます\"\nelse:\n    message = \"かさはいりません\"\n\nprint(\"今日は \" + message)",
    "weather = \"くもり\"\nrain_rate = 60\nmessage = \"\"\n\nif (weather == \"雨\") or (rain_rate >= 50):\n    message = \"かさを持っていきます\"\nelse:\n    message = \"かさはいりません\"\n\nprint(\"今日は \" + message)"
   ],
   "answer": 4
  },
  {
   "no": 7,
   "unit": 2,
   "step": 19,
   "kind": "prog",
   "output": "おつかれさまでした",
   "choices": [
    "score = 85\nhomework = \"まだ\"\n\nif (score >= 80) and (homework == \"出した\"):\n    print(\"シールが もらえます\")\nprint(\"おつかれさまでした\")",
    "score = 85\nhomework = \"まだ\"\n\nif (score >= 80) and (homework == \"出した\"):\n    print(\"シールが もらえます\")\n    print(\"おつかれさまでした\")",
    "score = 85\nhomework = \"まだ\"\n\nif (score >= 80) or (homework == \"出した\"):\n    print(\"シールが もらえます\")\n    print(\"おつかれさまでした\")",
    "score = 85\nhomework = \"まだ\"\n\nif (score >= 80) or (homework == \"出した\"):\n    print(\"シールが もらえます\")\nprint(\"おつかれさまでした\")"
   ],
   "answer": 1
  },
  {
   "no": 8,
   "unit": 2,
   "step": 18,
   "kind": "output",
   "code": "minutes = 45\n\nif minutes >= 60:\n    print(\"1時間 以上 練習しました\")\nelif minutes >= 30:\n    print(\"30分 以上 練習しました\")\nelif minutes >= 10:\n    print(\"10分 以上 練習しました\")\nelse:\n    print(\"もう少し 練習しましょう\")",
   "choices": [
    "もう少し 練習しましょう",
    "30分 以上 練習しました\n10分 以上 練習しました",
    "30分 以上 練習しました",
    "出力なし"
   ],
   "answer": 3
  },
  {
   "no": 9,
   "unit": 2,
   "step": 13,
   "kind": "prog",
   "output": "はやぶさで 登録しました",
   "choices": [
    "nickname = \"はやぶさ\"\n\nif len(nickname) < 5:\n    print(\"ニックネームは 5文字までです\")\nelse:\n    print(nickname + \"で 登録しました\")",
    "nickname = \"はやぶさ\"\n\nif nickname > 5:\n    print(\"ニックネームは 5文字までです\")\nelse:\n    print(nickname + \"で 登録しました\")",
    "nickname = \"はやぶさ\"\n\nif nickname < 5:\n    print(\"ニックネームは 5文字までです\")\nelse:\n    print(nickname + \"で 登録しました\")",
    "nickname = \"はやぶさ\"\n\nif len(nickname) > 5:\n    print(\"ニックネームは 5文字までです\")\nelse:\n    print(nickname + \"で 登録しました\")"
   ],
   "answer": 4
  },
  {
   "no": 10,
   "unit": 2,
   "step": 14,
   "kind": "prog",
   "output": "ぱる",
   "choices": [
    "word = \"ぱいなっぷる\"\n\nprint(word[1] + word[6])",
    "word = \"ぱいなっぷる\"\n\nprint(word[0] + word[5])",
    "word = \"ぱいなっぷる\"\n\nprint(word[0] + word[6])",
    "word = \"ぱいなっぷる\"\n\nprint(word[1] + word[5])"
   ],
   "answer": 2
  },
  {
   "no": 11,
   "unit": 3,
   "step": 23,
   "kind": "prog",
   "output": "いいね！",
   "choices": [
    "fortune = [\"大吉\", \"中吉\", \"小吉\"]\nresult = fortune[0]\n\nif result == \"大吉\":\n    print(\"すごい！\")\nelif result == \"中吉\":\n    print(\"いいね！\")\nelse:\n    print(\"つぎに きたい\")",
    "fortune = [\"大吉\", \"中吉\", \"小吉\"]\nresult = fortune[1]\n\nif result = \"大吉\":\n    print(\"すごい！\")\nelif result == \"中吉\":\n    print(\"いいね！\")\nelse:\n    print(\"つぎに きたい\")",
    "fortune = [\"大吉\", \"中吉\", \"小吉\"]\nresult = fortune[1]\n\nif result == \"大吉\":\n    print(\"すごい！\")\nelif result == \"中吉\":\n    print(\"いいね！\")\nelse:\n    print(\"つぎに きたい\")",
    "fortune = [\"大吉\", \"中吉\", \"小吉\"]\nresult = fortune[0]\n\nif result = \"大吉\":\n    print(\"すごい！\")\nelif result == \"中吉\":\n    print(\"いいね！\")\nelse:\n    print(\"つぎに きたい\")"
   ],
   "answer": 3
  },
  {
   "no": 12,
   "unit": 3,
   "step": 21,
   "kind": "prog",
   "output": "月曜日は カレー\n木曜日は うどん",
   "choices": [
    "lunch_menu = [\"カレー\", \"ラーメン\", \"オムライス\", \"うどん\"]\n\nprint(\"月曜日は \" + lunch_menu[0])\nprint(\"木曜日は \" + lunch_menu[3])",
    "lunch_menu = [\"カレー\", \"ラーメン\", \"オムライス\", \"うどん\"]\n\nprint(\"月曜日は \" + lunch_menu[1])\nprint(\"木曜日は \" + lunch_menu[4])",
    "lunch_menu = [\"カレー\", \"ラーメン\", \"オムライス\", \"うどん\"]\n\nprint(\"月曜日は \" + lunch_menu[0])\nprint(\"木曜日は \" + lunch_menu[4])",
    "lunch_menu = [\"カレー\", \"ラーメン\", \"オムライス\", \"うどん\"]\n\nprint(\"月曜日は \" + lunch_menu[1])\nprint(\"木曜日は \" + lunch_menu[3])"
   ],
   "answer": 1
  },
  {
   "no": 13,
   "unit": 3,
   "step": 24,
   "kind": "prog",
   "output": "ベスト記録は 15\nとんだ回数は 4",
   "choices": [
    "jump_records = [12, 15, 9, 14]\n\nprint(\"ベスト記録は\", max(jump_records))\nprint(\"とんだ回数は\", len(jump_records))",
    "jump_records = [12, 15, 9, 14]\n\nprint(\"ベスト記録は\", min(jump_records))\nprint(\"とんだ回数は\", len(jump_records))",
    "jump_records = [12, 15, 9, 14]\n\nprint(\"ベスト記録は\", min(jump_records))\nprint(\"とんだ回数は\", sum(jump_records))",
    "jump_records = [12, 15, 9, 14]\n\nprint(\"ベスト記録は\", max(jump_records))\nprint(\"とんだ回数は\", sum(jump_records))"
   ],
   "answer": 1
  },
  {
   "no": 14,
   "unit": 3,
   "step": 25,
   "kind": "prog",
   "output": "['ゆい', 'そうた', 'はると']\nメンバーは 3 人です",
   "choices": [
    "members = [\"ゆい\", \"そうた\"]\nmembers.pop(\"はると\")\n\nprint(members)\nprint(\"メンバーは\", len(members), \"人です\")",
    "members = [\"ゆい\", \"そうた\"]\nmembers.append(\"はると\")\n\nprint(members)\nprint(\"メンバーは\", members, \"人です\")",
    "members = [\"ゆい\", \"そうた\"]\nmembers.append(\"はると\")\n\nprint(members)\nprint(\"メンバーは\", len(members), \"人です\")",
    "members = [\"ゆい\", \"そうた\"]\nmembers.pop(\"はると\")\n\nprint(members)\nprint(\"メンバーは\", members, \"人です\")"
   ],
   "answer": 3
  },
  {
   "no": 15,
   "unit": 3,
   "step": 27,
   "kind": "prog",
   "output": "来年は 11 さい",
   "choices": [
    "age = \"10\"\nnext_age = float(age) + 1\n\nprint(\"来年は\" + next_age, \"さい\")",
    "age = \"10\"\nnext_age = int(age) + 1\n\nprint(\"来年は\", next_age, \"さい\")",
    "age = \"10\"\nnext_age = int(age) + 1\n\nprint(\"来年は\" + next_age, \"さい\")",
    "age = \"10\"\nnext_age = float(age) + 1\n\nprint(\"来年は\", next_age, \"さい\")"
   ],
   "answer": 2
  },
  {
   "no": 16,
   "unit": 3,
   "step": 29,
   "kind": "prog",
   "output": "問題は 3 問です\nさいごの問題：10-4は？",
   "choices": [
    "questions = [\"1+1は？\", \"3×3は？\", \"10-4は？\"]\n\nprint(\"問題は\", questions, \"問です\")\nprint(\"さいごの問題：\" + questions[len(questions)])",
    "questions = [\"1+1は？\", \"3×3は？\", \"10-4は？\"]\n\nprint(\"問題は\", len(questions), \"問です\")\nprint(\"さいごの問題：\" + questions[len(questions)])",
    "questions = [\"1+1は？\", \"3×3は？\", \"10-4は？\"]\n\nprint(\"問題は\", questions, \"問です\")\nprint(\"さいごの問題：\" + questions[len(questions) - 1])",
    "questions = [\"1+1は？\", \"3×3は？\", \"10-4は？\"]\n\nprint(\"問題は\", len(questions), \"問です\")\nprint(\"さいごの問題：\" + questions[len(questions) - 1])"
   ],
   "answer": 4
  },
  {
   "no": 17,
   "unit": 4,
   "step": 32,
   "kind": "prog",
   "output": "なわとびを はじめます\n1\n2\n3",
   "choices": [
    "print(\"なわとびを はじめます\")\nfor i in range(4):\n    print(i + 1)",
    "print(\"なわとびを はじめます\")\nfor i in range(3):\n    print(i)",
    "print(\"なわとびを はじめます\")\nfor i in range(3):\n    print(i + 1)",
    "print(\"なわとびを はじめます\")\nfor i in range(4):\n    print(i)"
   ],
   "answer": 3
  },
  {
   "no": 18,
   "unit": 4,
   "step": 39,
   "kind": "prog",
   "output": "いぬは 3 ひき",
   "choices": [
    "animals = [\"ねこ\", \"いぬ\", \"うさぎ\", \"いぬ\", \"いぬ\"]\nfor a in animals:\n    count = 0\n    if a == \"いぬ\":\n        count = count + 1\nprint(\"いぬは\", count, \"ひき\")",
    "animals = [\"ねこ\", \"いぬ\", \"うさぎ\", \"いぬ\", \"いぬ\"]\nfor a in animals:\n    count = 0\n    if a != \"いぬ\":\n        count = count + 1\nprint(\"いぬは\", count, \"ひき\")",
    "animals = [\"ねこ\", \"いぬ\", \"うさぎ\", \"いぬ\", \"いぬ\"]\ncount = 0\nfor a in animals:\n    if a != \"いぬ\":\n        count = count + 1\nprint(\"いぬは\", count, \"ひき\")",
    "animals = [\"ねこ\", \"いぬ\", \"うさぎ\", \"いぬ\", \"いぬ\"]\ncount = 0\nfor a in animals:\n    if a == \"いぬ\":\n        count = count + 1\nprint(\"いぬは\", count, \"ひき\")"
   ],
   "answer": 4
  },
  {
   "no": 19,
   "unit": 4,
   "step": 33,
   "kind": "prog",
   "output": "東京に とまります\n横浜に とまります\n大船に とまります",
   "choices": [
    "stations = [\"東京\", \"品川\", \"横浜\", \"大船\"]\nskip = \"品川\"\n\nfor i in range(len(stations)):\n    if stations[i] != skip:\n        print(stations[i] + \"に とまります\")",
    "stations = [\"東京\", \"品川\", \"横浜\", \"大船\"]\nskip = \"品川\"\n\nfor i in range(stations):\n    if stations[i] != skip:\n        print(stations[i] + \"に とまります\")",
    "stations = [\"東京\", \"品川\", \"横浜\", \"大船\"]\nskip = \"品川\"\n\nfor i in range(len(stations)):\n    if stations[i] == skip:\n        print(stations[i] + \"に とまります\")",
    "stations = [\"東京\", \"品川\", \"横浜\", \"大船\"]\nskip = \"品川\"\n\nfor i in range(stations):\n    if stations[i] == skip:\n        print(stations[i] + \"に とまります\")"
   ],
   "answer": 1
  },
  {
   "no": 20,
   "unit": 4,
   "step": 33,
   "kind": "prog",
   "output": "ひなたさん 合格\nれんさん 合格",
   "choices": [
    "names = [\"あおい\", \"ひなた\", \"れん\"]\nscores = [70, 95, 80]\n\nfor i in range(names):\n    if scores[i] >= 80:\n        print(names + \"さん 合格\")",
    "names = [\"あおい\", \"ひなた\", \"れん\"]\nscores = [70, 95, 80]\n\nfor i in range(len(names)):\n    if scores[i] >= 80:\n        print(names[i] + \"さん 合格\")",
    "names = [\"あおい\", \"ひなた\", \"れん\"]\nscores = [70, 95, 80]\n\nfor i in range(len(names)):\n    if scores[i] >= 80:\n        print(names + \"さん 合格\")",
    "names = [\"あおい\", \"ひなた\", \"れん\"]\nscores = [70, 95, 80]\n\nfor i in range(names):\n    if scores[i] >= 80:\n        print(names[i] + \"さん 合格\")"
   ],
   "answer": 2
  },
  {
   "no": 21,
   "unit": 4,
   "step": 34,
   "kind": "prog",
   "output": "A1\nA2\nB1\nB2",
   "choices": [
    "rows = [\"A\", \"B\"]\nnumbers = [\"1\", \"2\"]\n\nfor r in numbers:\n    for n in numbers:\n        print(r + n)",
    "rows = [\"A\", \"B\"]\nnumbers = [\"1\", \"2\"]\n\nfor r in rows:\n    for n in numbers:\n        print(r + n)",
    "rows = [\"A\", \"B\"]\nnumbers = [\"1\", \"2\"]\n\nfor r in rows:\n    for n in rows:\n        print(r + n)",
    "rows = [\"A\", \"B\"]\nnumbers = [\"1\", \"2\"]\n\nfor r in numbers:\n    for n in rows:\n        print(r + n)"
   ],
   "answer": 2
  },
  {
   "no": 22,
   "unit": 4,
   "step": 35,
   "kind": "prog",
   "output": "8 は ぐうすう\n12 は ぐうすう",
   "choices": [
    "numbers = [3, 8, 5, 12, 7]\n\nfor n in numbers:\n    if n % 2 == 0:\n        print(n, \"は ぐうすう\")",
    "numbers = [3, 8, 5, 12, 7]\n\nfor n in numbers:\n    if n // 2 == 0:\n        print(n, \"は ぐうすう\")",
    "numbers = [3, 8, 5, 12, 7]\n\nfor n in numbers:\n    if n // 2 != 0:\n        print(n, \"は ぐうすう\")",
    "numbers = [3, 8, 5, 12, 7]\n\nfor n in numbers:\n    if n % 2 != 0:\n        print(n, \"は ぐうすう\")"
   ],
   "answer": 1
  },
  {
   "no": 23,
   "unit": 4,
   "step": 36,
   "kind": "prog",
   "output": "5\n9\n2",
   "choices": [
    "cards = [5, 9, 2, 13, 4]\n\nfor c in cards:\n    if c < 10:\n        continue\n    print(c)",
    "cards = [5, 9, 2, 13, 4]\n\nfor c in cards:\n    if c < 10:\n        break\n    print(c)",
    "cards = [5, 9, 2, 13, 4]\n\nfor c in cards:\n    if c > 10:\n        continue\n    print(c)",
    "cards = [5, 9, 2, 13, 4]\n\nfor c in cards:\n    if c > 10:\n        break\n    print(c)"
   ],
   "answer": 4
  },
  {
   "no": 24,
   "unit": 4,
   "step": 37,
   "kind": "prog",
   "output": "水の量は 12",
   "choices": [
    "water = 0\n\nwhile water > 10:\n    water = water + 3\nprint(\"水の量は\", water)",
    "water = 0\n\nwhile water < 10:\n    water = water + 5\nprint(\"水の量は\", water)",
    "water = 0\n\nwhile water < 10:\n    water = water + 3\nprint(\"水の量は\", water)",
    "water = 0\n\nwhile water > 10:\n    water = water + 5\nprint(\"水の量は\", water)"
   ],
   "answer": 3
  },
  {
   "no": 25,
   "unit": 4,
   "step": 39,
   "kind": "prog",
   "output": "合計 350 円 おまけつき",
   "choices": [
    "prices = [120, 80, 150]\ntotal = 0\n\nfor p in prices:\n    total = total + p\n\nif total >= 300:\n    print(\"合計\", total, \"円 おまけつき\")\nelse:\n    print(\"合計\", total, \"円\")",
    "prices = [120, 80, 150]\ntotal = 0\n\nfor p in prices:\n    total = total + prices\n\nif total < 300:\n    print(\"合計\", total, \"円 おまけつき\")\nelse:\n    print(\"合計\", total, \"円\")",
    "prices = [120, 80, 150]\ntotal = 0\n\nfor p in prices:\n    total = total + prices\n\nif total >= 300:\n    print(\"合計\", total, \"円 おまけつき\")\nelse:\n    print(\"合計\", total, \"円\")",
    "prices = [120, 80, 150]\ntotal = 0\n\nfor p in prices:\n    total = total + p\n\nif total < 300:\n    print(\"合計\", total, \"円 おまけつき\")\nelse:\n    print(\"合計\", total, \"円\")"
   ],
   "answer": 1
  }
 ],
 [
  {
   "no": 1,
   "unit": 1,
   "step": 2,
   "kind": "prog",
   "output": "合計 100 円\nおつり 400 円",
   "choices": [
    "snacks = 4\nprice = 25\n\ntotal = snacks + price\nprint(\"合計\", total, \"円\")\nprint(\"おつり\", 500 - total, \"円\")",
    "snacks = 4\nprice = 25\n\ntotal = snacks * price\nprint(\"合計\", total, \"円\")\nprint(\"おつり\", 500 - total, \"円\")",
    "snacks = 4\nprice = 25\n\ntotal = snacks + price\nprint(\"合計\", total, \"円\")\nprint(\"おつり\", 500 + total, \"円\")",
    "snacks = 4\nprice = 25\n\ntotal = snacks * price\nprint(\"合計\", total, \"円\")\nprint(\"おつり\", 500 + total, \"円\")"
   ],
   "answer": 2
  },
  {
   "no": 2,
   "unit": 1,
   "step": 10,
   "kind": "output",
   "code": "steps = 1000\nsteps += 500\nsteps = steps * 2\nsteps -= 1000\nprint(steps)",
   "choices": [
    "2500",
    "1500",
    "3000",
    "2000"
   ],
   "answer": 4
  },
  {
   "no": 3,
   "unit": 1,
   "step": 6,
   "kind": "prog",
   "output": "ワンワンワン！",
   "choices": [
    "sound = \"ワン\"\ncount = 3\n\nprint(sound * count + \"！\")",
    "sound = \"ワン\"\ncount = 3\n\nprint(sound + count , \"！\")",
    "sound = \"ワン\"\ncount = 3\n\nprint(sound + count + \"！\")",
    "sound = \"ワン\"\ncount = 3\n\nprint(sound * count , \"！\")"
   ],
   "answer": 1
  },
  {
   "no": 4,
   "unit": 2,
   "step": 16,
   "kind": "prog",
   "output": "上着を 着ます",
   "choices": [
    "temperature = 12\n\nif temperature < 20:\n    print(\"半そでで 出かけます\")\nelif:\n    print(\"上着を 着ます\")",
    "temperature = 12\n\nif temperature >= 20:\n    print(\"半そでで 出かけます\")\nelif:\n    print(\"上着を 着ます\")",
    "temperature = 12\n\nif temperature >= 20:\n    print(\"半そでで 出かけます\")\nelse:\n    print(\"上着を 着ます\")",
    "temperature = 12\n\nif temperature < 20:\n    print(\"半そでで 出かけます\")\nelse:\n    print(\"上着を 着ます\")"
   ],
   "answer": 3
  },
  {
   "no": 5,
   "unit": 2,
   "step": 17,
   "kind": "prog",
   "output": "ざんねん！ 答えは B",
   "choices": [
    "answer = \"B\"\nmy_choice = \"C\"\n\nif my_choice == answer:\n    print(\"ざんねん！ 答えは \" + answer)",
    "answer = \"B\"\nmy_choice = \"C\"\n\nif my_choice != answer:\n    print(\"ざんねん！ 答えは \" , answer)",
    "answer = \"B\"\nmy_choice = \"C\"\n\nif my_choice != answer:\n    print(\"ざんねん！ 答えは \" + answer)",
    "answer = \"B\"\nmy_choice = \"C\"\n\nif my_choice == answer:\n    print(\"ざんねん！ 答えは \" , answer)"
   ],
   "answer": 3
  },
  {
   "no": 6,
   "unit": 2,
   "step": 19,
   "kind": "prog",
   "output": "今日は 学校が お休みです",
   "choices": [
    "day = \"土曜日\"\n\nif (day == \"土曜日\") or (day == \"日曜日\"):\n    print(\"今日は 学校が お休みです\")\nelse:\n    print(\"今日は 学校が あります\")",
    "day = \"土曜日\"\n\nif (day == \"土曜日\") and (day == \"日曜日\"):\n    print(\"今日は 学校が お休みです\")\nelse:\n    print(\"今日は 学校が あります\")",
    "day = \"土曜日\"\n\nelif (day == \"土曜日\") or (day == \"日曜日\"):\n    print(\"今日は 学校が お休みです\")\nelse:\n    print(\"今日は 学校が あります\")",
    "day = \"土曜日\"\n\nelif (day == \"土曜日\") and (day == \"日曜日\"):\n    print(\"今日は 学校が お休みです\")\nelse:\n    print(\"今日は 学校が あります\")"
   ],
   "answer": 1
  },
  {
   "no": 7,
   "unit": 2,
   "step": 19,
   "kind": "prog",
   "output": "ジェットコースターには 乗れません",
   "choices": [
    "height = 115\nage = 8\n\nif (\"height\" >= 120) and (age >= 6):\n    print(\"ジェットコースターに 乗れます\")\nelse:\n    print(\"ジェットコースターには 乗れません\")",
    "height = 115\nage = 8\n\nif (\"height\" >= 120) or (age >= 6):\n    print(\"ジェットコースターに 乗れます\")\nelse:\n    print(\"ジェットコースターには 乗れません\")",
    "height = 115\nage = 8\n\nif (height >= 120) or (age >= 6):\n    print(\"ジェットコースターに 乗れます\")\nelse:\n    print(\"ジェットコースターには 乗れません\")",
    "height = 115\nage = 8\n\nif (height >= 120) and (age >= 6):\n    print(\"ジェットコースターに 乗れます\")\nelse:\n    print(\"ジェットコースターには 乗れません\")"
   ],
   "answer": 4
  },
  {
   "no": 8,
   "unit": 2,
   "step": 20,
   "kind": "output",
   "code": "score = 70\n\nif score >= 90:\n    print(\"A\")\nelif score >= 70:\n    print(\"B\")\n\nif score >= 50:\n    print(\"C\")\nelse:\n    print(\"D\")",
   "choices": [
    "B",
    "B\nC",
    "C",
    "A\nB\nC"
   ],
   "answer": 2
  },
  {
   "no": 9,
   "unit": 2,
   "step": 13,
   "kind": "prog",
   "output": "パスワードは 6文字以上に してください\n5 文字です",
   "choices": [
    "password = \"ねこ123\"\n\nif len(password) < 6:\n    print(\"パスワードは 6文字以上に してください\")\nelse:\n    print(\"登録しました\")\nprint(len(password), \"文字です\")",
    "password = \"ねこ123\"\n\nif len(password) < 6:\n    print(\"パスワードは 6文字以上に してください\")\nelse:\n    print(\"登録しました\")\nprint(password, \"文字です\")",
    "password = \"ねこ123\"\n\nif len(password) >= 6:\n    print(\"パスワードは 6文字以上に してください\")\nelse:\n    print(\"登録しました\")\nprint(len(password), \"文字です\")",
    "password = \"ねこ123\"\n\nif len(password) >= 6:\n    print(\"パスワードは 6文字以上に してください\")\nelse:\n    print(\"登録しました\")\nprint(password, \"文字です\")"
   ],
   "answer": 1
  },
  {
   "no": 10,
   "unit": 2,
   "step": 14,
   "kind": "prog",
   "output": "ラ\nン",
   "choices": [
    "animal = \"ライオン\"\n\nprint(animal[0])\nprint(animal[len(animal)])",
    "animal = \"ライオン\"\n\nprint(animal[1])\nprint(animal[len(animal) - 1])",
    "animal = \"ライオン\"\n\nprint(animal[0])\nprint(animal[len(animal) - 1])",
    "animal = \"ライオン\"\n\nprint(animal[1])\nprint(animal[len(animal)])"
   ],
   "answer": 3
  },
  {
   "no": 11,
   "unit": 3,
   "step": 25,
   "kind": "prog",
   "output": "['赤', '青', '黄']\nのこりは 3 まい",
   "choices": [
    "cards = [\"赤\", \"青\", \"黄\", \"緑\"]\ncards.append()\n\nprint(cards)\nprint(\"のこりは\", len(cards), \"まい\")",
    "cards = [\"赤\", \"青\", \"黄\", \"緑\"]\ncards.pop()\n\nprint(cards)\nprint(\"のこりは\", len(cards), \"まい\")",
    "cards = [\"赤\", \"青\", \"黄\", \"緑\"]\ncards.append()\n\nprint(cards)\nprint(\"のこりは\", cards, \"まい\")",
    "cards = [\"赤\", \"青\", \"黄\", \"緑\"]\ncards.pop()\n\nprint(cards)\nprint(\"のこりは\", cards, \"まい\")"
   ],
   "answer": 2
  },
  {
   "no": 12,
   "unit": 3,
   "step": 24,
   "kind": "prog",
   "output": "練習した時間は 100 分\n1回で いちばん長いのは 35 分",
   "choices": [
    "minutes = [20, 35, 15, 30]\n\ntotal = sum(minutes)\nprint(\"練習した時間は\", total, \"分\")\nprint(\"1回で いちばん長いのは\", min(minutes), \"分\")",
    "minutes = [20, 35, 15, 30]\n\ntotal = len(minutes)\nprint(\"練習した時間は\", total, \"分\")\nprint(\"1回で いちばん長いのは\", min(minutes), \"分\")",
    "minutes = [20, 35, 15, 30]\n\ntotal = len(minutes)\nprint(\"練習した時間は\", total, \"分\")\nprint(\"1回で いちばん長いのは\", max(minutes), \"分\")",
    "minutes = [20, 35, 15, 30]\n\ntotal = sum(minutes)\nprint(\"練習した時間は\", total, \"分\")\nprint(\"1回で いちばん長いのは\", max(minutes), \"分\")"
   ],
   "answer": 4
  },
  {
   "no": 13,
   "unit": 3,
   "step": 25,
   "kind": "prog",
   "output": "[128, 132, 140]\n[132, 128, 140]",
   "choices": [
    "heights = [132, 128, 140]\n\nprint(sorted(heights))\nprint(heights[0])",
    "heights = [132, 128, 140]\n\nprint(sum(heights))\nprint(heights[0])",
    "heights = [132, 128, 140]\n\nprint(sum(heights))\nprint(heights)",
    "heights = [132, 128, 140]\n\nprint(sorted(heights))\nprint(heights)"
   ],
   "answer": 4
  },
  {
   "no": 14,
   "unit": 3,
   "step": 25,
   "kind": "prog",
   "output": "2",
   "choices": [
    "colors = [\"赤\", \"青\", \"白\"]\n\nprint(colors.count(白))",
    "colors = [\"赤\", \"青\", \"白\"]\n\nprint(colors.index(\"白\"))",
    "colors = [\"赤\", \"青\", \"白\"]\n\nprint(colors.index(白))",
    "colors = [\"赤\", \"青\", \"白\"]\n\nprint(colors.count(\"白\"))"
   ],
   "answer": 2
  },
  {
   "no": 15,
   "unit": 3,
   "step": 27,
   "kind": "prog",
   "output": "せいかい！\nこたえは 12",
   "choices": [
    "answer = \"12\"\n\nif int(answer) == 12:\n    print(\"せいかい！\")\nelse:\n    print(\"ざんねん\")\nprint(\"こたえは \" + answer)",
    "answer = \"12\"\n\nif str(answer) == 12:\n    print(\"せいかい！\")\nelse:\n    print(\"ざんねん\")\nprint(\"こたえは \" + answer)",
    "answer = \"12\"\n\nif int(answer) == 12:\n    print(\"せいかい！\")\nelse:\n    print(\"ざんねん\")\nprint(\"こたえは \" , answer)",
    "answer = \"12\"\n\nif str(answer) == 12:\n    print(\"せいかい！\")\nelse:\n    print(\"ざんねん\")\nprint(\"こたえは \" , answer)"
   ],
   "answer": 1
  },
  {
   "no": 16,
   "unit": 3,
   "step": 28,
   "kind": "prog",
   "output": "いぬ は dog",
   "choices": [
    "words = [\"りんご\", \"いぬ\", \"ねこ\"]\nenglish = [\"apple\", \"dog\", \"cat\"]\nnum = 1\n\nprint(words[num] + \" は \" + english[num + 1])",
    "words = [\"りんご\", \"いぬ\", \"ねこ\"]\nenglish = [\"apple\", \"dog\", \"cat\"]\nnum = 3\n\nprint(words[num] + \" は \" + english[num + 1])",
    "words = [\"りんご\", \"いぬ\", \"ねこ\"]\nenglish = [\"apple\", \"dog\", \"cat\"]\nnum = 1\n\nprint(words[num] + \" は \" + english[num])",
    "words = [\"りんご\", \"いぬ\", \"ねこ\"]\nenglish = [\"apple\", \"dog\", \"cat\"]\nnum = 3\n\nprint(words[num] + \" は \" + english[num])"
   ],
   "answer": 3
  },
  {
   "no": 17,
   "unit": 4,
   "step": 30,
   "kind": "prog",
   "output": "カウントダウン\n3\n2\n1\nスタート",
   "choices": [
    "print(\"カウントダウン\")\nfor i in range(3):\n    print(i)\nprint(\"スタート\")",
    "print(\"カウントダウン\")\nfor i in range(3):\n    print(3 - i)\nprint(\"スタート\")",
    "print(\"カウントダウン\")\nfor i in range(3):\n    print(i)\n    print(\"スタート\")",
    "print(\"カウントダウン\")\nfor i in range(3):\n    print(3 - i)\n    print(\"スタート\")"
   ],
   "answer": 2
  },
  {
   "no": 18,
   "unit": 4,
   "step": 31,
   "kind": "prog",
   "output": "3 × 1 = 3\n3 × 2 = 6\n3 × 3 = 9\n3 × 4 = 12",
   "choices": [
    "for i in range(4):\n    print(\"3 ×\", i + 1, \"=\", 3 * (i + 1))",
    "for i in range(5):\n    print(\"3 ×\", i + 1, \"=\", 3 * i)",
    "for i in range(5):\n    print(\"3 ×\", i + 1, \"=\", 3 * (i + 1))",
    "for i in range(4):\n    print(\"3 ×\", i + 1, \"=\", 3 * i)"
   ],
   "answer": 1
  },
  {
   "no": 19,
   "unit": 4,
   "step": 33,
   "kind": "prog",
   "output": "まなつ日は 2 日",
   "choices": [
    "temps = [18, 25, 31, 22, 33]\ncount = 0\n\nfor t in temps:\n    if t < 30:\n        count = count + 1\n    print(\"まなつ日は\", count, \"日\")",
    "temps = [18, 25, 31, 22, 33]\ncount = 0\n\nfor t in temps:\n    if t < 30:\n        count = count + 1\nprint(\"まなつ日は\", count, \"日\")",
    "temps = [18, 25, 31, 22, 33]\ncount = 0\n\nfor t in temps:\n    if t >= 30:\n        count = count + 1\nprint(\"まなつ日は\", count, \"日\")",
    "temps = [18, 25, 31, 22, 33]\ncount = 0\n\nfor t in temps:\n    if t >= 30:\n        count = count + 1\n    print(\"まなつ日は\", count, \"日\")"
   ],
   "answer": 3
  },
  {
   "no": 20,
   "unit": 4,
   "step": 33,
   "kind": "prog",
   "output": "イワシ は 120 ひき\nマグロ は 3 ひき\nタイ は 15 ひき",
   "choices": [
    "fish = [\"イワシ\", \"マグロ\", \"タイ\"]\ncount = [120, 3, 15]\n\nfor i in range(fish):\n    print(fish[i] + \" は\", count[i], \"ひき\")",
    "fish = [\"イワシ\", \"マグロ\", \"タイ\"]\ncount = [120, 3, 15]\n\nfor i in range(len(fish)):\n    print(fish[i] + \" は\", count, \"ひき\")",
    "fish = [\"イワシ\", \"マグロ\", \"タイ\"]\ncount = [120, 3, 15]\n\nfor i in range(fish):\n    print(fish[i] + \" は\", count, \"ひき\")",
    "fish = [\"イワシ\", \"マグロ\", \"タイ\"]\ncount = [120, 3, 15]\n\nfor i in range(len(fish)):\n    print(fish[i] + \" は\", count[i], \"ひき\")"
   ],
   "answer": 4
  },
  {
   "no": 21,
   "unit": 4,
   "step": 34,
   "kind": "prog",
   "output": "赤組\n1\n2\n白組\n1\n2",
   "choices": [
    "teams = [\"赤\", \"白\"]\n\nfor t in teams:\n    print(t + \"組\")\n    for n in range(2):\n        print(n)",
    "teams = [\"赤\", \"白\"]\n\nfor t in teams:\n    print(t + \"組\")\n    for n in range(3):\n        print(n)",
    "teams = [\"赤\", \"白\"]\n\nfor t in teams:\n    print(t + \"組\")\n    for n in range(2):\n        print(n + 1)",
    "teams = [\"赤\", \"白\"]\n\nfor t in teams:\n    print(t + \"組\")\n    for n in range(3):\n        print(n + 1)"
   ],
   "answer": 3
  },
  {
   "no": 22,
   "unit": 4,
   "step": 35,
   "kind": "prog",
   "output": "0\n3\n6\n9",
   "choices": [
    "for i in range(9):\n    if i % 3 == 0:\n        print(i)",
    "for i in range(10):\n    if i % 4 == 0:\n        print(i)",
    "for i in range(9):\n    if i % 4 == 0:\n        print(i)",
    "for i in range(10):\n    if i % 3 == 0:\n        print(i)"
   ],
   "answer": 4
  },
  {
   "no": 23,
   "unit": 4,
   "step": 36,
   "kind": "prog",
   "output": "あやさん しゅっせき\nけんさん しゅっせき\nまりさん しゅっせき",
   "choices": [
    "names = [\"あや\", \"けん\", \"るい\", \"まり\"]\nabsent = \"るい\"\n\nfor n in names:\n    if n == absent:\n        break\n    print(n + \"さん しゅっせき\")",
    "names = [\"あや\", \"けん\", \"るい\", \"まり\"]\nabsent = \"るい\"\n\nfor n in names:\n    if n == absent:\n        continue\n    print(n + \"さん しゅっせき\")",
    "names = [\"あや\", \"けん\", \"るい\", \"まり\"]\nabsent = \"るい\"\n\nfor n in names:\n    if n != absent:\n        continue\n    print(n + \"さん しゅっせき\")",
    "names = [\"あや\", \"けん\", \"るい\", \"まり\"]\nabsent = \"るい\"\n\nfor n in names:\n    if n != absent:\n        break\n    print(n + \"さん しゅっせき\")"
   ],
   "answer": 2
  },
  {
   "no": 24,
   "unit": 4,
   "step": 37,
   "kind": "prog",
   "output": "10\n7\n4\n1\nおわり",
   "choices": [
    "count = 10\n\nwhile count > 0:\n    print(count)\n    count = count - 3\nprint(\"おわり\")",
    "count = 10\n\nwhile count > 0:\n    print(count)\n    count = count - 4\nprint(\"おわり\")",
    "count = 10\n\nwhile count < 0:\n    print(count)\n    count = count - 4\nprint(\"おわり\")",
    "count = 10\n\nwhile count < 0:\n    print(count)\n    count = count - 3\nprint(\"おわり\")"
   ],
   "answer": 1
  },
  {
   "no": 25,
   "unit": 4,
   "step": 39,
   "kind": "prog",
   "output": "とくてんは 10",
   "choices": [
    "results = [\"かち\", \"まけ\", \"かち\", \"あいこ\", \"かち\"]\npoint = 0\n\nfor r in results:\n    if r == \"かち\":\n        point = point + 1\n    elif r == \"あいこ\":\n        point = point + 1\n    print(\"とくてんは\", point)",
    "results = [\"かち\", \"まけ\", \"かち\", \"あいこ\", \"かち\"]\npoint = 0\n\nfor r in results:\n    if r == \"かち\":\n        point = point + 1\n    elif r == \"あいこ\":\n        point = point + 1\nprint(\"とくてんは\", point)",
    "results = [\"かち\", \"まけ\", \"かち\", \"あいこ\", \"かち\"]\npoint = 0\n\nfor r in results:\n    if r == \"かち\":\n        point = point + 3\n    elif r == \"あいこ\":\n        point = point + 1\n    print(\"とくてんは\", point)",
    "results = [\"かち\", \"まけ\", \"かち\", \"あいこ\", \"かち\"]\npoint = 0\n\nfor r in results:\n    if r == \"かち\":\n        point = point + 3\n    elif r == \"あいこ\":\n        point = point + 1\nprint(\"とくてんは\", point)"
   ],
   "answer": 4
  }
 ],
 [
  {
   "no": 1,
   "unit": 1,
   "step": 3,
   "kind": "prog",
   "output": "速さは 2.5\nあまりは 2",
   "choices": [
    "distance = 10\ntime = 4\n\nprint(\"速さは\", distance // time)\nprint(\"あまりは\", distance % time)",
    "distance = 10\ntime = 4\n\nprint(\"速さは\", distance // time)\nprint(\"あまりは\", distance - time)",
    "distance = 10\ntime = 4\n\nprint(\"速さは\", distance / time)\nprint(\"あまりは\", distance - time)",
    "distance = 10\ntime = 4\n\nprint(\"速さは\", distance / time)\nprint(\"あまりは\", distance % time)"
   ],
   "answer": 4
  },
  {
   "no": 2,
   "unit": 1,
   "step": 6,
   "kind": "output",
   "code": "word = \"ドン\"\nprint(word * 2 + \"！\" + word)",
   "choices": [
    "ドン！ドン",
    "ドンドン！ドン",
    "ドン2！ドン",
    "ドンドン！ドンドン"
   ],
   "answer": 2
  },
  {
   "no": 3,
   "unit": 1,
   "step": 9,
   "kind": "prog",
   "output": "<class 'float'>",
   "choices": [
    "x = 3\nprint(type(x))",
    "x = 3.0\nprint(str(x))",
    "x = 3.0\nprint(type(x))",
    "x = 3\nprint(str(x))"
   ],
   "answer": 3
  },
  {
   "no": 4,
   "unit": 2,
   "step": 15,
   "kind": "prog",
   "output": "よくできました\nつぎの問題へ",
   "choices": [
    "stars = 4\n\nif stars >= 3:\n    print(\"よくできました\")\nprint(\"つぎの問題へ\")",
    "stars = 4\n\nif stars < 3:\n    print(\"よくできました\")\nprint(\"つぎの問題へ\")",
    "stars = 4\n\nif stars >= 3:\nprint(\"よくできました\")\nprint(\"つぎの問題へ\")",
    "stars = 4\n\nif stars < 3:\nprint(\"よくできました\")\nprint(\"つぎの問題へ\")"
   ],
   "answer": 1
  },
  {
   "no": 5,
   "unit": 2,
   "step": 16,
   "kind": "prog",
   "output": "冬は セーター",
   "choices": [
    "season = \"冬\"\n\nif season == \"夏\":\n    clothes = \"Tシャツ\"\nelse:\n    clothes = \"セーター\"\nprint(season + \"は \" + clothes)",
    "season = \"冬\"\n\nif season = \"夏\":\n    clothes = \"Tシャツ\"\nelse:\n    clothes = \"セーター\"\nprint(season + \"は \" + clothes)",
    "season = \"冬\"\n\nif season = \"夏\":\n    clothes = \"Tシャツ\"\nelse:\n    clothes = \"セーター\"\nprint(season + \"は \" , clothes)",
    "season = \"冬\"\n\nif season == \"夏\":\n    clothes = \"Tシャツ\"\nelse:\n    clothes = \"セーター\"\nprint(season + \"は \" , clothes)"
   ],
   "answer": 1
  },
  {
   "no": 6,
   "unit": 2,
   "step": 17,
   "kind": "prog",
   "output": "けいひんと こうかんできます",
   "choices": [
    "tickets = 5\nneeded = 5\n\nif tickets > needed:\n    print(\"けいひんと こうかんできます\")\nelse:\n    print(\"あと\", needed - tickets, \"まい\")",
    "tickets = 5\nneeded = 6\n\nif tickets >= needed:\n    print(\"けいひんと こうかんできます\")\nelse:\n    print(\"あと\", needed - tickets, \"まい\")",
    "tickets = 5\nneeded = 5\n\nif tickets >= needed:\n    print(\"けいひんと こうかんできます\")\nelse:\n    print(\"あと\", needed - tickets, \"まい\")",
    "tickets = 5\nneeded = 6\n\nif tickets > needed:\n    print(\"けいひんと こうかんできます\")\nelse:\n    print(\"あと\", needed - tickets, \"まい\")"
   ],
   "answer": 3
  },
  {
   "no": 7,
   "unit": 2,
   "step": 18,
   "kind": "prog",
   "output": "ちょっと つかれた",
   "choices": [
    "hp = 35\n\nif hp >= 30:\n    print(\"げんき\")\nelif hp >= 50:\n    print(\"ちょっと つかれた\")\nelse:\n    print(\"ピンチ！\")",
    "hp = 35\n\nif hp >= 70:\n    print(\"げんき\")\nelif hp >= 30:\n    print(\"ちょっと つかれた\")\nelse:\n    print(\"ピンチ！\")",
    "hp = 35\n\nif hp >= 30:\n    print(\"げんき\")\nelif hp >= 30:\n    print(\"ちょっと つかれた\")\nelse:\n    print(\"ピンチ！\")",
    "hp = 35\n\nif hp >= 70:\n    print(\"げんき\")\nelif hp >= 50:\n    print(\"ちょっと つかれた\")\nelse:\n    print(\"ピンチ！\")"
   ],
   "answer": 2
  },
  {
   "no": 8,
   "unit": 2,
   "step": 20,
   "kind": "output",
   "code": "name = \"さくら\"\n\nif len(name) == 3:\n    print(name[0] + \"ちゃん\")\nelse:\n    print(name + \"さん\")\nprint(\"ようこそ\")",
   "choices": [
    "さくらさん\nようこそ",
    "さちゃん",
    "ようこそ",
    "さちゃん\nようこそ"
   ],
   "answer": 4
  },
  {
   "no": 9,
   "unit": 2,
   "step": 20,
   "kind": "prog",
   "output": "こんにちは\n10",
   "choices": [
    "message = \"こんにちは、みなさん\"\n\nprint(message[:6])\nprint(sum(message))",
    "message = \"こんにちは、みなさん\"\n\nprint(message[:5])\nprint(len(message))",
    "message = \"こんにちは、みなさん\"\n\nprint(message[:5])\nprint(sum(message))",
    "message = \"こんにちは、みなさん\"\n\nprint(message[:6])\nprint(len(message))"
   ],
   "answer": 2
  },
  {
   "no": 10,
   "unit": 2,
   "step": 19,
   "kind": "prog",
   "output": "メロン は あまい",
   "choices": [
    "fruit = \"メロン\"\n\nif (fruit == \"いちご\") and (fruit == \"メロン\"):\n    print(fruit + \" は あまい\")\nelse:\n    print(fruit + \" は すっぱい\")",
    "fruit = \"メロン\"\n\nif (fruit == \"いちご\") and (fruit = \"メロン\"):\n    print(fruit + \" は あまい\")\nelse:\n    print(fruit + \" は すっぱい\")",
    "fruit = \"メロン\"\n\nif (fruit == \"いちご\") or (fruit = \"メロン\"):\n    print(fruit + \" は あまい\")\nelse:\n    print(fruit + \" は すっぱい\")",
    "fruit = \"メロン\"\n\nif (fruit == \"いちご\") or (fruit == \"メロン\"):\n    print(fruit + \" は あまい\")\nelse:\n    print(fruit + \" は すっぱい\")"
   ],
   "answer": 4
  },
  {
   "no": 11,
   "unit": 3,
   "step": 21,
   "kind": "prog",
   "output": "1日目は 月\nさいごの日は 金",
   "choices": [
    "week = [\"月\", \"火\", \"水\", \"木\", \"金\"]\n\nprint(\"1日目は \" + week[0])\nprint(\"さいごの日は \" + week[len(week) - 1])",
    "week = [\"月\", \"火\", \"水\", \"木\", \"金\"]\n\nprint(\"1日目は \" + week[0])\nprint(\"さいごの日は \" + week[len(week)])",
    "week = [\"月\", \"火\", \"水\", \"木\", \"金\"]\n\nprint(\"1日目は \" + week[1])\nprint(\"さいごの日は \" + week[len(week) - 1])",
    "week = [\"月\", \"火\", \"水\", \"木\", \"金\"]\n\nprint(\"1日目は \" + week[1])\nprint(\"さいごの日は \" + week[len(week)])"
   ],
   "answer": 1
  },
  {
   "no": 12,
   "unit": 3,
   "step": 24,
   "kind": "prog",
   "output": "いちばん はやいのは 9.5 びょう\nぜんいんで 3 人",
   "choices": [
    "times = [9.8, 10.2, 9.5]\n\nprint(\"いちばん はやいのは\", max(times), \"びょう\")\nprint(\"ぜんいんで\", len(times), \"人\")",
    "times = [9.8, 10.2, 9.5]\n\nprint(\"いちばん はやいのは\", min(times), \"びょう\")\nprint(\"ぜんいんで\", sum(times), \"人\")",
    "times = [9.8, 10.2, 9.5]\n\nprint(\"いちばん はやいのは\", min(times), \"びょう\")\nprint(\"ぜんいんで\", len(times), \"人\")",
    "times = [9.8, 10.2, 9.5]\n\nprint(\"いちばん はやいのは\", max(times), \"びょう\")\nprint(\"ぜんいんで\", sum(times), \"人\")"
   ],
   "answer": 3
  },
  {
   "no": 13,
   "unit": 3,
   "step": 25,
   "kind": "prog",
   "output": "[60, 75, 90]\n60",
   "choices": [
    "scores = [60, 90, 75]\n\nnew_scores = len(scores)\nprint(new_scores)\nprint(scores[0])",
    "scores = [60, 90, 75]\n\nnew_scores = sorted(scores)\nprint(new_scores)\nprint(scores[1])",
    "scores = [60, 90, 75]\n\nnew_scores = sorted(scores)\nprint(new_scores)\nprint(scores[0])",
    "scores = [60, 90, 75]\n\nnew_scores = len(scores)\nprint(new_scores)\nprint(scores[1])"
   ],
   "answer": 3
  },
  {
   "no": 14,
   "unit": 3,
   "step": 25,
   "kind": "prog",
   "output": "['ノート', 'かさ']\n2",
   "choices": [
    "bag = [\"ノート\"]\nweather = \"雨\"\n\nif weather == \"雨\":\n    bag.append(\"かさ\")\nprint(bag)\nprint(len(bag))",
    "bag = [\"ノート\"]\nweather = \"雨\"\n\nif weather == \"雨\":\n    bag.index(\"かさ\")\nprint(bag)\nprint(len(bag))",
    "bag = [\"ノート\"]\nweather = \"雨\"\n\nif weather == \"雨\":\n    bag.index(\"かさ\")\nprint(bag)\nprint(len(weather))",
    "bag = [\"ノート\"]\nweather = \"雨\"\n\nif weather == \"雨\":\n    bag.append(\"かさ\")\nprint(bag)\nprint(len(weather))"
   ],
   "answer": 1
  },
  {
   "no": 15,
   "unit": 3,
   "step": 27,
   "kind": "prog",
   "output": "34\n7",
   "choices": [
    "a = \"3\"\nb = \"4\"\n\nprint(a * b)\nprint(int(a + b))",
    "a = \"3\"\nb = \"4\"\n\nprint(a + b)\nprint(int(a + b))",
    "a = \"3\"\nb = \"4\"\n\nprint(a * b)\nprint(int(a) + int(b))",
    "a = \"3\"\nb = \"4\"\n\nprint(a + b)\nprint(int(a) + int(b))"
   ],
   "answer": 4
  },
  {
   "no": 16,
   "unit": 3,
   "step": 28,
   "kind": "prog",
   "output": "1週間は何日？\nこたえ：7",
   "choices": [
    "quiz = [\"日本の首都は？\", \"1週間は何日？\"]\nanswer = [\"東京\", 7]\nnum = 1\n\nprint(quiz[num])\nprint(\"こたえ：\" + answer[num])",
    "quiz = [\"日本の首都は？\", \"1週間は何日？\"]\nanswer = [\"東京\", \"7\"]\nnum = 1\n\nprint(quiz[num])\nprint(\"こたえ：\" + answer[num])",
    "quiz = [\"日本の首都は？\", \"1週間は何日？\"]\nanswer = [\"東京\", 7]\nnum = 1\n\nprint(quiz[num])\nprint(\"こたえ：\" + answer[num - 1])",
    "quiz = [\"日本の首都は？\", \"1週間は何日？\"]\nanswer = [\"東京\", \"7\"]\nnum = 1\n\nprint(quiz[num])\nprint(\"こたえ：\" + answer[num - 1])"
   ],
   "answer": 2
  },
  {
   "no": 17,
   "unit": 4,
   "step": 30,
   "kind": "prog",
   "output": "がんばれ！\nがんばれ！\nがんばれ！",
   "choices": [
    "for i in range(3):\n    print(がんばれ！)",
    "for i in range(4):\n    print(\"がんばれ！\")",
    "for i in range(4):\n    print(がんばれ！)",
    "for i in range(3):\n    print(\"がんばれ！\")"
   ],
   "answer": 4
  },
  {
   "no": 18,
   "unit": 4,
   "step": 32,
   "kind": "prog",
   "output": "1 ばんめの 人\n2 ばんめの 人\n3 ばんめの 人",
   "choices": [
    "for i in range(4):\n    print(i + 1, \"ばんめの 人\")",
    "for i in range(3):\n    print(i, \"ばんめの 人\")",
    "for i in range(3):\n    print(i + 1, \"ばんめの 人\")",
    "for i in range(4):\n    print(i, \"ばんめの 人\")"
   ],
   "answer": 3
  },
  {
   "no": 19,
   "unit": 4,
   "step": 33,
   "kind": "prog",
   "output": "読んだページは 35",
   "choices": [
    "pages = [12, 8, 15]\ntotal = 0\n\nfor p in pages:\n    total = total + p\nprint(\"読んだページは\", total)",
    "pages = [12, 8, 15]\ntotal = 1\n\nfor p in pages:\n    total = total + p\nprint(\"読んだページは\", total)",
    "pages = [12, 8, 15]\ntotal = 1\n\nfor p in pages:\n    total = p\nprint(\"読んだページは\", total)",
    "pages = [12, 8, 15]\ntotal = 0\n\nfor p in pages:\n    total = p\nprint(\"読んだページは\", total)"
   ],
   "answer": 1
  },
  {
   "no": 20,
   "unit": 4,
   "step": 33,
   "kind": "prog",
   "output": "えんぴつ は 買えます\nけしゴム は 買えます",
   "choices": [
    "items = [\"えんぴつ\", \"けしゴム\", \"じょうぎ\"]\nprices = [80, 100, 150]\nmoney = 100\n\nfor i in range(len(items)):\n    if prices[i] < money:\n        print(prices[i] + \" は 買えます\")",
    "items = [\"えんぴつ\", \"けしゴム\", \"じょうぎ\"]\nprices = [80, 100, 150]\nmoney = 100\n\nfor i in range(len(items)):\n    if prices[i] <= money:\n        print(items[i] + \" は 買えます\")",
    "items = [\"えんぴつ\", \"けしゴム\", \"じょうぎ\"]\nprices = [80, 100, 150]\nmoney = 100\n\nfor i in range(len(items)):\n    if prices[i] < money:\n        print(items[i] + \" は 買えます\")",
    "items = [\"えんぴつ\", \"けしゴム\", \"じょうぎ\"]\nprices = [80, 100, 150]\nmoney = 100\n\nfor i in range(len(items)):\n    if prices[i] <= money:\n        print(prices[i] + \" は 買えます\")"
   ],
   "answer": 2
  },
  {
   "no": 21,
   "unit": 4,
   "step": 34,
   "kind": "prog",
   "output": "あく手の回数は 6",
   "choices": [
    "total = 0\n\nfor a in range(2):\n    for b in range(3):\n        total = total + 1\nprint(\"あく手の回数は\", total)",
    "total = 0\n\nfor a in range(3):\n    for b in range(3):\n        total = total + 1\nprint(\"あく手の回数は\", total)",
    "total = 0\n\nfor a in range(3):\n    for b in range(4):\n        total = total + 1\nprint(\"あく手の回数は\", total)",
    "total = 0\n\nfor a in range(2):\n    for b in range(4):\n        total = total + 1\nprint(\"あく手の回数は\", total)"
   ],
   "answer": 1
  },
  {
   "no": 22,
   "unit": 4,
   "step": 35,
   "kind": "prog",
   "output": "きすうは 2 こ",
   "choices": [
    "numbers = [4, 7, 10, 13, 16]\ncount = 0\n\nfor n in numbers:\n    if n % 3 == 0:\n        count = count + 1\nprint(\"きすうは\", count, \"こ\")",
    "numbers = [4, 7, 10, 13, 16]\ncount = 0\n\nfor n in numbers:\n    if n % 2 != 0:\n        count = count + 1\nprint(\"きすうは\", count, \"こ\")",
    "numbers = [4, 7, 10, 13, 16]\ncount = 0\n\nfor n in numbers:\n    if n % 2 == 0:\n        count = count + 1\nprint(\"きすうは\", count, \"こ\")",
    "numbers = [4, 7, 10, 13, 16]\ncount = 0\n\nfor n in numbers:\n    if n % 3 != 0:\n        count = count + 1\nprint(\"きすうは\", count, \"こ\")"
   ],
   "answer": 2
  },
  {
   "no": 23,
   "unit": 4,
   "step": 36,
   "kind": "prog",
   "output": "くつでは ない\nぼうしでは ない\n3 ばんめの はこに ありました",
   "choices": [
    "boxes = [\"くつ\", \"ぼうし\", \"かぎ\", \"てぶくろ\"]\n\nfor i in range(len(boxes)):\n    if boxes[i] == \"かぎ\":\n        print(i, \"ばんめの はこに ありました\")\n        continue\n    print(boxes[i] + \"では ない\")",
    "boxes = [\"くつ\", \"ぼうし\", \"かぎ\", \"てぶくろ\"]\n\nfor i in range(len(boxes)):\n    if boxes[i] == \"かぎ\":\n        print(i, \"ばんめの はこに ありました\")\n        break\n    print(boxes[i] + \"では ない\")",
    "boxes = [\"くつ\", \"ぼうし\", \"かぎ\", \"てぶくろ\"]\n\nfor i in range(len(boxes)):\n    if boxes[i] == \"かぎ\":\n        print(i + 1, \"ばんめの はこに ありました\")\n        continue\n    print(boxes[i] + \"では ない\")",
    "boxes = [\"くつ\", \"ぼうし\", \"かぎ\", \"てぶくろ\"]\n\nfor i in range(len(boxes)):\n    if boxes[i] == \"かぎ\":\n        print(i + 1, \"ばんめの はこに ありました\")\n        break\n    print(boxes[i] + \"では ない\")"
   ],
   "answer": 4
  },
  {
   "no": 24,
   "unit": 4,
   "step": 37,
   "kind": "prog",
   "output": "4 日目に 1600 円",
   "choices": [
    "money = 100\nday = 1\n\nwhile money < 1000:\n    money = money * 2\n    day = day + 1\nprint(day, \"日目に\", money, \"円\")",
    "money = 100\nday = 0\n\nwhile money > 1000:\n    money = money * 2\n    day = day + 1\nprint(day, \"日目に\", money, \"円\")",
    "money = 100\nday = 0\n\nwhile money < 1000:\n    money = money * 2\n    day = day + 1\nprint(day, \"日目に\", money, \"円\")",
    "money = 100\nday = 1\n\nwhile money > 1000:\n    money = money * 2\n    day = day + 1\nprint(day, \"日目に\", money, \"円\")"
   ],
   "answer": 3
  },
  {
   "no": 25,
   "unit": 4,
   "step": 39,
   "kind": "prog",
   "output": "ゆうしょう！\nかった回数は 2",
   "choices": [
    "rounds = [\"かち\", \"かち\", \"まけ\"]\nwins = 0\n\nfor r in rounds:\n    if r == \"かち\":\n        wins = wins + 1\n\nif wins >= 2:\n    print(\"ゆうしょう！\")\nelse:\n    print(\"おしい！\")\nprint(\"かった回数は\", len(rounds))",
    "rounds = [\"かち\", \"かち\", \"まけ\"]\nwins = 0\n\nfor r in rounds:\n    if r == \"かち\":\n        wins = wins + 1\n\nif wins >= 2:\n    print(\"ゆうしょう！\")\nelse:\n    print(\"おしい！\")\nprint(\"かった回数は\", wins)",
    "rounds = [\"かち\", \"かち\", \"まけ\"]\nwins = 0\n\nfor r in rounds:\n    if r == \"かち\":\n        wins = wins + 1\n\nif wins > 2:\n    print(\"ゆうしょう！\")\nelse:\n    print(\"おしい！\")\nprint(\"かった回数は\", wins)",
    "rounds = [\"かち\", \"かち\", \"まけ\"]\nwins = 0\n\nfor r in rounds:\n    if r == \"かち\":\n        wins = wins + 1\n\nif wins > 2:\n    print(\"ゆうしょう！\")\nelse:\n    print(\"おしい！\")\nprint(\"かった回数は\", len(rounds))"
   ],
   "answer": 2
  }
 ]
]
