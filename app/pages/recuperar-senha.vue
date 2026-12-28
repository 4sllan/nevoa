<script setup lang="ts">
const { t } = useI18n()
const { app } = useRuntimeConfig()

const email = ref('')
const error = ref('')
const sending = ref(false)
const sent = ref(false)

function validate() {
  error.value = !email.value.trim()
    ? 'auth.errors.required'
    : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'auth.errors.email')
}

async function submit() {
  validate()
  if (error.value || sending.value) return
  const supabase = useSupabase()
  if (!supabase) return

  sending.value = true
  await supabase.auth.resetPasswordForEmail(email.value.trim(), {
    redirectTo: `${window.location.origin}${app.baseURL}redefinir-senha`
  })
  sending.value = false
  // confirmacao neutra: nao revela se o e-mail existe
  sent.value = true
}

useSeoMeta({ title: t('auth.recoveryTitle') })
</script>

<template>
  <div class="nv-theme-scope" data-nv-auth>
    <div class="nv-auth-page">
      <div class="nv-auth-content">
        <AuthCard
          v-if="!sent"
          :title="t('auth.recoveryTitle')"
          :subtitle="t('auth.recoverySubtitle')"
        >
          <form class="nv-login-form" novalidate @submit.prevent="submit">
            <div>
              <label class="nv-login-label" for="recovery-email">
                {{ t('auth.emailLabel') }}
              </label>
              <div class="nv-login-field">
                <input
                  id="recovery-email"
                  v-model="email"
                  type="email"
                  autocomplete="email"
                  :placeholder="t('auth.emailPlaceholder')"
                  class="nv-login-input"
                  :class="{ 'nv-login-input-error': !!error }"
                  @blur="validate"
                  @input="error && validate()"
                >
              </div>
              <p v-if="error" class="nv-login-error">
                {{ t(error) }}
              </p>
            </div>

            <div class="nv-login-actions">
              <button type="submit" class="nv-login-button nv-login-primary" :disabled="sending">
                <span>{{ t('auth.recoverySubmit') }}</span>
              </button>
            </div>
          </form>

          <template #footer>
            <NuxtLinkLocale to="/" class="nv-login-link">
              {{ t('auth.backToSite') }}
            </NuxtLinkLocale>
          </template>
        </AuthCard>

        <AuthCard
          v-else
          :title="t('auth.recoverySentTitle')"
          :subtitle="t('auth.recoverySentText')"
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
