import { useLanguageControl } from '~/stores/useLanguageControl'

/** [English, 繁體中文, 简体中文]；三種語言相同時可以只寫一個字串 */
export type LangText = string | [string, string, string]

const order = ['english', 'chinese_traditional', 'chinese_simplified']

export const useLang = () => {
  const control = useLanguageControl()
  const t = (text: LangText) =>
    typeof text === 'string' ? text : text[Math.max(0, order.indexOf(control.data.language))]
  return { t, control }
}
