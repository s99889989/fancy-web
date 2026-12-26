import type { LangText } from '~/composables/useLang'

/** 論壇上的資源；id 就是論壇網址 /resources/<id> */
export interface Addon { id: number; name: string; text: LangText; paid?: boolean; author?: string }
export const forum = 'https://forum.karltw.com'
export const resource = (id: number) => `${forum}/resources/${id}`

const a = (id: number, name: string, en: string, tw: string, cn: string, extra: Partial<Addon> = {}): Addon => ({ id, name, text: [en, tw, cn], ...extra })

export const addonGroups: { label: LangText; items: Addon[] }[] = [
  { label: ['Interface and HUD', '介面與 HUD', '界面与 HUD'], items: [
    a(12, 'UnrealGUI', 'Open custom GUIs.', '打開自訂 GUI。', '打开自定义 GUI。'),
    a(11, 'UnrealHUD', 'Show HUDs on the client.', '讓客戶端顯示 HUD。', '让客户端显示 HUD。'),
    a(10, 'UnrealKeyBoard', 'Run commands or open a GUI with a key.', '用按鍵觸發指令或打開 GUI。', '用按键触发指令或打开 GUI。'),
    a(15, 'UnrealChest', 'Open a GUI based on the chest title.', '依據箱子標題打開 GUI。', '根据箱子标题打开 GUI。'),
    a(19, 'DisableHUD', 'Hide parts of the vanilla HUD.', '禁止顯示一些 HUD。', '禁止显示一些 HUD。'),
    a(18, 'DisableGUI', 'Stop some vanilla GUIs from opening.', '禁止開啟一些原生 GUI。', '禁止打开一些原生 GUI。'),
    a(39, 'FontProvider', 'Change default texts quickly.', '快速更改預設文字。', '快速更改默认文字。'),
    a(48, 'MineVideo', 'Simple video playback.', '簡易影片播放。', '简易视频播放。'),
    a(44, 'UnrealHUDPro', 'An alternative HUD add-on.', '另一款 HUD 附屬。', '另一款 HUD 附属。', { author: 'yunxi_x' }),
    a(49, 'UnrealGUIPro', 'Another way to configure GUIs.', '另一種 GUI 設定方式。', '另一种 GUI 配置方式。', { author: '御明花月秋华' }),
    a(29, 'UISystem', 'Build GUIs with JavaScript.', '用 JavaScript 製作 GUI。', '用 JavaScript 制作 GUI。', { author: '210520993' }),
  ] },
  { label: ['Models and camera', '模型與相機', '模型与相机'], items: [
    a(31, 'GeckoLibPlayerModel', 'Player models.', '玩家模型。', '玩家模型。'),
    a(58, 'CustomPlayerModel', 'Custom player models.', '自訂玩家模型。', '自定义玩家模型。', { paid: true }),
    a(23, 'NameModel', 'Change a model based on the entity name.', '依據實體名稱更改模型。', '根据实体名称更改模型。'),
    a(43, 'ModelEngineUnrealFree', 'Create mob models from ModelEngine settings.', '使用 ModelEngine 的設定建立生物模型。', '使用 ModelEngine 的配置建立生物模型。'),
    a(40, 'ModelEngineUnreal', 'Create mob models from ModelEngine settings.', '使用 ModelEngine 的設定建立生物模型。', '使用 ModelEngine 的配置建立生物模型。', { paid: true }),
    a(63, 'CitizensBBModel', 'Use BBModel models on NPCs.', '給 NPC 套用 BBModel。', '给 NPC 套用 BBModel。'),
    a(55, 'OBJEntityModel', 'OBJ entity models.', 'OBJ 實體模型。', 'OBJ 实体模型。'),
    a(52, 'BMDEntityModel', 'BMD entity models.', 'BMD 實體模型。', 'BMD 实体模型。'),
    a(60, 'EpicFightEntityModel', 'Epic Fight entity models.', '史詩戰鬥實體模型。', '史诗战斗实体模型。'),
    a(56, 'ArmourModelEntity', "Armourer's Workshop entity models.", '時裝工坊實體模型。', '时装工坊实体模型。'),
    a(72, 'EquipHats', 'Hats. For UnrealCore 3.0.', '帽子，搭配 UnrealCore 3.0。', '帽子，搭配 UnrealCore 3.0。'),
    a(33, 'UnrealCamera', "Move the player's camera.", '修改玩家的相機位置。', '修改玩家的相机位置。'),
    a(35, 'MythicPassenger', 'Better mount settings.', '更好的坐騎設定。', '更好的坐骑设置。'),
    a(62, 'ModelAttributeAddon', 'AttributePlus support for player models.', '為玩家模型加入 AP 屬性相容。', '为玩家模型添加 AP 属性兼容。', { author: '星海翔宇' }),
  ] },
  { label: ['Gameplay and other plugins', '玩法與其他插件整合', '玩法与其他插件整合'], items: [
    a(14, 'BetonQuestGUI', 'Show BetonQuest conversations in an UnrealCore GUI.', '讓 BetonQuest 的對話改用 UnrealCore 的 GUI。', '让 BetonQuest 的对话改用 UnrealCore 的 GUI。'),
    a(61, 'MMOCoreGUI', 'GUIs for MMOCore.', '建立 MMOCore 的 GUI。', '建立 MMOCore 的 GUI。'),
    a(22, 'AuthMeGUI', 'Login GUI for AuthMe.', 'AuthMe 登入插件的 GUI。', 'AuthMe 登录插件的 GUI。'),
    a(67, 'AuthMeGUI 修復版', 'Fixes AuthMeGUI sometimes not showing its GUI.', '修復 AuthMeGUI 有時不顯示 GUI 的問題。', '修复 AuthMeGUI 有时不显示 GUI 的问题。', { author: 'LengFeng0607' }),
    a(30, 'RoleMaster', 'Custom characters.', '自訂角色。', '自定义角色。'),
    a(17, 'AdminShop', 'Admin shop.', '管理員用的商店。', '管理员用的商店。'),
    a(28, 'GoSignIn', 'Simple daily sign-in.', '簡易簽到。', '简易签到。'),
    a(45, 'PlayerTab', 'Player tags.', '玩家標籤。', '玩家标签。'),
    a(41, 'VexViewAPI', 'Lets add-ons made for VexView work.', '讓 VexView 的附屬插件能使用。', '让 VexView 的附属插件能使用。'),
  ] },
  { label: ['Resources and servers', '資源與伺服器', '资源与服务器'], items: [
    a(9, 'UnrealResource', 'Send resource packs to clients.', '發送材質包給客戶端。', '发送材质包给客户端。'),
    a(65, 'EncryptResourcePack', 'Use encrypted resource packs.', '使用加密資源包。', '使用加密资源包。', { paid: true }),
    a(32, 'UnrealHeartBeat', 'Check the connection to clients.', '檢測與客戶端的連線狀況。', '检测与客户端的连接状况。'),
    a(20, 'UnrealCoreBungee', 'Needed to use UnrealCore on a BungeeCord network.', '在 BungeeCord 群組伺服器使用 UnrealCore 時需要。', '在 BungeeCord 群组服务器使用 UnrealCore 时需要。', { paid: true }),
    a(24, 'UnrealCoreVelocity', 'Velocity plugin.', 'Velocity 插件。', 'Velocity 插件。', { paid: true }),
  ] },
  { label: ['Examples and materials', '範例與素材', '示例与素材'], items: [
    a(3, 'UnrealExample', 'Development example.', '開發範例。', '开发示例。'),
    a(57, 'Sample UI resources', 'Example UI resources.', '範例 UI 資源。', '示例 UI 资源。'),
    a(26, 'Equipment model example', 'Example equipment models.', '裝備模型範例。', '装备模型示例。'),
    a(59, 'EpicFight Model Example', 'Example Epic Fight models.', '史詩戰鬥模型範例。', '史诗战斗模型示例。'),
    a(54, "Armourer's Workshop Example", "Example resources for Armourer's Workshop.", '時裝工坊範例資源。', '时装工坊示例资源。'),
    a(53, 'Lycanites Mobs Example', 'Example OBJ textures.', 'OBJ 的材質範例。', 'OBJ 的材质示例。'),
    a(51, 'Pixelmon Pokemon Example', 'Example Pixelmon textures.', 'Pixelmon 的寶可夢材質範例。', 'Pixelmon 的宝可梦材质示例。'),
  ] },
]
