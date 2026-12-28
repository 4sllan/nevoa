<script setup lang="ts">
const { t } = useI18n()

const password = ref('')
const confirm = ref('')
const hidePassword = ref(false)
const hideConfirm = ref(false)
const errors = reactive({ password: '', confirm: '' })
const status = ref<'loading' | 'form' | 'expired' | 'done'>('loading')
const errorBanner = ref('')
const sending = ref(false)

const MIN_PASSWORD = 6

onMounted(async () => {
  const supabase = useSupabase()
  if (!supabase) { status.value = 'expired'; return }
  const { data: { session } } = await supabase.auth.getSession()
  status.value = session ? 'form' : 'expired'
})

function validate(field: 'password' | 'confirm') {
  if (field === 'password') {
    errors.password = !password.value
      ? 'auth.errors.required'
      : (password.value.length >= MIN_PASSWORD ? '' : 'auth.errors.passwordMin')
  }
  if (field === 'confirm') {
    errors.confirm = confirm.value === password.value ? '' : 'auth.errors.passwordMismatch'
  }
}

async function submit() {
  validate('password'); validate('confirm')
  if (errors.password || errors.confirm || sending.value) return
  const supabase = useSupabase()
  if (!supabase) { errorBanner.value = 'auth.errors.generic'; return }

  sending.value = true
  errorBanner.value = ''
  const { error } = await supabase.auth.updateUser({ password: password.value })
  sending.value = false
  if (error) { errorBanner.value = 'auth.errors.generic'; return }
  status.value = 'done'
}

useSeoMeta({ title: t('auth.resetTitle') })
</script>

<template>
  <div class="nv-theme-scope" data-nv-auth>
    <div class="nv-auth-page">
      <div class="nv-auth-content">
        <AuthCard
          v-if="status === 'loading'"
          :title="t('auth.resetTitle')"
          :subtitle="t('auth.callbackWorking')"
        />

        <AuthCard
          v-else-if="status === 'expired'"
          :title="t('auth.expiredTitle')"
          :subtitle="t('auth.expiredText')"
        >
          <template #footer>
            <NuxtLinkLocale to="/recuperar-senha" class="nv-login-link">
              {{ t('auth.requestNewLink') }}
            </NuxtLinkLocale>
          </template>
        </AuthCard>

        <AuthCard
          v-else-if="status === 'done'"
          :title="t('auth.resetSuccessTitle')"
          :subtitle="t('auth.resetSuccessText')"
        >
          <template #footer>
            <NuxtLinkLocale to="/" class="nv-login-link">
              {{ t('auth.backToSite') }}
            </NuxtLinkLocale>
          </template>
        </AuthCard>

        <AuthCard
          v-else
          :title="t('auth.resetTitle')"
          :subtitle="t('auth.resetSubtitle')"
        >
          <form class="nv-login-form" novalidate @submit.prevent="submit">
            <p v-if="errorBanner" class="nv-login-notice nv-login-notice-error">
              {{ t(errorBanner) }}
            </p>

            <div>
              <label class="nv-login-label" for="reset-password">
                {{ t('auth.passwordLabel') }}
              </label>
              <div class="nv-login-field">
                <input
                  id="reset-password"
                  v-model="password"
                  :type="hidePassword ? 'text' : 'password'"
                  autocomplete="new-password"
                  :placeholder="t('auth.passwordPlaceholder')"
                  class="nv-login-input nv-login-password"
                  :class="{ 'nv-login-input-error': !!errors.password }"
                  @blur="validate('password')"
                  @input="errors.password && validate('password')"
                >
                <button
                  type="button"
                  class="nv-login-eye"
                  :title="hidePassword ? t('auth.hidePassword') : t('auth.showPassword')"
                  @click="hidePassword = !hidePassword"
                >
                  <UIcon :name="hidePassword ? 'i-lucide-eye-off' : 'i-lucide-eye'" class="size-[18px]" />
                </button>
              </div>
              <p v-if="errors.password" class="nv-login-error">
                {{ t(errors.password, { min: MIN_PASSWORD }) }}
              </p>
            </div>

            <div>
              <label class="nv-login-label" for="reset-confirm">
                {{ t('auth.confirmPasswordLabel') }}
              </label>
              <div class="nv-login-field">
                <input
                  id="reset-confirm"
                  v-model="confirm"
                  :type="hideConfirm ? 'text' : 'password'"
                  autocomplete="new-password"
                  :placeholder="t('auth.passwordPlaceholder')"
                  class="nv-login-input nv-login-password"
                  :class="{ 'nv-login-input-error': !!errors.confirm }"
                  @blur="validate('confirm')"
                  @input="errors.confirm && validate('confirm')"
                >
                <button
                  type="button"
                  class="nv-login-eye"
                  :title="hideConfirm ? t('auth.hidePassword') : t('auth.showPassword')"
                  @click="hideConfirm = !hideConfirm"
                >
                  <UIcon :name="hideConfirm ? 'i-lucide-eye-off' : 'i-lucide-eye'" class="size-[18px]" />
                </button>
              </div>
              <p v-if="errors.confirm" class="nv-login-error">
                {{ t(errors.confirm) }}
              </p>
            </div>

            <div class="nv-login-actions">
              <button type="submit" class="nv-login-button nv-login-primary" :disabled="sending">
                <span>{{ t('auth.resetSubmit') }}</span>
              </button>
            </div>
          </form>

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
