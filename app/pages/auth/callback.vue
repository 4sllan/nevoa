<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const status = ref<'loading' | 'confirmed' | 'expired'>('loading')

onMounted(async () => {
  const supabase = useSupabase()
  if (!supabase) { status.value = 'expired'; return }

  const url = new URL(window.location.href)
  const type = url.searchParams.get('type')
    || new URLSearchParams(url.hash.slice(1)).get('type')
  const hasError = url.searchParams.has('error')
    || new URLSearchParams(url.hash.slice(1)).has('error')

  if (hasError) { status.value = 'expired'; return }

  const code = url.searchParams.get('code')
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (error) { status.value = 'expired'; return }
  } else {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) { status.value = 'expired'; return }
  }

  if (type === 'recovery') {
    await navigateTo(localePath('/redefinir-senha'), { replace: true })
    return
  }
  status.value = 'confirmed'
})

useSeoMeta({ title: t('auth.signupTitle') })
</script>

<template>
  <div class="nv-theme-scope" data-nv-auth>
    <div class="nv-auth-page">
      <div class="nv-auth-content">
        <AuthCard
          v-if="status === 'loading'"
          :title="t('auth.signupTitle')"
          :subtitle="t('auth.callbackWorking')"
        />

        <AuthCard
          v-else-if="status === 'expired'"
          :title="t('auth.expiredTitle')"
          :subtitle="t('auth.expiredText')"
        >
          <template #footer>
            <NuxtLinkLocale to="/inscricao" class="nv-login-link">
              {{ t('auth.signup') }}
            </NuxtLinkLocale>
          </template>
        </AuthCard>

        <AuthCard
          v-else
          :title="t('auth.confirmTitle')"
          :subtitle="t('auth.confirmText')"
        >
          <template #footer>
            <NuxtLinkLocale to="/" class="nv-login-link">
              {{ t('auth.backToSite') }}
            </NuxtLinkLocale>
          </template>
        </AuthCard>
      </div>
    </div>
  </div>
</template>
