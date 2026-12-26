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
  intro: ['Introduction', '介紹', '介绍', '紹介', '소개'] as LangText,
  commands: ['Commands', '指令', '指令', 'コマンド', '명령어'] as LangText,
  config: ['Configuration', '設定檔', '配置文件', '設定', '설정'] as LangText,
  video: ['Videos', '影片', '视频', '動画', '동영상'] as LangText,
  download: ['Download', '下載', '下载', 'ダウンロード', '다운로드'] as LangText,
  placeholders: ['Placeholders', '佔位符', '占位符', 'プレースホルダー', '플레이스홀더'] as LangText,
  examples: ['Examples', '範例', '示例', '例', '예시'] as LangText,
  action: ['Actions', '動作', '动作', 'アクション', '액션'] as LangText,
  character: ['Characters', '字元', '字符', 'キャラクター', '문자'] as LangText,
  classes: ['Classes', '職業', '职业', 'クラス', '클래스'] as LangText,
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
  { id: `${p}_Entity_List`, label: ['Entity', '實體', '实体', 'エンティティ', '엔티티'], children: [`${p.split('_')[0]}_Entity_`] },
  { id: `${p}_Player_List`, label: ['Player', '玩家', '玩家', 'プレイヤー', '플레이어'], children: [`${p.split('_')[0]}_Player_`] },
  { id: `${p}_Location_List`, label: ['Location', '位置', '位置', '位置', '위치'], children: [`${p.split('_')[0]}_Location_`] },
  { id: `${p}_Meta_List`, label: ['Meta', '流程控制', '流程控制', 'フロー制御', '흐름 제어'], children: [`${p.split('_')[0]}_Meta_`, `${p.split('_')[0]}_Other_`] },
  { id: `${p}_Classes_List`, label: L.classes, children: [`${p.split('_')[0]}_Classes_`] },
]

/** UnrealCore 的文件在論壇上 */
export const unrealCoreDocs = 'https://forum.karltw.com/docs/unrealcore'

export const products: Product[] = [
  {
    // 文件已移到論壇，舊網址由 middleware/unrealcore-forum.global.ts 轉過去
    id: 'unreal_core', name: 'UnrealCore', kind: 'plugin',
    path: unrealCoreDocs,
    summary: [
      'Custom HUDs, GUIs, player animations, mob models and equipment models. Works with the UnrealCore client mod.',
      '自訂 HUD、GUI、人物動作、生物模型與裝備模型，搭配 UnrealCore 客戶端模組使用。',
      '自定义 HUD、GUI、人物动作、生物模型与装备模型，搭配 UnrealCore 客户端模组使用。',
      'HUD、GUI、プレイヤーの動作、モブモデル、装備モデルをカスタマイズできます。UnrealCore クライアント MOD と一緒に使います。',
      'HUD, GUI, 플레이어 동작, 몹 모델, 장비 모델을 사용자 지정합니다. UnrealCore 클라이언트 모드와 함께 사용합니다.',
    ],
    nav: [],
  },
  {
    id: 'fancy_rpg', name: 'FancyRPG', kind: 'plugin',
    path: '/plugins/fancy_rpg/FancyRPGIndex',
    summary: ['RPG plugin for Minecraft servers.', 'Minecraft 伺服器用的 RPG 插件。', 'Minecraft 服务器用的 RPG 插件。', 'Minecraft サーバー用の RPG プラグインです。', 'Minecraft 서버용 RPG 플러그인입니다.'],
    nav: [{ items: [{ id: 'FRP_Introduce', label: L.intro }, { id: 'FRP_DownLoad', label: L.download }] }],
  },
  {
    id: 'custom_display', name: 'CustomDisplay', kind: 'plugin', alias: 'cd',
    path: '/plugins/custom_display/CustomDisplayIndex',
    summary: [
      'Damage numbers, class system and custom actions in one plugin. Now split into the Fancy series; repairs only.',
      '傷害顯示、職業系統與自訂動作的整合插件。功能已拆分到 Fancy 系列，目前只做修復。',
      '伤害显示、职业系统与自定义动作的整合插件。功能已拆分到 Fancy 系列，目前只做修复。',
      'ダメージ表示、クラスシステム、カスタムアクションをまとめたプラグイン。機能は Fancy シリーズに分割され、現在は修正のみです。',
      '피해 표시, 클래스 시스템, 사용자 지정 액션을 합친 플러그인입니다. 기능은 Fancy 시리즈로 나뉘었으며 현재는 수정만 합니다.',
    ],
    link: spigot('custom-display.85568'),
    nav: [
      { items: [
        { id: 'CDI_Introduce', label: L.intro }, { id: 'CDI_Commands', label: L.commands },
        { id: 'CDI_Config', label: L.config }, { id: 'CDI_ModDownLoad', label: ['Mod download', '模組下載', '模组下载', 'MOD のダウンロード', '모드 다운로드'] },
        { id: 'CDI_Video', label: L.video },
      ] },
      { label: ['Tutorials', '教學與範例', '教学与示例', 'チュートリアルと例', '튜토리얼과 예시'], items: [
        { id: 'CDI_Teaching', label: ['Tutorials', '教學', '教学', 'チュートリアル', '튜토리얼'], children: ['CDI_Teach_'] },
        { id: 'CDI_Example_List', label: L.examples, children: ['CDI_Example_'] },
      ] },
      { label: L.action, items: [
        ...actionItems('CDI_Action'),
        { id: 'CDI_MOD_ModMessage', label: ['Mod', '模組', '模组', 'MOD', '모드'] },
      ] },
      { label: L.character, items: [
        { id: 'CDI_Character_Character', label: L.character, children: ['CDI_Character_Character_'] },
        { id: 'CDI_Character_Placeholders', label: L.placeholders },
        { id: 'CDI_Character_Attribute', label: ['Attributes', '屬性', '属性', '属性', '속성'] },
      ] },
      { label: L.classes, items: [
        { id: 'CDI_Class_Main', label: ['Main file', '主設定', '主配置', 'メイン設定', '메인 설정'] },
        { id: 'CDI_Class_Action', label: L.action },
        { id: 'CDI_Class_Attributes', label: ['Attributes', '屬性', '属性', '属性', '속성'], children: ['CDI_Class_Attributes_'] },
        { id: 'CDI_Class_Level', label: ['Level', '等級', '等级', 'レベル', '레벨'] },
        { id: 'CDI_Class_Skill', label: ['Skill', '技能', '技能', 'スキル', '스킬'] },
      ] },
      { label: ['Other', '其他', '其他', 'その他', '기타'], items: [
        { id: 'CDI_Item', label: ['Item', '物品', '物品', 'アイテム', '아이템'] }, { id: 'CDI_GUI', label: 'GUI' },
        { id: 'CDI_TexturePack', label: ['Texture pack', '材質包', '材质包', 'リソースパック', '리소스 팩'] },
      ] },
    ],
  },
  {
    id: 'fancy_core', name: 'FancyCore', kind: 'series', alias: 'fcore', path: series('fancy_core', 'FancyCoreIndex'),
    summary: ['The core every Fancy plugin builds on: actions, targets and placeholders.', 'Fancy 系列的核心，提供動作、目標與佔位符。', 'Fancy 系列的核心，提供动作、目标与占位符。', 'Fancy シリーズのコア。アクション、ターゲット、プレースホルダーを提供します。', 'Fancy 시리즈의 핵심으로 액션, 대상, 플레이스홀더를 제공합니다.'],
    requires: ['ProtocolLib', 'PlaceholderAPI', 'Vault', 'ProtocolSupport', 'LightAPI', 'Citizens', 'ModelEngine'], link: spigot('fancycore.94736'),
    nav: [
      ...basic('FCO', [{ id: 'FCO_Aims', label: ['Targets', '目標', '目标', 'ターゲット', '대상'], children: ['FCO_Aims_'] }, { id: 'FCO_Examples', label: L.examples, children: ['FCO_Example_'] }]),
      { label: L.action, items: actionItems('FCO') },
      { label: L.character, items: [
        { id: 'FCO_Character_Character', label: L.character, children: ['FCO_Character_Character_'] },
        { id: 'FCO_Character_Placeholders', label: L.placeholders },
        { id: 'FCO_Character_Attribute', label: ['Attributes', '屬性', '属性', '属性', '속성'] },
      ] },
    ],
  },
  {
    id: 'fancy_pack', name: 'FancyPack', kind: 'series', alias: 'fpack', path: series('fancy_pack', 'FancyPackIndex'),
    summary: ['Send a resource pack to players when they join.', '玩家登入時自動發送材質包。', '玩家登录时自动发送材质包。', 'プレイヤーの参加時にリソースパックを自動で送信します。', '플레이어가 접속하면 리소스 팩을 자동으로 보냅니다.'],
    requires: ['FancyCore'], link: spigot('fancypack.94737'), nav: basic('FPA'),
  },
  {
    id: 'fancy_chat', name: 'FancyChat', kind: 'series', alias: 'fchat', path: series('fancy_chat', 'FancyChatIndex'),
    summary: ['Chat format, colours, permission prefixes and clickable messages. Supports BungeeCord.', '自訂聊天格式、顏色、權限前後綴與可點擊訊息，支援 BungeeCord。', '自定义聊天格式、颜色、权限前后缀与可点击消息，支持 BungeeCord。', 'チャットの形式、色、権限ごとの接頭辞、クリックできるメッセージを設定できます。BungeeCord に対応しています。', '채팅 형식, 색상, 권한별 접두사, 클릭 가능한 메시지를 설정합니다. BungeeCord를 지원합니다.'],
    requires: ['FancyCore'], link: spigot('fancychat.94838'), nav: basic('FCH'),
  },
  {
    id: 'fancy_team', name: 'FancyTeam', kind: 'series', alias: 'fteam', path: series('fancy_team', 'FancyTeamIndex'),
    summary: ['Party system with a menu for players.', '組隊系統，玩家可用選單操作。', '组队系统，玩家可用菜单操作。', 'プレイヤーがメニューで操作できるパーティーシステムです。', '플레이어가 메뉴로 사용할 수 있는 파티 시스템입니다.'],
    requires: ['FancyCore', 'FancyMobs'], link: spigot('fancyteam.95051'), nav: basic('FTE'),
  },
  {
    id: 'fancy_mobs', name: 'FancyMobs', kind: 'series', alias: 'fmobs', path: series('fancy_mobs', 'FancyMobsIndex'),
    summary: ['Give mobs a level, race and combat stats.', '為生物設定等級、種族與戰鬥屬性。', '为生物设置等级、种族与战斗属性。', 'モブにレベル、種族、戦闘ステータスを設定します。', '몹에 레벨, 종족, 전투 능력치를 설정합니다.'],
    requires: ['MythicMobs', 'ModelEngine', 'FancyCore'], link: spigot('fancymobs.95079'), nav: basic('FMO'),
  },
  {
    id: 'fancy_drop', name: 'FancyDrop', kind: 'series', alias: 'fdrop', path: series('fancy_drop', 'FancyDropIndex'),
    summary: ['Decide who gets the loot and show the drop on screen.', '設定掉落物分配方式，並顯示掉落資訊。', '设置掉落物分配方式，并显示掉落信息。', 'ドロップ品の分配方法を決め、ドロップ情報を画面に表示します。', '전리품 분배 방식을 정하고 드롭 정보를 화면에 표시합니다.'],
    requires: ['FancyCore', 'FancyMobs'], link: spigot('fancydrop.95081'), nav: basic('FDR', [{ id: 'FDR_Video', label: L.video }]),
  },
  {
    id: 'fancy_action', name: 'FancyAction', kind: 'series', alias: 'faction', path: series('fancy_action', 'FancyActionIndex'),
    summary: ['Run FancyCore actions when something happens, such as attacking or joining.', '在攻擊、登入等時機觸發 FancyCore 的動作。', '在攻击、登录等时机触发 FancyCore 的动作。', '攻撃や参加などのタイミングで FancyCore のアクションを実行します。', '공격이나 접속 같은 시점에 FancyCore 액션을 실행합니다.'],
    requires: ['MythicLib', 'FancyCore', 'FancyEquipment', 'Citizens', 'ModelEngine'], link: spigot('fancyaction.95531'),
    nav: basic('FAC', [
      { id: 'FAC_Action', label: L.action }, { id: 'FAC_Trigger', label: ['Triggers', '觸發', '触发', 'トリガー', '트리거'] },
      { id: 'FAC_Examples', label: L.examples, children: ['FAC_Example_'] },
    ]),
  },
  {
    id: 'fancy_item', name: 'FancyItems', kind: 'series', alias: 'fitems', path: series('fancy_item', 'FancyItemsIndex'),
    summary: ['Create custom items in files or in game.', '用設定檔或遊戲內編輯器製作自訂物品。', '用配置文件或游戏内编辑器制作自定义物品。', '設定ファイルやゲーム内エディターでカスタムアイテムを作成します。', '설정 파일이나 게임 내 편집기로 사용자 지정 아이템을 만듭니다.'],
    requires: ['FancyCore'], link: spigot('fancyitems.95957'),
    nav: basic('FIT', [{ id: 'FIT_Enchantments', label: ['Enchantments', '附魔', '附魔', 'エンチャント', '마법 부여'] }]),
  },
  {
    id: 'fancy_equipment', name: 'FancyEquipment', kind: 'series', alias: 'feqm', path: series('fancy_equipment', 'FancyEquipmentIndex'),
    summary: ['Extra equipment slots such as back, face, accessories and artifacts.', '新增背部、臉部、飾品、神器等裝備欄位。', '新增背部、脸部、饰品、神器等装备栏位。', '背中、顔、アクセサリー、アーティファクトなどの装備スロットを追加します。', '등, 얼굴, 장신구, 유물 등의 장비 슬롯을 추가합니다.'],
    requires: ['FancyCore'], link: spigot('fancyequipment.95958'), nav: basic('FEQ'),
  },
  {
    id: 'fancy_attributes', name: 'FancyAttributes', kind: 'series', alias: 'fattr', path: series('fancy_attributes', 'FancyAttributesIndex'),
    summary: ['Find leftover custom attributes on players and remove them.', '檢查玩家身上殘留的自訂屬性，並依關鍵字刪除。', '检查玩家身上残留的自定义属性，并按关键字删除。', 'プレイヤーに残ったカスタム属性を調べ、キーワードで削除します。', '플레이어에게 남은 사용자 지정 속성을 찾아 키워드로 제거합니다.'],
    requires: ['FancyCore'], link: spigot('fancyattributes.96003'), nav: basic('FAT'),
  },
  {
    id: 'fancy_gui', name: 'FancyGui', kind: 'series', alias: 'fgui', path: series('fancy_gui', 'FancyGUIIndex'),
    summary: ['Custom chest menus and mod-side interfaces.', '自訂箱子選單與模組介面。', '自定义箱子菜单与模组界面。', 'カスタムチェストメニューと MOD 側の画面。', '사용자 지정 상자 메뉴와 모드 화면.'],
    requires: ['FancyCore'], link: spigot('fancygui.96026'),
    nav: [
      ...basic('FGU', [{ id: 'FGU_Placeholders', label: L.placeholders }, { id: 'FGU_API', label: 'API', children: ['FGU_API_'] }]),
      { label: ['Mod GUI', '模組介面', '模组界面', 'MOD 画面', '모드 GUI'], items: ['GUI', 'Button', 'MenuButton', 'CheckBox', 'ChoiceBox', 'Entity', 'Item', 'OptionSlider', 'PullPanel', 'SlotItem', 'TextField', 'Image', 'Text'].map(n => ({ id: `FGU_MConfig_${n}`, label: n })) },
    ],
  },
  {
    id: 'fancy_classes', name: 'FancyClasses', kind: 'series', alias: 'fclasses', path: series('fancy_classes', 'FancyClassesIndex'),
    summary: ['Custom classes with levels, stat points and skills.', '自訂職業、等級、屬性點與技能。', '自定义职业、等级、属性点与技能。', 'レベル、ステータスポイント、スキルを備えたカスタムクラス。', '레벨, 능력치 포인트, 스킬이 있는 사용자 지정 클래스.'],
    requires: ['FancyCore', 'FancyMobs', 'FancyAction'], link: spigot('fancyclasses.96628'),
    nav: basic('FCL', [{ id: 'FCL_Placeholders', label: L.placeholders }]),
  },
  {
    id: 'fancy_hud', name: 'FancyHUD', kind: 'series', alias: 'fhud', path: series('fancy_hud', 'FancyHUDIndex'),
    summary: ['Customise the HUD shown by the client mod.', '自訂客戶端模組顯示的 HUD。', '自定义客户端模组显示的 HUD。', 'クライアント MOD が表示する HUD をカスタマイズします。', '클라이언트 모드가 표시하는 HUD를 사용자 지정합니다.'],
    requires: ['FancyCore'], link: spigot('fancyhud.97854'), nav: basic('FHU'),
  },
  {
    id: 'mod_unreal_core', name: 'UnrealCore', kind: 'mod', path: `${unrealCoreDocs}/UnrealCoreDownLoad`,
    summary: ['Client mod that draws what the UnrealCore plugin sends.', '客戶端模組，顯示 UnrealCore 插件傳送的內容。', '客户端模组，显示 UnrealCore 插件发送的内容。', 'UnrealCore プラグインが送信した内容を表示するクライアント MOD です。', 'UnrealCore 플러그인이 보내는 내용을 표시하는 클라이언트 모드입니다.'],
    nav: [],
  },
  {
    id: 'fancy_discord', name: 'FancyDiscord', kind: 'mod', path: '/mods/fancy_discord/FancyDiscordIndex',
    summary: ['Connect the server chat with a Discord channel.', '連接伺服器聊天與 Discord 頻道。', '连接服务器聊天与 Discord 频道。', 'サーバーのチャットを Discord チャンネルとつなぎます。', '서버 채팅을 Discord 채널과 연결합니다.'],
    link: curse('fancydiscord'),
    nav: [{ items: [{ id: 'FDI_Introduce', label: L.intro }, { id: 'FDI_Commands', label: L.commands }, { id: 'FDI_Config', label: L.config }, { id: 'FDI_Video', label: L.video }] }],
  },
  {
    id: 'fancy_clear', name: 'FancyClear', kind: 'mod', path: '/mods/fancy_clear/FancyClearIndex',
    summary: ['Clear mobs and items automatically when there are too many.', '生物或掉落物過多時自動清理。', '生物或掉落物过多时自动清理。', 'モブやアイテムが多すぎるときに自動で削除します。', '몹이나 아이템이 너무 많으면 자동으로 제거합니다.'],
    link: curse('fancyclear'),
    nav: [{ items: [{ id: 'FCL_Introduce', label: L.intro }, { id: 'FCL_Commands', label: L.commands }, { id: 'FCL_Config', label: L.config }, { id: 'FCL_Video', label: L.video }] }],
  },
  {
    id: 'fancy_client', name: 'FancyClient', kind: 'mod', path: '/mods/fancy_client/FancyClientIndex',
    summary: ['Client-side companion for the FancyCore plugin.', 'FancyCore 插件的客戶端輔助模組。', 'FancyCore 插件的客户端辅助模组。', 'FancyCore プラグインのクライアント側補助 MOD です。', 'FancyCore 플러그인의 클라이언트용 보조 모드입니다.'],
    link: curse('fancyclient'),
    nav: [{ items: [{ id: 'FCM_Introduce', label: L.intro }, { id: 'FCM_Video', label: L.video }] }],
  },
]

export const kinds: { id: Product['kind']; label: LangText; note: LangText }[] = [
  { id: 'plugin', label: ['Plugins', '插件', '插件', 'プラグイン', '플러그인'], note: ['Installed on the server', '安裝在伺服器端', '安装在服务器端', 'サーバーにインストールします', '서버에 설치합니다'] },
  { id: 'series', label: ['Fancy series', 'Fancy 系列', 'Fancy 系列', 'Fancy シリーズ', 'Fancy 시리즈'], note: ['Install the ones you need on top of FancyCore', '以 FancyCore 為核心，按需求安裝', '以 FancyCore 为核心，按需求安装', 'FancyCore をコアとして、必要なものをインストールします', 'FancyCore를 핵심으로 필요한 것만 설치합니다'] },
  { id: 'mod', label: ['Mods', '模組', '模组', 'MOD', '모드'], note: ['Placed in the mods folder', '放進 mods 資料夾使用', '放进 mods 文件夹使用', 'mods フォルダーに入れて使います', 'mods 폴더에 넣어 사용합니다'] },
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

/** 連到其他網站時開新分頁 */
export const newTab = (path: string) => path.startsWith('http') ? '_blank' : undefined
