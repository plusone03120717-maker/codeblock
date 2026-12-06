// Python ナビのエディター用：ブラウザの中で Python（Pyodide）を動かす係。
// 画面（PyEditor）とはメッセージでやりとりする。
//   画面 → 係：run（ファイルと実行するファイル名）／input（ターミナルで打った答え）／tk-event（アプリの窓のボタンなど）
//   係 → 画面：ready／stdout／stderr／input-request／done／tk-render／tk-message
import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v0.28.3/full/pyodide.mjs";

const decoder = new TextDecoder();
let pyodide = null;
let pendingInput = null;
let pillowLoaded = false;

function post(msg) {
  self.postMessage(msg);
}

// 出力（stdout・stderr）は、OUT_GAP_MS の間に OUT_BURST 回までは、書いたらすぐ送る（ふつうのプログラムは今までと同じ見え方）。
// それより多いと（while True: print(1) など。1行ずつ送ると1秒に数十万回になり、画面が固まる・2026-12-06）、
// ためておいて、前に送ってから OUT_GAP_MS たったら、まとめて送る。
// ためた分は、次の出力・input・終わり・アプリの窓を出す前・アプリの窓のボタンのあと・time.sleep の前に必ず送る
const OUT_GAP_MS = 16;
const OUT_BURST = 8;
let outKind = null;
let outBuf = "";
let lastOutPost = 0;
let burstStart = 0;
let burstPosts = 0;

function flushOut() {
  if (!outBuf) return;
  post({ type: outKind, text: outBuf });
  outBuf = "";
  lastOutPost = performance.now();
}

function writeOut(kind, text) {
  if (outKind !== kind) {
    flushOut();
    outKind = kind;
  }
  outBuf += text;
  const now = performance.now();
  if (now - burstStart >= OUT_GAP_MS) {
    burstStart = now;
    burstPosts = 0;
  }
  if (burstPosts < OUT_BURST || now - lastOutPost >= OUT_GAP_MS) {
    burstPosts++;
    flushOut();
  }
}

function requestInput(prompt) {
  flushOut();
  return new Promise((resolve) => {
    pendingInput = resolve;
    post({ type: "input-request", prompt });
  });
}

// アプリの窓・メッセージの窓を出す前に、ためている出力を送る（その前の print より先に窓が出ないように）
function tkRender(treeJson) {
  flushOut();
  post({ type: "tk-render", tree: JSON.parse(treeJson) });
}

function tkMessage(kind, title, text) {
  flushOut();
  post({ type: "tk-message", kind, title, text });
}

async function boot() {
  pyodide = await loadPyodide({
    indexURL: "https://cdn.jsdelivr.net/pyodide/v0.28.3/full/",
  });
  pyodide.setStdout({
    write: (buf) => {
      writeOut("stdout", decoder.decode(buf));
      return buf.length;
    },
  });
  pyodide.setStderr({
    write: (buf) => {
      writeOut("stderr", decoder.decode(buf));
      return buf.length;
    },
  });
  pyodide.globals.set("__navi_request_input", requestInput);
  pyodide.globals.set("__navi_tk_render", tkRender);
  pyodide.globals.set("__navi_tk_message", tkMessage);
  pyodide.globals.set("__navi_flush_out", flushOut);

  // tkinter の代わり（アプリの窓）を読みこむ
  const shim = await (await fetch(new URL("./tkinter_shim.py", import.meta.url))).text();
  pyodide.FS.mkdirTree("/navi/tkinter");
  pyodide.FS.writeFile("/navi/tkinter/__init__.py", shim);
  pyodide.FS.writeFile("/navi/tkinter/messagebox.py", "from tkinter import _messagebox_showinfo as showinfo, _messagebox_showinfo as showwarning, _messagebox_showinfo as showerror\n");
  pyodide.FS.writeFile("/navi/tkinter/filedialog.py", "from tkinter import _askopenfilename as askopenfilename\n");
  const imagetk = await (await fetch(new URL("./imagetk_shim.py", import.meta.url))).text();
  pyodide.FS.writeFile("/navi/tkinter/_imagetk.py", imagetk);

  pyodide.runPython(`
import sys, types, builtins
sys.path.insert(0, "/navi")
from pyodide.ffi import run_sync, can_run_sync

_bridge = types.ModuleType("_navi_bridge")
_bridge.render = __navi_tk_render
_bridge.message = __navi_tk_message
_bridge.request_input = __navi_request_input
sys.modules["_navi_bridge"] = _bridge

def _navi_input(prompt=""):
    sys.stdout.flush()
    if not can_run_sync():
        raise RuntimeError("NAVI_NO_INPUT")
    return run_sync(_bridge.request_input(str(prompt)))

builtins.input = _navi_input

# 待つ前に、ためている出力を送る（「3」「2」「1」と数えるプログラムで、数字がおくれて出ないように）
import time as _navi_time
_navi_sleep = _navi_time.sleep
def _navi_sleep_flush(secs):
    sys.stdout.flush()
    sys.stderr.flush()
    __navi_flush_out()
    _navi_sleep(secs)
_navi_time.sleep = _navi_sleep_flush
`);
  post({ type: "ready" });
}

const ready = boot().catch((err) => {
  post({ type: "boot-error", message: String(err && err.message ? err.message : err) });
});

// エラーの行の文（字下げつき）を friendlyError に渡すため、動かしたファイルをおぼえておく（ステップ34）
let lastFiles = {};

async function run({ files, main }) {
  await ready;
  lastFiles = files;
  const workdir = "/home/pyodide/navi";
  pyodide.FS.mkdirTree(workdir);
  // 前の実行のファイルとモジュールを片づけてから、今のファイルを書く
  for (const name of pyodide.FS.readdir(workdir)) {
    if (name.endsWith(".py")) pyodide.FS.unlink(`${workdir}/${name}`);
  }
  for (const [name, code] of Object.entries(files)) {
    pyodide.FS.writeFile(`${workdir}/${name}`, code);
  }
  const allCode = Object.values(files).join("\n");
  if (!pillowLoaded && /\bPIL\b/.test(allCode)) {
    writeOut("stdout", "（画像の道具を準備しています…）\n");
    flushOut();
    await pyodide.loadPackage("pillow", { messageCallback: () => {}, errorCallback: () => {} });
    pillowLoaded = true;
  }
  pyodide.globals.set("__navi_main", main);
  pyodide.globals.set("__navi_workdir", workdir);
  pyodide.globals.set("__navi_user_modules", Object.keys(files).map((n) => n.replace(/\.py$/, "")));
  try {
    await pyodide.runPythonAsync(`
import os, sys, runpy
os.chdir(__navi_workdir)
if __navi_workdir not in sys.path:
    sys.path.insert(0, __navi_workdir)
for _m in list(__navi_user_modules):
    sys.modules.pop(_m, None)
import tkinter as _navi_tk
_navi_tk._reset()
try:
    import PIL
    import tkinter._imagetk as _navi_imagetk
    sys.modules["PIL.ImageTk"] = _navi_imagetk
    PIL.ImageTk = _navi_imagetk
except ImportError:
    pass
runpy.run_path(__navi_main, run_name="__main__")
`);
    const appOpen = pyodide.runPython("import tkinter as _t; _t._app_open()");
    flushOut();
    post({ type: "done", ok: true, appOpen });
  } catch (err) {
    flushOut();
    post({ type: "done", ok: false, error: describeError(err, main) });
  }
}

// エラーを「種類・行・元の文」に分ける（やさしい説明は画面の側で作る）
function describeError(err, main) {
  const text = String(err && err.message ? err.message : err);
  const lines = text.trim().split("\n");
  const last = lines[lines.length - 1] || "";
  const m = last.match(/^(\w+(?:Error|Exception|Interrupt)?):\s?(.*)$/);
  let line = null;
  let file = null;
  const re = /File "([^"]+)", line (\d+)/g;
  let hit;
  while ((hit = re.exec(text))) {
    const f = hit[1].split("/").pop();
    if (!hit[1].startsWith("/lib/") && !hit[1].startsWith("<exec>") && !hit[1].startsWith("/navi/")) {
      file = f;
      line = Number(hit[2]);
    }
  }
  // 自分のファイルの行だけを残した、短い traceback
  const userTrace = [];
  let keep = false;
  for (const l of lines) {
    const fm = l.match(/File "([^"]+)"/);
    if (fm) keep = !fm[1].startsWith("/lib/") && !fm[1].startsWith("<") && !fm[1].startsWith("/navi/");
    if (keep && l !== last) userTrace.push(l.replace(/\/home\/pyodide\/navi\//g, ""));
  }
  if (last) userTrace.push(last);
  // Python のエラーの文は行の頭の字下げを消すので、ファイルから、エラーの行とその上の行をそのまま取る（ステップ34）
  const src = file && typeof lastFiles[file] === "string" ? lastFiles[file].split("\n") : null;
  return {
    type: m ? m[1] : "Error",
    message: m ? m[2] : last,
    file: file || main,
    line,
    trace: userTrace.join("\n"),
    lineText: src && line ? src[line - 1] : undefined,
    prevLineText: src && line && line > 1 ? src[line - 2] : undefined,
    // エラーの行より上の行（ステップ37：while で数えていて print(i) と書いたかを見る）
    aboveText: src && line && line > 1 ? src.slice(0, line - 1).join("\n") : undefined,
  };
}

self.onmessage = async (e) => {
  const msg = e.data;
  if (msg.type === "run") {
    await run(msg);
  } else if (msg.type === "input") {
    const resolve = pendingInput;
    pendingInput = null;
    if (resolve) resolve(msg.value);
  } else if (msg.type === "tk-event") {
    await ready;
    try {
      pyodide.globals.set("__navi_event", pyodide.toPy(msg));
      await pyodide.runPythonAsync("import tkinter as _t; _t._dispatch(__navi_event)");
      flushOut();
    } catch (err) {
      flushOut();
      post({ type: "done", ok: false, error: describeError(err, "") });
    }
  }
};
