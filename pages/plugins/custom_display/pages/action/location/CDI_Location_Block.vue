<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Block</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Block', '動作: 方塊', '动作: 方块', 'アクション: ブロック', '액션: 블록']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Place a block at the specified location.', '在指定位置放置方塊。', '在指定位置放置方块。', '指定した位置にブロックを設置します。', '지정한 위치에 블록을 설치합니다.']) }}</p>

  <p class="text-3xl text-red-500 pt-10">{{ t(['Attributes', '屬性', '属性', '属性', '속성']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Attribute', '屬性名稱', '属性名称', '属性名', '속성 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Aliases', '縮寫', '缩写', '省略形', '약어']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Default', '預設值', '默认值', 'デフォルト値', '기본값']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">blockdata</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">bdata</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The type of block.', '方塊的類型。', '方块的类型。', 'ブロックの種類。', '블록 종류.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">img</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The image to use. It is converted to blocks.', '要使用的圖片類型，把圖片轉為方塊顯示。', '要使用的图片类型，把图片转为方块显示。', '使用する画像。画像をブロックに変換して表示します。', '사용할 이미지. 이미지를 블록으로 바꿔 표시합니다.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['The conversion follows the settings in Other/BlockColor.yml.', '會依照Other/BlockColor.yml內的設定檔轉換。', '会依照Other/BlockColor.yml内的配置文件转换。', 'Other/BlockColor.yml の設定に従って変換されます。', 'Other/BlockColor.yml의 설정에 따라 변환됩니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">imgrotangle</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">ira</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Image rotation. In order: reference target (Self, Target), add the reference target\'s pitch, add the reference target\'s yaw, X rotation, Y rotation, Z rotation. (Angles are 0~359)', '圖片要選轉的角度，基準目標(Self、Target)、是否加上基準目標仰角、是否加上基準目標面相角、X軸旋轉、Y軸旋轉、Z軸旋轉。(旋轉角為0~359)', '图片要选转的角度，基准目标(Self、Target)、是否加上基准目标仰角、是否加上基准目标面相角、X轴旋转、Y轴旋转、Z轴旋转。(旋转角为0~359)', '画像の回転角度。順に、基準ターゲット(Self、Target)、基準ターゲットのピッチを加えるか、ヨーを加えるか、X 軸回転、Y 軸回転、Z 軸回転。(回転角は 0~359)', '이미지 회전 각도. 순서대로 기준 대상(Self, Target), 기준 대상의 피치 추가 여부, 요(Yaw) 추가 여부, X축 회전, Y축 회전, Z축 회전입니다. (회전 각도는 0~359)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">Self|true|true|0|0|0</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">DoorOpen3:
  Action:
  - block[IMG=stone5;IMGRotAngle=self|false|false|0|0|0] @LocWorld{WorldName=self;LA=-6|67|-167}
  - Delay[t=2]
  - block[IMG=stone4;IMGRotAngle=self|false|false|0|0|0] @LocWorld{WorldName=self;LA=-6|68|-167}
  - Delay[t=2]
  - block[IMG=stone3;IMGRotAngle=self|false|false|0|0|0] @LocWorld{WorldName=self;LA=-6|69|-167}
  - Delay[t=2]
  - block[IMG=stone2;IMGRotAngle=self|false|false|0|0|0] @LocWorld{WorldName=self;LA=-6|70|-167}
  - Delay[t=2]
  - block[IMG=stone;IMGRotAngle=self|false|false|0|0|0] @LocWorld{WorldName=self;LA=-6|71|-167}
  - Delay[t=2]
  - block[IMG=stone0;IMGRotAngle=self|false|false|0|0|0] @LocWorld{WorldName=self;LA=-6|72|-167}
  - Delay[t=2]
  - block[IMG=stone;IMGRotAngle=self|false|false|0|0|0] @LocWorld{WorldName=self;LA=-6|73|-167}
  - Delay[t=2]
  - block[IMG=stone0;IMGRotAngle=self|false|false|0|0|0] @LocWorld{WorldName=self;LA=-6|74|-167}
  - Delay[t=2]
  - block[IMG=stone;IMGRotAngle=self|false|false|0|0|0] @LocWorld{WorldName=self;LA=-6|75|-167}</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>