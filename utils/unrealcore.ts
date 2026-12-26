/**
 * UnrealCore 已發布的版本。
 * 模組的載入器與 Minecraft 版本取自各發布 jar 的 mods.toml / fabric.mod.json，
 * 插件支援版本依論壇說明與已發布的模組整理。
 */
import { resource } from './addons'

export type Loader = 'Forge' | 'Fabric' | 'NeoForge'
export interface ModRelease { loader: Loader; minecraft: string; line: '2.0' | '3.0'; version: string; loaderVersion: string }

const mod = (loader: Loader, minecraft: string, line: '2.0' | '3.0', loaderVersion: string): ModRelease =>
  ({ loader, minecraft, line, version: line === '3.0' ? '3.0-beta1' : '2.0-beta90', loaderVersion })

export const modReleases: ModRelease[] = [
  mod('Forge', '1.16.5', '2.0', 'Forge 36+'),
  mod('Forge', '1.20.1', '2.0', 'Forge 47+'),
  mod('Forge', '1.20.1', '3.0', 'Forge 47+'),
  mod('Forge', '1.20.2', '2.0', 'Forge 48+'),
  mod('Forge', '1.20.4', '2.0', 'Forge 49+'),
  mod('Fabric', '1.20.1', '2.0', 'Fabric Loader 0.15.3+'),
  mod('Fabric', '1.20.2', '2.0', 'Fabric Loader 0.15.3+'),
  mod('Fabric', '1.20.4', '2.0', 'Fabric Loader 0.16.5+'),
  mod('Fabric', '1.21.4', '2.0', 'Fabric Loader 0.16.9+'),
  mod('NeoForge', '1.21.4', '2.0', 'NeoForge 21.4+'),
]

export const pluginReleases = [
  { line: '2.0', version: '2.0-beta82', minecraft: '1.16.5 - 1.21.4', server: 'Spigot / Paper / Folia / Arclight / MultiPaper / CatServer / Mohist', url: resource(1) },
  { line: '3.0', version: '3.0-beta1', minecraft: '1.20.1', server: 'Spigot / Paper', url: resource(71) },
]

/** 模組在論壇的下載頁 */
export const modDownload = { '2.0': resource(2), '3.0': resource(71) }

export const dependencies = {
  fabricApi: 'https://modrinth.com/mod/fabric-api',
  waterMedia: 'https://modrinth.com/mod/watermedia/version/2.1.16',
}
export const modSource = 'https://github.com/s99889989/UnrealCore-Forge-1.20.1-3.0'
