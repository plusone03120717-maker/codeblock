import path from "node:path";
import type { NextConfig } from "next";

// Cloudflare Workers 向けの組み立て（scripts/cf.mjs が CF_BUILD を付ける）。ふだんの組み立て（Vercel）は変わらない
const forWorker = Boolean(process.env.CF_BUILD);

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  // Workers では画像の最適化サービスを使わず、元のファイルを配る
  ...(forWorker ? { images: { unoptimized: true } } : {}),
  // Workers では動くときに SITE_URL がないので、組み立てのときの値を入れておく
  ...(forWorker && process.env.SITE_URL ? { env: { SITE_URL: process.env.SITE_URL } } : {}),
};

if (forWorker) {
  nextConfig.webpack = (config, { isServer }) => {
    if (!isServer) return config;
    config.resolve.alias = {
      ...config.resolve.alias,
      "firebase/firestore$": path.resolve(process.cwd(), "src/lib/workers/firestore-client.ts"),
    };
    // Next.js が別名より先に「外の部品」にするので、そこからも外す。外す関数は Promise を返す（undefined だと黙って止まる）
    const replaced = /^firebase\/firestore$/;
    config.externals = [config.externals].flat().map((external: unknown) =>
      typeof external === "function"
        ? (ctx: { request?: string }) =>
            replaced.test(ctx.request ?? "") ? Promise.resolve() : external(ctx)
        : external
    );
    return config;
  };
}

export default nextConfig;
