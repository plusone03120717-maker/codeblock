// Cloudflare Workers 向けの組み立てのときだけ、サーバー側の 'firebase/firestore' をこれに差しかえる（next.config.ts）。
// ふつうの Firestore は Workers で2回目の呼び出しから止まるので、lite 版を使う（PLUS Navi で確かめた・2026-12-24）。
// ブラウザー側は、今までどおりの firebase/firestore のまま
export * from 'firebase/firestore/lite'

export function onSnapshot(): never {
  throw new Error('onSnapshot はブラウザー専用です')
}
