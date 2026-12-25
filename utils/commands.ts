import type { LangText } from '~/composables/useLang'

export interface CommandRow { usage: string; who: 'op' | 'player' | 'all'; text: LangText }

const reload = (name: string): CommandRow => ({ usage: `/${name} reload`, who: 'op', text: ['Reload the configuration.', '重新讀取設定。', '重新读取配置。'] })
const row = (usage: string, who: CommandRow['who'], en: string, tw: string, cn: string): CommandRow => ({ usage, who, text: [en, tw, cn] })

/** 依各插件原始碼的 MainCommand 整理 */
export const commands: Record<string, CommandRow[]> = {
  unreal_core: [
    row('/unrealcore reload', 'op', 'Reload the connection and log settings.', '重新讀取連線與紀錄設定。', '重新读取连接与日志设置。'),
    row('/unrealcore connect start', 'op', 'Start the connection to client mods.', '啟動與客戶端模組的通信。', '启动与客户端模组的通信。'),
    row('/unrealcore connect restart', 'op', 'Restart the connection to client mods.', '重新啟動與客戶端模組的通信。', '重新启动与客户端模组的通信。'),
    row('/unrealcore connect stop', 'op', 'Stop the connection to client mods.', '停止與客戶端模組的通信。', '停止与客户端模组的通信。'),
  ],
  fancy_core: [
    reload('fancycore'),
    row('/fancycore gui', 'op', 'Open the management menu.', '打開管理選單。', '打开管理菜单。'),
    row('/fancycore item type', 'op', 'Show the material of the item in your hand.', '顯示手上物品的材質名稱。', '显示手上物品的材质名称。'),
    row('/fancycore item mmoitemtype', 'op', 'Show the MMOItems type of the item in your hand.', '顯示手上物品的 MMOItems 類型。', '显示手上物品的 MMOItems 类型。'),
  ],
  fancy_pack: [reload('fancypack'), row('/fancypack gui', 'op', 'Open the management menu.', '打開管理選單。', '打开管理菜单。')],
  fancy_chat: [
    reload('fancychat'),
    row('/fancychat color', 'op', 'Open the colour menu.', '打開顏色選單。', '打开颜色菜单。'),
    row('/fancychat server <server>', 'op', 'Move yourself to another BungeeCord server.', '把自己傳送到 BungeeCord 的其他伺服器。', '把自己传送到 BungeeCord 的其他服务器。'),
  ],
  fancy_team: [reload('fancyteam'), row('/fancyteam gui', 'player', 'Open the party menu.', '打開組隊選單。', '打开组队菜单。')],
  fancy_mobs: [reload('fancymobs')],
  fancy_drop: [reload('fancydrop')],
  fancy_action: [
    reload('fancyaction'),
    row('/fancyaction cast <name>', 'player', 'Fire the ~onCommand trigger with a name of your choice.', '以指定名稱觸發 ~onCommand。', '以指定名称触发 ~onCommand。'),
  ],
  fancy_item: [
    reload('fancyitems'),
    row('/fancyitems edit', 'op', 'Open the in-game item editor.', '打開遊戲內的物品編輯選單。', '打开游戏内的物品编辑菜单。'),
    row('/fancyitems give <player> <type> <id> <amount>', 'op', 'Give a custom item. <type> is the file name in the item folder and <id> is the item in that file.', '給予玩家自訂物品。<type> 是 item 資料夾內的檔名，<id> 是檔案內的物品 ID。', '给予玩家自定义物品。<type> 是 item 文件夹内的文件名，<id> 是文件内的物品 ID。'),
  ],
  fancy_equipment: [reload('fancyequipment'), row('/fancyequipment gui', 'op', 'Open the equipment menu.', '打開裝備欄選單。', '打开装备栏菜单。')],
  fancy_attributes: [reload('fancyattributes')],
  fancy_gui: [
    reload('fancygui'),
    row('/fancygui gui <name>', 'player', 'Open a menu from the menu folder.', '打開指定的箱子選單。', '打开指定的箱子菜单。'),
    row('/fancygui modgui <name>', 'op', 'Open a mod-side interface. Needs the client mod.', '打開指定的模組介面，需要安裝客戶端模組。', '打开指定的模组界面，需要安装客户端模组。'),
  ],
  fancy_classes: [
    reload('fancyclasses'),
    row('/fancyclasses gui', 'player', 'Open the class menu.', '打開職業選單。', '打开职业菜单。'),
    row('/fancyclasses class change <class> <player>', 'op', 'Change class and keep some of the previous class data.', '轉換職業，並繼承前一個職業的部分資料。', '转换职业，并继承前一个职业的部分数据。'),
    row('/fancyclasses class rebirth <class> <player>', 'op', 'Change class and start over with no previous data.', '轉換職業，完全不繼承先前的資料。', '转换职业，完全不继承先前的数据。'),
    row('/fancyclasses give exp <level type> <amount> <player>', 'op', 'Give experience. In-game only.', '給予經驗值，只能在遊戲內使用。', '给予经验值，只能在游戏内使用。'),
    row('/fancyclasses give point <level type> <amount> <player>', 'op', 'Give points. In-game only.', '給予點數，只能在遊戲內使用。', '给予点数，只能在游戏内使用。'),
  ],
  fancy_hud: [reload('fancyhud')],
}
