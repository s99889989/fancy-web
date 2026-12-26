import { contact, unrealCoreDocs } from '~/utils/docs'

// UnrealCore 的文件已移到論壇，頁面代號相同。舊網址（含 ?page= 和 /pages/ 開頭的）都轉到論壇對應的頁面
const moved: Record<string, string> = {
  UCM_Introduce: 'UnrealCoreDownLoad',
  UCM_DownLoad: 'UnrealCoreDownLoad',
  UCM_Video: 'UCP_Video',
  // 這幾頁在論壇上是 API 頁裡的分頁
  UCP_API_Install: 'UnrealCoreAPI',
  UCP_API_GUI: 'UnrealCoreAPI',
  UCP_API_HUD: 'UnrealCoreAPI',
  UCP_API_Audio: 'UnrealCoreAPI',
  UCP_API_Util: 'UnrealCoreAPI',
}

export default defineNuxtRouteMiddleware((to) => {
  const kind = to.path.match(/^\/(plugins|mods)\/unreal_core(\/|$)/)?.[1]
  if (!kind) return
  const last = to.path.includes('/pages/') ? to.path.split('/').filter(Boolean).pop() : to.query.page
  const id = String(last ?? '')
  if (id === 'UCP_Addons') return navigateTo(`${contact.forum}resources?category=2`, { external: true, redirectCode: 302 })
  const page = moved[id] ?? (/^(UnrealCore|UCP_)\w+$/.test(id) ? id : kind === 'mods' ? 'UnrealCoreDownLoad' : '')
  return navigateTo(page ? `${unrealCoreDocs}/${page}` : unrealCoreDocs, { external: true, redirectCode: 302 })
})
