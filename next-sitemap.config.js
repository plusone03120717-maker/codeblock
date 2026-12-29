/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: (process.env.SITE_URL || 'https://codeblock.jp').replace(/\/+$/, ''),
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  // Python ナビ（新しいコース）・管理画面・引っ越しの画面は検索に出さない
  exclude: ['/navi', '/navi/*', '/admin', '/admin/*', '/move', '/move/*'],
  outDir: './public',
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/navi', '/move'],
      },
    ],
  },
};
