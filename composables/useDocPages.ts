/**
 * 文件頁切換。目前頁面記在網址的 ?page=，所以可以分享連結、使用上一頁。
 * 各產品的 useXxxPages store 都共用這個實作。
 */
export const useDocPages = () => {
  const router = useRouter()
  const setPage = (page: string) => router.push({ path: router.currentRoute.value.path, query: { page } })
  return { setPage }
}
