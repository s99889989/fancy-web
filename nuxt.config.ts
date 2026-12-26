import type { NuxtPage } from 'nuxt/schema'

// 分享預覽圖需要完整網址
const siteUrl = 'https://minecraft-fancy-web.netlify.app'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['@pinia/nuxt'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  hooks: {
    // 各產品 pages/ 資料夾裡的是內容元件，由 DocsShell 顯示，不需要各自一條網址
    'pages:extend'(pages: NuxtPage[]) {
      const isRoute = (file = '') => {
        const path = file.replace(/\\/g, '/').split('/pages/').slice(1)
        return path.length === 1 && /(Index|index)\.vue$/.test(path[0]!)
      }
      pages.splice(0, pages.length, ...pages.filter(page => isRoute(page.file)))
    },
  },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'FancyWeb',
      meta: [
        { name: 'description', content: 'FancyWeb' },
        { property: 'og:title', content: 'FancyWeb' },
        { property: 'og:description', content: 'FancyWeb' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'FancyWeb' },
        { property: 'og:image', content: `${siteUrl}/og.png` },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'FancyWeb' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'theme-color', content: '#2176f3' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      script: [
        {
          // 在畫面出現前套用深色模式，避免閃白
          innerHTML: `(function(){try{var d=localStorage.getItem('dark_mode');if(d==='true'||(d===null&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`,
          tagPosition: 'head',
        },
      ],
    },
  },
})
