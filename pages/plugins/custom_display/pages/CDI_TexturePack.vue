<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Texture Pack', '材質包', '材质包', 'リソースパック', '리소스 팩']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Texture pack', '材質包', '材质包', 'リソースパック', '리소스 팩']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Blank characters.', '空白字符。', '空白字符。', '空白文字。', '공백 문자.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['The ones on the left push text to the left, and the ones on the right push it to the right.', '左邊的是把字往左推，右邊是往右推。', '左边的是把字往左推，右边是往右推。', '左側は文字を左へ、右側は右へ押します。', '왼쪽은 글자를 왼쪽으로, 오른쪽은 오른쪽으로 밉니다.']) }}</p>

  <img loading="lazy" class="w-100" src="/plugins/custom_display/texture_pack/custom_display_texturepack_1.png" alt="">

  <p class="text-2xl dark:text-white mt-10">{{ t(['Font texture settings.', '字體材質設定。', '字体材质设置。', 'フォントテクスチャの設定。', '글꼴 텍스처 설정.']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">file</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Path of the texture to load.', '要讀取的材質路徑。', '要读取的材质路径。', '読み込むテクスチャのパス。', '불러올 텍스처 경로.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ascent</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Downward offset. It cannot be larger than height. The lower the value, the lower it is shown.', '向下偏移，最大值不能超過height，值越低顯示位置越低。', '向下偏移，最大值不能超过height，值越低显示位置越低。', '下方向のオフセット。最大値は height を超えられず、値が小さいほど下に表示されます。', '아래쪽 오프셋. 최댓값은 height를 넘을 수 없으며 값이 낮을수록 아래에 표시됩니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">height</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Texture size.', '材質大小。', '材质大小。', 'テクスチャのサイズ。', '텍스처 크기.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">chars</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The character to be converted.', '要轉換的字元。', '要转换的字符。', '変換する文字。', '변환할 문자.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <img loading="lazy" class="w-100" src="/plugins/custom_display/texture_pack/custom_display_texturepack_2.png" alt="">

  <p class="text-2xl dark:text-white mt-10">{{ t(['To push a texture up, add blank space below it.', '如果要把材質往上推，就必須在材質下方加上空白。', '如果要把材质往上推，就必须在材质下方加上空白。', 'テクスチャを上に押し上げるには、テクスチャの下に余白を追加する必要があります。', '텍스처를 위로 올리려면 텍스처 아래에 여백을 추가해야 합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['(Only font textures can be moved up or down. Text without a texture cannot)', '(要把顯示上下推必須是字體材質，沒有套材質的字無法上下推)', '(要把显示上下推必须是字体材质，没有套材质的字无法上下推)', '(上下に動かせるのはフォントテクスチャだけです。テクスチャのない文字は上下に動かせません)', '(위아래로 옮기려면 글꼴 텍스처여야 하며, 텍스처가 없는 글자는 옮길 수 없습니다)']) }}</p>

  <img loading="lazy" class="w-100 mt-10" src="/plugins/custom_display/texture_pack/custom_display_texturepack_3.png" alt="">

  <p class="text-2xl dark:text-white">{{ t(['Use several characters for one image.', '一個圖片用多個字元。', '一个图片用多个字符。', '1 枚の画像に複数の文字を割り当てます。', '이미지 하나에 여러 문자를 사용합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['The example below is based on the image above.', '以下範例是以上面圖片為範本。', '以下示例是以上面图片为范本。', '以下の例は上の画像をもとにしています。', '아래 예시는 위 이미지를 기준으로 합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Every block must be the same size.', '每個區塊必須同樣大小。', '每个区块必须同样大小。', '各ブロックは同じサイズにする必要があります。', '각 구역은 크기가 같아야 합니다.']) }}</p>

  <img loading="lazy" class="w-100" src="/plugins/custom_display/texture_pack/custom_display_texturepack_4.png" alt="">

  <p class="text-2xl dark:text-white mt-10">{{ t(['Unicode character converter', 'Unicode字元轉換工具', 'Unicode字符转换工具', 'Unicode 文字変換ツール', '유니코드 문자 변환 도구']) }}</p>

  <a class="text-3xl text-orange-300" href="https://www.ifreesite.com/unicode-ascii-ansi.htm" target="_blank">{{ t(['Tools', '工具', '工具', 'ツール', '도구']) }}</a>

  <p class="text-2xl dark:text-white">{{ t(['Use the upper one for typing and the lower one inside the texture pack.', '上方為輸入時使用，下方為材質包內使用。', '上方为输入时使用，下方为材质包内使用。', '上は入力用、下はリソースパック内で使用します。', '위쪽은 입력할 때, 아래쪽은 리소스 팩 안에서 사용합니다.']) }}</p>

  <img loading="lazy" class="w-100" src="/plugins/custom_display/texture_pack/custom_display_texturepack_5.png" alt="">

  <br/>
</template>

<style scoped>

</style>