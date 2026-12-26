<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">ModHub</p>

  <p class="text-2xl dark:text-white">{{ t(['Create a text component', '建立文字組件', '建立文字组件', 'テキストコンポーネントを作成します', '텍스트 구성 요소를 만듭니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModText modText1 = ModText.ModTextBuilder.getInstance()
			.addTextList("§31Content 1").addTextList("§41Content 2").setObjectName("t1")
			.setScale(3F).setAlign(1).setRow_height(8).setPosition(2).build();</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Create an item component', '建立物品組件', '建立物品组件', 'アイテムコンポーネントを作成します', '아이템 구성 요소를 만듭니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ItemStack itemStack = new ItemStack(Material.COAL_ORE);
		ModItem modItem1 = ModItem.ModItemBuilder.getInstance()
			.setObjectName("1").setPlayer(player).setItemStack(itemStack)
			.setPosition(5).setScale(2).build();</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Create an image component', '建立圖片組件', '建立图片组件', '画像コンポーネントを作成します', '이미지 구성 요소를 만듭니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModImage modImage1 = ModImage.ModImageBuilder.getInstance().setImage("https://i.imgur.com/5B9nsam.png").setObject_name("i1")
			.setPosition(1).setWidth(60).setHeight(60).build();
		ModImage modImage2 = ModImage.ModImageBuilder.getInstance().setImage("https://i.imgur.com/5B9nsam.png").setObject_name("i2")
			.setPosition(3).setWidth(60).setHeight(60).build();
		ModImage modImage3 = ModImage.ModImageBuilder.getInstance().setImage("https://i.imgur.com/5B9nsam.png").setObject_name("i3")
			.setPosition(4).setWidth(60).setHeight(60).build();
		ModImage modImage4 = ModImage.ModImageBuilder.getInstance().setImage("https://i.imgur.com/5B9nsam.png").setObject_name("i4")
			.setPosition(6).setWidth(60).setHeight(60).build();
		ModImage modImage5 = ModImage.ModImageBuilder.getInstance().setImage("https://i.imgur.com/5B9nsam.png").setObject_name("i5")
			.setPosition(7).setWidth(60).setHeight(60).build();
		ModImage modImage6 = ModImage.ModImageBuilder.getInstance().setImage("https://i.imgur.com/5B9nsam.png").setObject_name("i6")
			.setPosition(8).setWidth(60).setHeight(60).build();
		ModImage modImage7 = ModImage.ModImageBuilder.getInstance().setImage("https://i.imgur.com/5B9nsam.png").setObject_name("i7")
			.setPosition(9).setWidth(60).setHeight(60).build();</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Add the components to the HUD and show it to a player. Send it again to update the content.', '把建立好的組件加入HUD，再向指定玩家顯示，要更新內容就再發送就可以。', '把建立好的组件加入HUD，再向指定玩家显示，要更新内容就再发送就可以。', '作成したコンポーネントを HUD に追加し、指定したプレイヤーに表示します。内容を更新するときは再送信します。', '만든 구성 요소를 HUD에 추가하고 지정한 플레이어에게 표시합니다. 내용을 업데이트하려면 다시 보내면 됩니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModHub modHub = ModHub.ModHubBuilder.getInstance()
			.addComponent(modImage1).addComponent(modImage2).addComponent(modImage3)
			.addComponent(modImage4).addComponent(modImage5).addComponent(modImage6)
			.addComponent(modImage7)
			.addComponent(modText1)
			.addComponent(modItem1).build();
		modHub.show(player);</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Close the display', '關閉顯示', '关闭显示', '表示を閉じます', '표시를 닫습니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModHub modHub = ModHub.ModHubBuilder.getInstance()
			.addComponent(modImage1).addComponent(modImage2).addComponent(modImage3)
			.addComponent(modImage4).addComponent(modImage5).addComponent(modImage6)
			.addComponent(modImage7)
			.addComponent(modText1)
			.addComponent(modItem1).build();
		modHub.hide(player);</code>
  </pre>

  <div class="flex justify-center">
    <img loading="lazy" class="w-100" src="/plugins/fancy_series/fancy_gui/hub.png" alt="">
  </div>


</template>

<style scoped>

</style>