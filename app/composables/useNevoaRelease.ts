export interface NevoaReleaseAsset {
  name: string
  browser_download_url: string
  size: number
}

export interface NevoaRelease {
  tag_name: string
  html_url: string
  assets: NevoaReleaseAsset[]
}

export const NEVOA_REPO_URL = 'https://github.com/4sllan/nevoa'
export const NEVOA_RELEASES_URL = `${NEVOA_REPO_URL}/releases`
export const NEVOA_LATEST_RELEASE_URL = `${NEVOA_RELEASES_URL}/latest`
export const NEVOA_LATEST_RELEASE_API = `https://api.github.com/repos/4sllan/nevoa/releases/latest`

export type NevoaPlatform = 'mac' | 'windows' | 'linux'

export const NEVOA_PLATFORM_MATCHERS: Record<NevoaPlatform, RegExp[]> = {
  mac: [/\.dmg$/i, /mac.*\.zip$/i],
  windows: [/\.exe$/i, /\.msi$/i],
  linux: [/\.appimage$/i, /\.deb$/i, /\.rpm$/i]
}

export function detectNevoaPlatform(): NevoaPlatform | null {
  const ua = navigator.userAgent
  if (/android|iphone|ipad|ipod/i.test(ua)) return null

  const platform = (navigator as Navigator & { userAgentData?: { platform?: string } })
    .userAgentData?.platform || ua
  const p = platform.toLowerCase()

  if (p.includes('mac')) return 'mac'
  if (p.includes('win')) return 'windows'
  if (p.includes('linux') || p.includes('x11')) return 'linux'
  return null
}

export function findNevoaAsset(release: NevoaRelease, platform: NevoaPlatform): NevoaReleaseAsset | null {
  for (const pattern of NEVOA_PLATFORM_MATCHERS[platform]) {
    const asset = release.assets?.find(a => pattern.test(a.name))
    if (asset) return asset
  }
  return null
}

export function useNevoaRelease() {
  return useState<NevoaRelease | null>('nevoa-release', () => null)
}

export async function fetchNevoaLatestRelease(): Promise<NevoaRelease | null> {
  const release = useNevoaRelease()
  if (release.value) return release.value
  try {
    release.value = await $fetch<NevoaRelease>(NEVOA_LATEST_RELEASE_API)
  } catch {
    return null
  }
  return release.value
}
