import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

// ページの作り直し（ISR）は使っていないので、R2 や KV の入れ物は作らない。
// 組み立てのときにできたページは、そのまま静的ファイルから配る（毎回作り直すと、サーバーの処理時間がふえる）。
// buildCommand：部品の差しかえ（next.config.ts の webpack）を効かせるため webpack で組み立て、サイトマップも作り直す
export default {
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  buildCommand: 'npm run build:worker',
};
