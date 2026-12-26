<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Particle</p>
  <p class="text-2xl text-red-500">{{ t(['Action：Particle', '動作：粒子特效', '动作：粒子特效', 'アクション: パーティクル', '액션: 파티클']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Create particles at the specified location.', '在指定座標創造粒子特效。', '在指定座标创造粒子特效。', '指定した座標にパーティクルを生成します。', '지정한 좌표에 파티클을 만듭니다.']) }}</p>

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
          <p class="text-base dark:text-white">Function</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">fc</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Either add or remove. Remove hides that particle completely.', '分為增加和移除，移除是完全看不到該粒子特效。', '分为增加和移除，移除是完全看不到该粒子特效。', '追加と削除があります。削除すると、そのパーティクルはまったく見えなくなります。', '추가와 제거가 있으며, 제거하면 해당 파티클이 전혀 보이지 않습니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">One</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Particle</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">p</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"><a href="https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Particle.html" target="_blank">{{ t(['The name of the particle.', '粒子名稱。', '粒子名称。', 'パーティクルの名前。', '파티클 이름.']) }}</a></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">REDSTONE</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ParticleData</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">PData</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The secondary attribute of the particle, for REDSTONE, blocks and item breaking.', '粒子的副屬性，用於 REDSTONE、方塊和物品破壞。', '粒子的副属性，用于 REDSTONE、方块和物品破坏。', 'パーティクルの副属性。REDSTONE、ブロック、アイテム破壊で使います。', '파티클의 보조 속성. REDSTONE, 블록, 아이템 파괴에 사용합니다.']) }} (<a href="https://www.rapidtables.com/web/color/RGB_Color.html" target="_blank">{{ t(['Color', '顏色', '颜色', '色', '색상']) }}</a>, <a href="https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html" target="_blank">{{ t(['Material', '材質', '材质', '素材', '재질']) }}</a>)</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Extra</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">e</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The speed of the particles.', '粒子的速度。', '粒子的速度。', 'パーティクルの速度。', '파티클 속도.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Count</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">c</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The number of particles.', '粒子的數量。', '粒子的数量。', 'パーティクルの数。', '파티클 수.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">10</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">LocationOffset</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">LocOff</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Particle spread. (Up and down from the center)', '粒子擴散。(從中心點上下擴散)', '粒子扩散。(从中心点上下扩散)', 'パーティクルの拡散。(中心点から上下に広がります)', '파티클 확산. (중심점에서 위아래로 퍼집니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0|0|0</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-3xl text-red-500 pt-10">{{ t(['Image attributes', '圖片屬性', '图片属性', '画像の属性', '이미지 속성']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Attribute', '屬性名稱', '属性名称', '属性名', '속성 이름']) }}</p>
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
          <p class="text-base dark:text-white">IMG</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The name of the image to use. (PNG only)', '要使用的圖片名稱。(限定PNG格式)', '要使用的图片名称。(限定PNG格式)', '使用する画像の名前。(PNG 形式のみ)', '사용할 이미지 이름. (PNG 형식만)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">IMGSize</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Scale of the image after it is converted to particles.', '圖片轉成粒子後的位置進行縮放。', '图片转成粒子后的位置进行缩放。', 'パーティクルに変換した画像の拡大率。', '파티클로 변환한 이미지의 크기 배율.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">IMGRotAngle</p>
        </th>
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

  <p class="text-3xl text-red-500 pt-10">{{ t(['Function', '功能', '功能', '機能', '기능']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Attribute', '屬性名稱', '属性名称', '属性名', '속성 이름']) }}</p>
        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>

      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Remove</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Remove particles.', '移除粒子。', '移除粒子。', 'パーティクルを削除します。', '파티클을 제거합니다.']) }}</p>
        </td>

      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">One</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['A single particle.', '一個點的粒子。', '一个点的粒子。', '1 点のパーティクル。', '한 점의 파티클.']) }}</p>
        </td>

      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">IMG</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Image particles.', '圖片粒子。', '图片粒子。', '画像のパーティクル。', '이미지 파티클.']) }}</p>
        </td>

      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white pt-5">{{ t(['Show colored particles on the target.', '對目標顯示顏色粒子效果。', '对目标显示颜色粒子效果。', '対象に色付きパーティクルを表示します。', '대상에게 색상 파티클을 표시합니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Particle-RedStone:
  Action:
  - Particle[particle=REDSTONE;PData=FF00FF;extra=0.15;count=2000;LocAdd=0|1.8|0;LocOff=0|1|0] @=target</code>
  </pre>

  <p class="text-2xl dark:text-white pt-5">{{ t(['Remove particle effects.', '移除粒子效果。', '移除粒子效果。', 'パーティクル効果を削除します。', '파티클 효과를 제거합니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Particle-Remove:
  Action:
  - Particle[Function=remove;particle=DAMAGE_INDICATOR]</code>
  </pre>

  <p class="text-2xl dark:text-white pt-5">{{ t(['Show block breaking particles on the target.', '對目標顯示方塊破壞粒子效果。', '对目标显示方块破坏粒子效果。', '対象にブロック破壊のパーティクルを表示します。', '대상에게 블록 파괴 파티클을 표시합니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Particle-Block_Crack:
  Action:
  - Particle[particle=BLOCK_CRACK;PData=REDSTONE_BLOCK;extra=0;count=20;LocAdd=0|1.8|0;LocOff=0|1|0] @=target</code>
  </pre>

  <p class="text-2xl dark:text-white pt-5">{{ t(['Show item breaking particles on the target.', '對目標顯示物品破壞粒子效果。', '对目标显示物品破坏粒子效果。', '対象にアイテム破壊のパーティクルを表示します。', '대상에게 아이템 파괴 파티클을 표시합니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Particle-Item_Crack:
  Action:
  - Particle[particle=ITEM_CRACK;PData=CHEST;extra=0;count=50;LocAdd=0|1.8|0;LocOff=0|1|0] @=target</code>
  </pre>

  <p class="text-2xl dark:text-white pt-5">{{ t(['Show the image named Hat as particles and rotate it.', '對名為Hat的圖片轉成粒子顯示，並進行旋轉。', '对名为Hat的图片转成粒子显示，并进行旋转。', 'Hat という画像をパーティクルに変換して表示し、回転させます。', 'Hat이라는 이미지를 파티클로 바꿔 표시하고 회전시킵니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Particle-Png:
  Action:
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=0|40|0;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target
  - Delay 5
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=20|40|0;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target
  - Delay 5
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=40|40|0;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target
  - Delay 5
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=60|40|0;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target
  - Delay 5
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=80|0|0;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target
  - Delay 5
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=100|0|50;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target
  - Delay 5
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=120|0|50;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target
  - Delay 5
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=140|0|50;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target
  - Delay 5
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=160|0|50;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target
  - Delay 5
  - Particle[fc=IMG;IMG=Hat;IMGSize=0.2;IMGRotAngle=180|0|50;IMGTargetAngel=false;count=1;LocAdd=0|2|0] @=target</code>
  </pre>

  <div class="grid grid-cols-1 lg:grid-cols-2 pt-5">
    <div class="aspect-w-16 aspect-h-9">
      <iframe loading="lazy" title="YouTube" src="https://www.youtube.com/embed/Yk9HZ3LOISY?si=jwsOO5XUdPeMoadb" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
  </div>

  <br/><br/><br/>
</template>

<style scoped>

</style>