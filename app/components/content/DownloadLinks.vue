<script setup lang="ts">
const { t } = useI18n()

const platforms: { name: string, icon: string, platform: NevoaPlatform }[] = [
  { name: 'macOS', icon: 'i-simple-icons-apple', platform: 'mac' },
  { name: 'Windows', icon: 'i-simple-icons-windows', platform: 'windows' },
  { name: 'Linux', icon: 'i-simple-icons-linux', platform: 'linux' }
]

const release = useNevoaRelease()
const failed = ref(false)

const downloads = computed(() => {
  if (!release.value) return []
  return platforms.flatMap(({ name, icon, platform }) => {
    const asset = findNevoaAsset(release.value!, platform)
    return asset ? [{ platform: name, icon, asset }] : []
  })
})

function formatSize(bytes: number): string {
  if (!bytes) return ''
  const units = ['B', 'KB', 'MB', 'GB']
  const i = Math.min(Math.floor(Math.log2(bytes) / 10), units.length - 1)
  return `${(bytes / 2 ** (10 * i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

onMounted(async () => {
  failed.value = !(await fetchNevoaLatestRelease())
})
</script>

<template>
  <div class="space-y-4 not-prose">
    <div v-if="release" class="flex items-center gap-2">
      <UBadge color="primary" variant="subtle" size="lg">
        {{ release.tag_name }}
      </UBadge>
      <span class="text-sm text-muted">{{ t('downloads.latestVersion') }}</span>
    </div>

    <ul v-if="downloads.length" class="space-y-4">
      <li v-for="item in downloads" :key="item.platform">
        <UCard>
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <UIcon :name="item.icon" class="size-8 text-highlighted" />
              <div>
                <p class="font-semibold text-highlighted">
                  {{ item.platform }}
                </p>
                <p class="text-sm text-muted">
                  {{ item.asset.name }}<span v-if="item.asset.size"> · {{ formatSize(item.asset.size) }}</span>
                </p>
              </div>
            </div>
            <UButton
              :to="item.asset.browser_download_url"
              target="_blank"
              trailing-icon="i-lucide-arrow-down-to-line"
            >
              {{ t('downloads.download') }}
            </UButton>
          </div>
        </UCard>
      </li>
    </ul>

    <UButton
      v-else
      :to="failed ? NEVOA_RELEASES_URL : NEVOA_LATEST_RELEASE_URL"
      target="_blank"
      variant="outline"
      color="neutral"
      trailing-icon="i-lucide-external-link"
    >
      {{ t('downloads.viewOnGithub') }}
    </UButton>
  </div>
</template>
