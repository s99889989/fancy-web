<script setup lang="ts">
const { t } = useLang()
</script>

<template>

  <p class="text-4xl dark:text-white">ModGUI</p>

  <p class="text-2xl dark:text-white">{{ t(['Create a GUI and show it in the middle of the screen.', '建立一個介面，並顯示在畫面中間。', '建立一个界面，并显示在画面中间。', 'GUI を作成し、画面中央に表示します。', 'GUI를 만들어 화면 가운데에 표시합니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModGUI modGUI = ModGUI.ModGUIBuilder.getInstance()
			.setGui_id("Test")
			.setPosition(5)
			.setImage("https://i.imgur.com/Rf9Tizv.png")
			.build();</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Create a button and run something when it is pressed', '建立按鈕並執行按下動作', '建立按钮并执行按下动作', 'ボタンを作成し、押したときの動作を実行します', '버튼을 만들고 누를 때 동작을 실행합니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModButton modButton = ModButton.ModButtonBuilder.getInstance()
			.setImage_on("https://i.imgur.com/9q8FpAt.png")
			.setImage_off("https://i.imgur.com/VmfhCq2.png")
			.setDisplay_name("Click on")
			.setPosition(1)
			.setY(25)
			.build();
		modButton.onButtonClick(clickButton -> {
			modText.setText(1, "Button: "+modTextField.getText());
			modGUI.updata(player);
		});</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Create an image', '建立圖片', '建立图片', '画像を作成します', '이미지를 만듭니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModImage modImage = ModImage.ModImageBuilder.getInstance()
			.setImage("https://i.imgur.com/5B9nsam.png")
			.setPosition(5)
			.setWidth(40)
			.setHeight(40)
			.build();</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Create a text list', '建立文字列表', '建立文字列表', 'テキストリストを作成します', '텍스트 목록을 만듭니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModText modText = ModText.ModTextBuilder.getInstance()
			.addTextList("§3Add content:")
			.setScale(2F)
			.setAlign(1)
			.setRow_height(8)
			.setPosition(1)
			.setX(85)
			.build();</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Create a text field and read the input', '建立輸入框並查看輸入', '建立输入框并查看输入', '入力欄を作成し、入力内容を確認します', '입력란을 만들고 입력을 확인합니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModTextField modTextField = ModTextField.ModTextFieldBuilder.getInstance()
			.setObject_name("text1")
			.setImage("https://i.imgur.com/wh32c81.png")
			.setPosition(1)
			.setHeight(20)
			.setWidth(80)
			.build();
		modTextField.onEndInput(modTextField1 -> {
			modText.setText(1, "Input box: "+modTextField1.getText());
			modGUI.updata(player);
		});</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Create an item and place it at the top right, left, right, bottom left, bottom or bottom right.', '建立1個物品並把顯示位置放在靠右上、左、右、左下、下、右下。', '建立1个物品并把显示位置放在靠右上、左、右、左下、下、右下。', 'アイテムを 1 つ作成し、右上、左、右、左下、下、右下に配置します。', '아이템 하나를 만들고 표시 위치를 오른쪽 위, 왼쪽, 오른쪽, 왼쪽 아래, 아래, 오른쪽 아래로 둡니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ItemStack itemStack = new ItemStack(Material.COAL_ORE);
		List&lt;String> arrayList = new ArrayList&lt;>();
		arrayList.add("1");
		arrayList.add("2");
		arrayList.add("3");
		itemStack.setLore(arrayList);
		float sc = 2F;
		ModItem modItem3 = ModItem.ModItemBuilder.getInstance().setPlayer(player).setItemStack(itemStack).setPosition(3).setScale(sc).build();
		ModItem modItem4 = ModItem.ModItemBuilder.getInstance().setPlayer(player).setItemStack(itemStack).setPosition(4).setScale(sc).build();
		ModItem modItem6 = ModItem.ModItemBuilder.getInstance().setPlayer(player).setItemStack(itemStack).setPosition(6).setScale(sc).build();
		ModItem modItem7 = ModItem.ModItemBuilder.getInstance().setPlayer(player).setItemStack(itemStack).setPosition(7).setScale(sc).build();
		ModItem modItem8 = ModItem.ModItemBuilder.getInstance().setPlayer(player).setItemStack(itemStack).setPosition(8).setScale(sc).build();
		ModItem modItem9 = ModItem.ModItemBuilder.getInstance().setPlayer(player).setItemStack(itemStack).setPosition(9).setScale(sc).build();</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Add the components to the GUI and show it to a player', '把組件加入介面並顯示在指定玩家的畫面上', '把组件加入界面并显示在指定玩家的画面上', 'コンポーネントを GUI に追加し、指定したプレイヤーの画面に表示します', '구성 요소를 GUI에 추가하고 지정한 플레이어의 화면에 표시합니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">modGUI
			.addComponent(modButton)
			.addComponent(modImage)
			.addComponent(modText)
			.addComponent(modTextField)
			.addComponent(modItem3)
			.addComponent(modItem4).addComponent(modItem6)
			.addComponent(modItem7).addComponent(modItem8).addComponent(modItem9)
			.open(player);</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['To update an open GUI.', '如果要更新打開的GUI。', '如果要更新打开的GUI。', '開いている GUI を更新する場合。', '열려 있는 GUI를 업데이트하려면.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">modGUI
			.addComponent(modButton)
			.addComponent(modImage)
			.addComponent(modText)
			.addComponent(modTextField)
			.addComponent(modItem3)
			.addComponent(modItem4).addComponent(modItem6)
			.addComponent(modItem7).addComponent(modItem8).addComponent(modItem9)
			.updata(player);</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Close the GUI.', '關閉GUI。', '关闭GUI。', 'GUI を閉じます。', 'GUI를 닫습니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">modGUI.close(player);</code>
  </pre>

  <div class="flex justify-center">
    <img loading="lazy" class="w-100" src="/plugins/fancy_series/fancy_gui/menu.png" alt="">
  </div>


</template>

<style scoped>

</style>