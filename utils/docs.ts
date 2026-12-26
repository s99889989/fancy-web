import type { LangText } from '~/composables/useLang'

export interface NavItem {
  id: string
  label: LangText
  /** 不在選單上、但屬於這一項的子頁面（id 開頭） */
  children?: string[]
}
export interface NavGroup { label?: LangText; items: NavItem[] }
export interface Product {
  id: string
  name: string
  kind: 'plugin' | 'series' | 'mod'
  path: string
  summary: LangText
  /** 指令縮寫 */
  alias?: string
  /** plugin.yml 內的相依插件 */
  requires?: string[]
  link?: { label: string; url: string }
  nav: NavGroup[]
}

const L = {
  intro: ['Introduction', '介紹', '介绍'] as LangText,
  commands: ['Commands', '指令', '指令'] as LangText,
  config: ['Configuration', '設定檔', '配置文件'] as LangText,
  video: ['Videos', '影片', '视频'] as LangText,
  download: ['Download', '下載', '下载'] as LangText,
  placeholders: ['Placeholders', '佔位符', '占位符'] as LangText,
  examples: ['Examples', '範例', '示例'] as LangText,
  action: ['Actions', '動作', '动作'] as LangText,
  character: ['Characters', '字元', '字符'] as LangText,
  classes: ['Classes', '職業', '职业'] as LangText,
}
const spigot = (slug: string) => ({ label: 'SpigotMC', url: `https://www.spigotmc.org/resources/${slug}/` })
const curse = (slug: string) => ({ label: 'CurseForge', url: `https://legacy.curseforge.com/minecraft/mc-mods/${slug}` })
const series = (dir: string, index: string) => `/plugins/fancy_series/${dir}/${index}`

/** Fancy 系列共用的基本選單 */
const basic = (prefix: string, extra: NavItem[] = []): NavGroup[] => [{
  items: [
    { id: `${prefix}_Introduce`, label: L.intro },
    { id: `${prefix}_Commands`, label: L.commands },
    { id: `${prefix}_Config`, label: L.config },
    ...extra,
  ],
}]

const actionItems = (p: string): NavItem[] => [
  { id: `${p}_Entity_List`, label: ['Entity', '實體', '实体'], children: [`${p.split('_')[0]}_Entity_`] },
  { id: `${p}_Player_List`, label: ['Player', '玩家', '玩家'], children: [`${p.split('_')[0]}_Player_`] },
  { id: `${p}_Location_List`, label: ['Location', '位置', '位置'], children: [`${p.split('_')[0]}_Location_`] },
  { id: `${p}_Meta_List`, label: ['Meta', '流程控制', '流程控制'], children: [`${p.split('_')[0]}_Meta_`, `${p.split('_')[0]}_Other_`] },
  { id: `${p}_Classes_List`, label: L.classes, children: [`${p.split('_')[0]}_Classes_`] },
]

export const products: Product[] = [
  {
    id: 'unreal_core', name: 'UnrealCore', kind: 'plugin', alias: 'uc',
    path: '/plugins/unreal_core/UnrealCoreIndex',
    link: spigot('unrealcore-plugin.114185'),
    summary: [
      'Custom HUDs, GUIs, player animations, mob models and equipment models. Works with the UnrealCore client mod.',
      '自訂 HUD、GUI、人物動作、生物模型與裝備模型，搭配 UnrealCore 客戶端模組使用。',
      '自定义 HUD、GUI、人物动作、生物模型与装备模型，搭配 UnrealCore 客户端模组使用。',
    ],
    nav: [
      { items: [
        { id: 'UnrealCoreIntroduce', label: L.intro },
        { id: 'UnrealCoreDownLoad', label: ['Versions & download', '版本與下載', '版本与下载'] },
        { id: 'UnrealCoreCommand', label: L.commands },
        { id: 'UCP_Addons', label: ['Add-ons', '附屬插件', '附属插件'] },
        { id: 'UCP_Video', label: L.video },
      ] },
      { label: ['Display', '畫面設定', '画面设置'], items: [
        { id: 'UCP_Config_Tooltip', label: ['Tooltip', '工具提示', '工具提示'] },
        { id: 'UCP_Config_GUI', label: ['GUI', '介面 GUI', '界面 GUI'] },
        { id: 'UCP_Config_HUD', label: ['HUD', '抬頭顯示 HUD', '抬头显示 HUD'] },
      ] },
      { label: ['Modules', '模塊', '模块'], items: [
        { id: 'UCP_Config_GUI_Text', label: ['Text', '文字', '文字'] },
        { id: 'UCP_Config_GUI_Image', label: ['Image', '圖片', '图片'] },
        { id: 'UCP_Config_GUI_Item', label: ['Item', '物品', '物品'] },
        { id: 'UCP_Config_GUI_Entity', label: ['Entity', '實體', '实体'] },
        { id: 'UCP_Config_GUI_Progress', label: ['Progress', '進度條', '进度条'] },
        { id: 'UCP_Config_GUI_HotSlot', label: ['HotSlot', '快捷欄格', '快捷栏格'] },
        { id: 'UCP_Config_GUI_Button', label: ['Button', '按鈕', '按钮'] },
        { id: 'UCP_Config_GUI_Check', label: ['Check', '勾選框', '勾选框'] },
        { id: 'UCP_Config_GUI_Range', label: ['Range', '範圍選擇器', '范围选择器'] },
        { id: 'UCP_Config_GUI_Select', label: ['Select', '選項', '选项'] },
        { id: 'UCP_Config_GUI_Slot', label: ['Slot', '物品欄', '物品栏'] },
        { id: 'UCP_Config_GUI_Container', label: ['Container', '容器', '容器'] },
        { id: 'UCP_Config_GUI_Input', label: ['Input', '輸入框', '输入框'] },
        { id: 'UCP_Config_GUI_AreaInput', label: ['AreaInput', '多行輸入', '多行输入'] },
        { id: 'UCP_Config_GUI_ChatDisplay', label: ['ChatDisplay', '聊天顯示', '聊天显示'] },
        { id: 'UCP_Config_GUI_ChatInput', label: ['ChatInput', '聊天輸入', '聊天输入'] },
      ] },
      { label: L.placeholders, items: [
        { id: 'UCP_Placeholder_Display', label: ['Display', '顯示', '显示'] },
        { id: 'UCP_Placeholder_Entity', label: ['Entity', '實體', '实体'] },
        { id: 'UCP_Placeholder_Player', label: ['Player', '玩家', '玩家'] },
        { id: 'UCP_Placeholder_System', label: ['System', '系統', '系统'] },
        { id: 'UCP_Placeholder_Resource', label: ['Resource', '資源', '资源'] },
        { id: 'UCP_Placeholder_Sound', label: ['Sound', '聲音', '声音'] },
        { id: 'UCP_Placeholder_Math', label: ['Math', '數學', '数学'] },
      ] },
      { label: ['Model', '模型', '模型'], items: [{ id: 'UCP_Model_Molang', label: 'Molang' }] },
      { label: ['Developers', '開發者', '开发者'], items: [
        { id: 'UCP_API_Event', label: ['Events', '事件', '事件'] },
        { id: 'UnrealCoreAPI', label: ['API (1.0.x)', 'API（1.0.x 舊版）', 'API（1.0.x 旧版）'], children: ['UCP_API_'] },
      ] },
    ],
  },
  {
    id: 'fancy_rpg', name: 'FancyRPG', kind: 'plugin',
    path: '/plugins/fancy_rpg/FancyRPGIndex',
    summary: ['RPG plugin for Minecraft servers.', 'Minecraft 伺服器用的 RPG 插件。', 'Minecraft 服务器用的 RPG 插件。'],
    nav: [{ items: [{ id: 'FRP_Introduce', label: L.intro }, { id: 'FRP_DownLoad', label: L.download }] }],
  },
  {
    id: 'custom_display', name: 'CustomDisplay', kind: 'plugin', alias: 'cd',
    path: '/plugins/custom_display/CustomDisplayIndex',
    summary: [
      'Damage numbers, class system and custom actions in one plugin. Now split into the Fancy series; repairs only.',
      '傷害顯示、職業系統與自訂動作的整合插件。功能已拆分到 Fancy 系列，目前只做修復。',
      '伤害显示、职业系统与自定义动作的整合插件。功能已拆分到 Fancy 系列，目前只做修复。',
    ],
    link: spigot('custom-display.85568'),
    nav: [
      { items: [
        { id: 'CDI_Introduce', label: L.intro }, { id: 'CDI_Commands', label: L.commands },
        { id: 'CDI_Config', label: L.config }, { id: 'CDI_ModDownLoad', label: ['Mod download', '模組下載', '模组下载'] },
        { id: 'CDI_Video', label: L.video },
      ] },
      { label: ['Tutorials', '教學與範例', '教学与示例'], items: [
        { id: 'CDI_Teaching', label: ['Tutorials', '教學', '教学'], children: ['CDI_Teach_'] },
        { id: 'CDI_Example_List', label: L.examples, children: ['CDI_Example_'] },
      ] },
      { label: L.action, items: [
        ...actionItems('CDI_Action'),
        { id: 'CDI_MOD_ModMessage', label: ['Mod', '模組', '模组'] },
      ] },
      { label: L.character, items: [
        { id: 'CDI_Character_Character', label: L.character, children: ['CDI_Character_Character_'] },
        { id: 'CDI_Character_Placeholders', label: L.placeholders },
        { id: 'CDI_Character_Attribute', label: ['Attributes', '屬性', '属性'] },
      ] },
      { label: L.classes, items: [
        { id: 'CDI_Class_Main', label: ['Main file', '主設定', '主配置'] },
        { id: 'CDI_Class_Action', label: L.action },
        { id: 'CDI_Class_Attributes', label: ['Attributes', '屬性', '属性'], children: ['CDI_Class_Attributes_'] },
        { id: 'CDI_Class_Level', label: ['Level', '等級', '等级'] },
        { id: 'CDI_Class_Skill', label: ['Skill', '技能', '技能'] },
      ] },
      { label: ['Other', '其他', '其他'], items: [
        { id: 'CDI_Item', label: ['Item', '物品', '物品'] }, { id: 'CDI_GUI', label: 'GUI' },
        { id: 'CDI_TexturePack', label: ['Texture pack', '材質包', '材质包'] },
      ] },
    ],
  },
  {
    id: 'fancy_core', name: 'FancyCore', kind: 'series', alias: 'fcore', path: series('fancy_core', 'FancyCoreIndex'),
    summary: ['The core every Fancy plugin builds on: actions, targets and placeholders.', 'Fancy 系列的核心，提供動作、目標與佔位符。', 'Fancy 系列的核心，提供动作、目标与占位符。'],
    requires: ['ProtocolLib', 'PlaceholderAPI', 'Vault', 'ProtocolSupport', 'LightAPI', 'Citizens', 'ModelEngine'], link: spigot('fancycore.94736'),
    nav: [
      ...basic('FCO', [{ id: 'FCO_Aims', label: ['Targets', '目標', '目标'], children: ['FCO_Aims_'] }, { id: 'FCO_Examples', label: L.examples, children: ['FCO_Example_'] }]),
      { label: L.action, items: actionItems('FCO') },
      { label: L.character, items: [
        { id: 'FCO_Character_Character', label: L.character, children: ['FCO_Character_Character_'] },
        { id: 'FCO_Character_Placeholders', label: L.placeholders },
        { id: 'FCO_Character_Attribute', label: ['Attributes', '屬性', '属性'] },
      ] },
    ],
  },
  {
    id: 'fancy_pack', name: 'FancyPack', kind: 'series', alias: 'fpack', path: series('fancy_pack', 'FancyPackIndex'),
    summary: ['Send a resource pack to players when they join.', '玩家登入時自動發送材質包。', '玩家登录时自动发送材质包。'],
    requires: ['FancyCore'], link: spigot('fancypack.94737'), nav: basic('FPA'),
  },
  {
    id: 'fancy_chat', name: 'FancyChat', kind: 'series', alias: 'fchat', path: series('fancy_chat', 'FancyChatIndex'),
    summary: ['Chat format, colours, permission prefixes and clickable messages. Supports BungeeCord.', '自訂聊天格式、顏色、權限前後綴與可點擊訊息，支援 BungeeCord。', '自定义聊天格式、颜色、权限前后缀与可点击消息，支持 BungeeCord。'],
    requires: ['FancyCore'], link: spigot('fancychat.94838'), nav: basic('FCH'),
  },
  {
    id: 'fancy_team', name: 'FancyTeam', kind: 'series', alias: 'fteam', path: series('fancy_team', 'FancyTeamIndex'),
    summary: ['Party system with a menu for players.', '組隊系統，玩家可用選單操作。', '组队系统，玩家可用菜单操作。'],
    requires: ['FancyCore', 'FancyMobs'], link: spigot('fancyteam.95051'), nav: basic('FTE'),
  },
  {
    id: 'fancy_mobs', name: 'FancyMobs', kind: 'series', alias: 'fmobs', path: series('fancy_mobs', 'FancyMobsIndex'),
    summary: ['Give mobs a level, race and combat stats.', '為生物設定等級、種族與戰鬥屬性。', '为生物设置等级、种族与战斗属性。'],
    requires: ['MythicMobs', 'ModelEngine', 'FancyCore'], link: spigot('fancymobs.95079'), nav: basic('FMO'),
  },
  {
    id: 'fancy_drop', name: 'FancyDrop', kind: 'series', alias: 'fdrop', path: series('fancy_drop', 'FancyDropIndex'),
    summary: ['Decide who gets the loot and show the drop on screen.', '設定掉落物分配方式，並顯示掉落資訊。', '设置掉落物分配方式，并显示掉落信息。'],
    requires: ['FancyCore', 'FancyMobs'], link: spigot('fancydrop.95081'), nav: basic('FDR', [{ id: 'FDR_Video', label: L.video }]),
  },
  {
    id: 'fancy_action', name: 'FancyAction', kind: 'series', alias: 'faction', path: series('fancy_action', 'FancyActionIndex'),
    summary: ['Run FancyCore actions when something happens, such as attacking or joining.', '在攻擊、登入等時機觸發 FancyCore 的動作。', '在攻击、登录等时机触发 FancyCore 的动作。'],
    requires: ['MythicLib', 'FancyCore', 'FancyEquipment', 'Citizens', 'ModelEngine'], link: spigot('fancyaction.95531'),
    nav: basic('FAC', [
      { id: 'FAC_Action', label: L.action }, { id: 'FAC_Trigger', label: ['Triggers', '觸發', '触发'] },
      { id: 'FAC_Examples', label: L.examples, children: ['FAC_Example_'] },
    ]),
  },
  {
    id: 'fancy_item', name: 'FancyItems', kind: 'series', alias: 'fitems', path: series('fancy_item', 'FancyItemsIndex'),
    summary: ['Create custom items in files or in game.', '用設定檔或遊戲內編輯器製作自訂物品。', '用配置文件或游戏内编辑器制作自定义物品。'],
    requires: ['FancyCore'], link: spigot('fancyitems.95957'),
    nav: basic('FIT', [{ id: 'FIT_Enchantments', label: ['Enchantments', '附魔', '附魔'] }]),
  },
  {
    id: 'fancy_equipment', name: 'FancyEquipment', kind: 'series', alias: 'feqm', path: series('fancy_equipment', 'FancyEquipmentIndex'),
    summary: ['Extra equipment slots such as back, face, accessories and artifacts.', '新增背部、臉部、飾品、神器等裝備欄位。', '新增背部、脸部、饰品、神器等装备栏位。'],
    requires: ['FancyCore'], link: spigot('fancyequipment.95958'), nav: basic('FEQ'),
  },
  {
    id: 'fancy_attributes', name: 'FancyAttributes', kind: 'series', alias: 'fattr', path: series('fancy_attributes', 'FancyAttributesIndex'),
    summary: ['Find leftover custom attributes on players and remove them.', '檢查玩家身上殘留的自訂屬性，並依關鍵字刪除。', '检查玩家身上残留的自定义属性，并按关键字删除。'],
    requires: ['FancyCore'], link: spigot('fancyattributes.96003'), nav: basic('FAT'),
  },
  {
    id: 'fancy_gui', name: 'FancyGui', kind: 'series', alias: 'fgui', path: series('fancy_gui', 'FancyGUIIndex'),
    summary: ['Custom chest menus and mod-side interfaces.', '自訂箱子選單與模組介面。', '自定义箱子菜单与模组界面。'],
    requires: ['FancyCore'], link: spigot('fancygui.96026'),
    nav: [
      ...basic('FGU', [{ id: 'FGU_Placeholders', label: L.placeholders }, { id: 'FGU_API', label: 'API', children: ['FGU_API_'] }]),
      { label: ['Mod GUI', '模組介面', '模组界面'], items: ['GUI', 'Button', 'MenuButton', 'CheckBox', 'ChoiceBox', 'Entity', 'Item', 'OptionSlider', 'PullPanel', 'SlotItem', 'TextField', 'Image', 'Text'].map(n => ({ id: `FGU_MConfig_${n}`, label: n })) },
    ],
  },
  {
    id: 'fancy_classes', name: 'FancyClasses', kind: 'series', alias: 'fclasses', path: series('fancy_classes', 'FancyClassesIndex'),
    summary: ['Custom classes with levels, stat points and skills.', '自訂職業、等級、屬性點與技能。', '自定义职业、等级、属性点与技能。'],
    requires: ['FancyCore', 'FancyMobs', 'FancyAction'], link: spigot('fancyclasses.96628'),
    nav: basic('FCL', [{ id: 'FCL_Placeholders', label: L.placeholders }]),
  },
  {
    id: 'fancy_hud', name: 'FancyHUD', kind: 'series', alias: 'fhud', path: series('fancy_hud', 'FancyHUDIndex'),
    summary: ['Customise the HUD shown by the client mod.', '自訂客戶端模組顯示的 HUD。', '自定义客户端模组显示的 HUD。'],
    requires: ['FancyCore'], link: spigot('fancyhud.97854'), nav: basic('FHU'),
  },
  {
    id: 'mod_unreal_core', name: 'UnrealCore', kind: 'mod', path: '/mods/unreal_core/UnrealCoreIndex',
    summary: ['Client mod that draws what the UnrealCore plugin sends.', '客戶端模組，顯示 UnrealCore 插件傳送的內容。', '客户端模组，显示 UnrealCore 插件发送的内容。'],
    nav: [{ items: [{ id: 'UCM_Introduce', label: L.intro }, { id: 'UCM_DownLoad', label: ['Versions & download', '版本與下載', '版本与下载'] }, { id: 'UCM_Video', label: L.video }] }],
  },
  {
    id: 'fancy_discord', name: 'FancyDiscord', kind: 'mod', path: '/mods/fancy_discord/FancyDiscordIndex',
    summary: ['Connect the server chat with a Discord channel.', '連接伺服器聊天與 Discord 頻道。', '连接服务器聊天与 Discord 频道。'],
    link: curse('fancydiscord'),
    nav: [{ items: [{ id: 'FDI_Introduce', label: L.intro }, { id: 'FDI_Commands', label: L.commands }, { id: 'FDI_Config', label: L.config }, { id: 'FDI_Video', label: L.video }] }],
  },
  {
    id: 'fancy_clear', name: 'FancyClear', kind: 'mod', path: '/mods/fancy_clear/FancyClearIndex',
    summary: ['Clear mobs and items automatically when there are too many.', '生物或掉落物過多時自動清理。', '生物或掉落物过多时自动清理。'],
    link: curse('fancyclear'),
    nav: [{ items: [{ id: 'FCL_Introduce', label: L.intro }, { id: 'FCL_Commands', label: L.commands }, { id: 'FCL_Config', label: L.config }, { id: 'FCL_Video', label: L.video }] }],
  },
  {
    id: 'fancy_client', name: 'FancyClient', kind: 'mod', path: '/mods/fancy_client/FancyClientIndex',
    summary: ['Client-side companion for the FancyCore plugin.', 'FancyCore 插件的客戶端輔助模組。', 'FancyCore 插件的客户端辅助模组。'],
    link: curse('fancyclient'),
    nav: [{ items: [{ id: 'FCM_Introduce', label: L.intro }, { id: 'FCM_Video', label: L.video }] }],
  },
]

export const kinds: { id: Product['kind']; label: LangText; note: LangText }[] = [
  { id: 'plugin', label: ['Plugins', '插件', '插件'], note: ['Installed on the server', '安裝在伺服器端', '安装在服务器端'] },
  { id: 'series', label: ['Fancy series', 'Fancy 系列', 'Fancy 系列'], note: ['Install the ones you need on top of FancyCore', '以 FancyCore 為核心，按需求安裝', '以 FancyCore 为核心，按需求安装'] },
  { id: 'mod', label: ['Mods', '模組', '模组'], note: ['Placed in the mods folder', '放進 mods 資料夾使用', '放进 mods 文件夹使用'] },
]

export const findProduct = (id: string) => products.find(p => p.id === id)!

/** 找出目前頁面在選單上屬於哪一項（子頁面會對到上層） */
export const findNavItem = (product: Product, page: string) => {
  const items = product.nav.flatMap(g => g.items)
  return items.find(i => i.id === page) ?? items.find(i => i.children?.some(c => page.startsWith(c)))
}

export const contact = {
  forum: 'https://forum.karltw.com/',
  discord: 'https://discord.gg/dXee2YTpbn',
  qq: 'https://qm.qq.com/q/2w8E6ZBDGQ',
}
