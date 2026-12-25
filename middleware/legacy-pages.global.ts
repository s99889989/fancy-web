import { products } from '~/utils/docs'

// 舊網址（/plugins/xxx/pages/.../PageId）沒有選單，改導向產品頁的對應內容
export default defineNuxtRouteMiddleware((to) => {
  if (!to.path.includes('/pages/')) return
  const base = to.path.split('/pages/')[0]
  const product = products.find(p => p.path.slice(0, p.path.lastIndexOf('/')) === base)
  const page = to.path.split('/').filter(Boolean).pop()
  if (product && page) return navigateTo({ path: product.path, query: { page } }, { redirectCode: 301, replace: true })
})
