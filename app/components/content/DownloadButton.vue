<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const platform = ref<NevoaPlatform | null>(null)
const downloadUrl = ref<string | null>(null)

const label = computed(() =>
  platform.value ? t(`downloads.for.${platform.value}`) : t('downloads.viewReleases')
)
const to = computed(() =>
  downloadUrl.value
  || (platform.value ? NEVOA_LATEST_RELEASE_URL : localePath('/releases'))
)
const external = computed(() => to.value.startsWith('http'))

onMounted(async () => {
  platform.value = detectNevoaPlatform()
  if (!platform.value) return

  const release = await fetchNevoaLatestRelease()
  const asset = release && findNevoaAsset(release, platform.value)
  if (asset) downloadUrl.value = asset.browser_download_url
})
</script>

<template>
  <UButton
    :to="to"
    :target="external ? '_blank' : undefined"
    size="xl"
    :trailing-icon="platform ? 'i-lucide-arrow-down-to-line' : 'i-lucide-arrow-right'"
  >
    {{ label }}
  </UButton>
</template>
