import type { LangText } from '~/composables/useLang'

export interface CommandRow { usage: string; who: 'op' | 'player' | 'all'; text: LangText }

const reload = (name: string): CommandRow => ({ usage: `/${name} reload`, who: 'op', text: ['Reload the configuration.', '重新讀取設定。', '重新读取配置。', '設定を再読み込みします。', '설정을 다시 불러옵니다.'] })
const row = (usage: string, who: CommandRow['who'], ...text: [string, string, string, string, string]): CommandRow => ({ usage, who, text })

/** 依各插件原始碼的 MainCommand 整理 */
export const commands: Record<string, CommandRow[]> = {
  fancy_core: [
    reload('fancycore'),
    row('/fancycore gui', 'op', 'Open the management menu.', '打開管理選單。', '打开管理菜单。', '管理メニューを開きます。', '관리 메뉴를 엽니다.'),
    row('/fancycore item type', 'op', 'Show the material of the item in your hand.', '顯示手上物品的材質名稱。', '显示手上物品的材质名称。', '手に持っているアイテムの素材名を表示します。', '손에 든 아이템의 재질 이름을 표시합니다.'),
    row('/fancycore item mmoitemtype', 'op', 'Show the MMOItems type of the item in your hand.', '顯示手上物品的 MMOItems 類型。', '显示手上物品的 MMOItems 类型。', '手に持っているアイテムの MMOItems タイプを表示します。', '손에 든 아이템의 MMOItems 유형을 표시합니다.'),
  ],
  fancy_pack: [reload('fancypack'), row('/fancypack gui', 'op', 'Open the management menu.', '打開管理選單。', '打开管理菜单。', '管理メニューを開きます。', '관리 메뉴를 엽니다.')],
  fancy_chat: [
    reload('fancychat'),
    row('/fancychat color', 'op', 'Open the colour menu.', '打開顏色選單。', '打开颜色菜单。', 'カラーメニューを開きます。', '색상 메뉴를 엽니다.'),
    row('/fancychat server <server>', 'op', 'Move yourself to another BungeeCord server.', '把自己傳送到 BungeeCord 的其他伺服器。', '把自己传送到 BungeeCord 的其他服务器。', '自分を BungeeCord の別のサーバーへ移動させます。', '자신을 BungeeCord의 다른 서버로 이동시킵니다.'),
  ],
  fancy_team: [reload('fancyteam'), row('/fancyteam gui', 'player', 'Open the party menu.', '打開組隊選單。', '打开组队菜单。', 'パーティーメニューを開きます。', '파티 메뉴를 엽니다.')],
  fancy_mobs: [reload('fancymobs')],
  fancy_drop: [reload('fancydrop')],
  fancy_action: [
    reload('fancyaction'),
    row('/fancyaction cast <name>', 'player', 'Fire the ~onCommand trigger with a name of your choice.', '以指定名稱觸發 ~onCommand。', '以指定名称触发 ~onCommand。', '指定した名前で ~onCommand トリガーを発動します。', '지정한 이름으로 ~onCommand 트리거를 실행합니다.'),
  ],
  fancy_item: [
    reload('fancyitems'),
    row('/fancyitems edit', 'op', 'Open the in-game item editor.', '打開遊戲內的物品編輯選單。', '打开游戏内的物品编辑菜单。', 'ゲーム内のアイテムエディターを開きます。', '게임 내 아이템 편집기를 엽니다.'),
    row('/fancyitems give <player> <type> <id> <amount>', 'op', 'Give a custom item. <type> is the file name in the item folder and <id> is the item in that file.', '給予玩家自訂物品。<type> 是 item 資料夾內的檔名，<id> 是檔案內的物品 ID。', '给予玩家自定义物品。<type> 是 item 文件夹内的文件名，<id> 是文件内的物品 ID。', 'カスタムアイテムを与えます。<type> は item フォルダー内のファイル名、<id> はそのファイル内のアイテム ID です。', '사용자 지정 아이템을 줍니다. <type>은 item 폴더의 파일 이름이고, <id>는 그 파일 안의 아이템 ID입니다.'),
  ],
  fancy_equipment: [reload('fancyequipment'), row('/fancyequipment gui', 'op', 'Open the equipment menu.', '打開裝備欄選單。', '打开装备栏菜单。', '装備メニューを開きます。', '장비 메뉴를 엽니다.')],
  fancy_attributes: [reload('fancyattributes')],
  fancy_gui: [
    reload('fancygui'),
    row('/fancygui gui <name>', 'player', 'Open a menu from the menu folder.', '打開指定的箱子選單。', '打开指定的箱子菜单。', '指定したチェストメニューを開きます。', '지정한 상자 메뉴를 엽니다.'),
    row('/fancygui modgui <name>', 'op', 'Open a mod-side interface. Needs the client mod.', '打開指定的模組介面，需要安裝客戶端模組。', '打开指定的模组界面，需要安装客户端模组。', '指定した MOD 側の画面を開きます。クライアント MOD が必要です。', '지정한 모드 화면을 엽니다. 클라이언트 모드가 필요합니다.'),
  ],
  fancy_classes: [
    reload('fancyclasses'),
    row('/fancyclasses gui', 'player', 'Open the class menu.', '打開職業選單。', '打开职业菜单。', 'クラスメニューを開きます。', '클래스 메뉴를 엽니다.'),
    row('/fancyclasses class change <class> <player>', 'op', 'Change class and keep some of the previous class data.', '轉換職業，並繼承前一個職業的部分資料。', '转换职业，并继承前一个职业的部分数据。', 'クラスを変更し、以前のクラスのデータを一部引き継ぎます。', '클래스를 변경하고 이전 클래스의 데이터를 일부 이어받습니다.'),
    row('/fancyclasses class rebirth <class> <player>', 'op', 'Change class and start over with no previous data.', '轉換職業，完全不繼承先前的資料。', '转换职业，完全不继承先前的数据。', 'クラスを変更し、以前のデータは一切引き継ぎません。', '클래스를 변경하며 이전 데이터는 전혀 이어받지 않습니다.'),
    row('/fancyclasses give exp <level type> <amount> <player>', 'op', 'Give experience. In-game only.', '給予經驗值，只能在遊戲內使用。', '给予经验值，只能在游戏内使用。', '経験値を与えます。ゲーム内でのみ使用できます。', '경험치를 줍니다. 게임 안에서만 사용할 수 있습니다.'),
    row('/fancyclasses give point <level type> <amount> <player>', 'op', 'Give points. In-game only.', '給予點數，只能在遊戲內使用。', '给予点数，只能在游戏内使用。', 'ポイントを与えます。ゲーム内でのみ使用できます。', '포인트를 줍니다. 게임 안에서만 사용할 수 있습니다.'),
  ],
  fancy_hud: [reload('fancyhud')],
}
