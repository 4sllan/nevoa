<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

withDefaults(defineProps<{
  showSearch?: boolean
}>(), {
  showSearch: true
})

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const { t } = useI18n()
const localePath = useLocalePath()
const { header } = useAppConfig()
</script>

<template>
  <UHeader
    :ui="{ center: 'flex-1' }"
    :to="header?.to || '/'"
  >
    <UContentSearchButton
      v-if="showSearch && header?.search"
      :collapsed="false"
      class="w-full"
    />

    <template #title>
      <AppLogo />
    </template>

    <template #right>
      <UContentSearchButton
        v-if="showSearch && header?.search"
        class="lg:hidden"
      />

      <LocaleSwitcher />

      <UColorModeButton v-if="header?.colorMode" />

      <UButton
        :to="localePath('/inscricao')"
        :label="t('auth.signup')"
        class="hidden lg:inline-flex"
      />

      <template v-if="header?.links">
        <UButton
          v-for="(link, index) of header.links"
          :key="index"
          v-bind="{ color: 'neutral', variant: 'ghost', ...link }"
        />
      </template>
    </template>

    <template #body>
      <UContentNavigation
        highlight
        :navigation="navigation"
      />
      <UButton
        :to="localePath('/inscricao')"
        :label="t('auth.signup')"
        block
        class="mt-4"
      />
    </template>
  </UHeader>
</template>
