<script setup lang="ts">
import { applyActionCode } from 'firebase/auth'

const { t } = useI18n()
const localePath = useLocalePath()

const status = ref<'loading' | 'confirmed' | 'expired'>('loading')
const generic = ref(false)

onMounted(async () => {
  const { mode, oobCode } = useRoute().query

  if (mode === 'resetPassword' && oobCode) {
    await navigateTo(
      `${localePath('/redefinir-senha')}?oobCode=${encodeURIComponent(String(oobCode))}`,
      { replace: true }
    )
    return
  }

  if (mode === 'verifyEmail' && oobCode) {
    try {
      await applyActionCode(useFirebaseAuth(), String(oobCode))
      status.value = 'confirmed'
    } catch {
      status.value = 'expired'
    }
    return
  }

  // Chegada sem parametros: continueUrl pos-verificacao do handler hospedado.
  generic.value = true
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
          :title="generic ? t('auth.doneTitle') : t('auth.confirmTitle')"
          :subtitle="generic ? t('auth.doneText') : t('auth.confirmText')"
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
