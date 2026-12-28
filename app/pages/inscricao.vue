<script setup lang="ts">
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  OAuthProvider
} from 'firebase/auth'

const { t } = useI18n()
const { app } = useRuntimeConfig()

const callbackUrl = () =>
  `${window.location.origin}${app.baseURL}auth/callback`

const email = ref('')
const password = ref('')
const confirm = ref('')
const hidePassword = ref(false)
const hideConfirm = ref(false)
const errors = reactive({ email: '', password: '', confirm: '' })
const sending = ref(false)
const state = ref<'form' | 'sent' | 'done'>('form')
const errorBanner = ref('')

const MIN_PASSWORD = 6

function validate(field: 'email' | 'password' | 'confirm') {
  if (field === 'email') {
    errors.email = !email.value.trim()
      ? 'auth.errors.required'
      : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'auth.errors.email')
  }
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
  validate('email'); validate('password'); validate('confirm')
  if (errors.email || errors.password || errors.confirm || sending.value) return

  sending.value = true
  errorBanner.value = ''
  try {
    const auth = useFirebaseAuth()
    const credential = await createUserWithEmailAndPassword(auth, email.value.trim(), password.value)
    await sendEmailVerification(credential.user, { url: callbackUrl() })
    state.value = 'sent'
  } catch {
    errorBanner.value = 'auth.errors.generic'
  }
  sending.value = false
}

async function oauth(provider: 'google' | 'azure' | 'github') {
  const providers = {
    google: new GoogleAuthProvider(),
    azure: new OAuthProvider('microsoft.com'),
    github: new GithubAuthProvider()
  }
  try {
    await signInWithPopup(useFirebaseAuth(), providers[provider])
    state.value = 'done'
  } catch {
    errorBanner.value = 'auth.errors.generic'
  }
}

useSeoMeta({ title: t('auth.signupTitle') })
</script>

<template>
  <div class="nv-theme-scope" data-nv-auth>
    <div class="nv-auth-page">
      <div class="nv-auth-content">
        <AuthCard
          v-if="state === 'form'"
          :title="t('auth.signupTitle')"
          :subtitle="t('auth.signupSubtitle')"
          providers
          @oauth="oauth"
        >
          <form class="nv-login-form" novalidate @submit.prevent="submit">
            <p v-if="errorBanner" class="nv-login-notice nv-login-notice-error">
              {{ t(errorBanner) }}
            </p>

            <div>
              <label class="nv-login-label" for="signup-email">
                {{ t('auth.emailLabel') }}
              </label>
              <div class="nv-login-field">
                <input
                  id="signup-email"
                  v-model="email"
                  type="email"
                  autocomplete="email"
                  :placeholder="t('auth.emailPlaceholder')"
                  class="nv-login-input"
                  :class="{ 'nv-login-input-error': !!errors.email }"
                  @blur="validate('email')"
                  @input="errors.email && validate('email')"
                >
              </div>
              <p v-if="errors.email" class="nv-login-error">
                {{ t(errors.email) }}
              </p>
            </div>

            <div>
              <label class="nv-login-label" for="signup-password">
                {{ t('auth.passwordLabel') }}
              </label>
              <div class="nv-login-field">
                <input
                  id="signup-password"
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
              <label class="nv-login-label" for="signup-confirm">
                {{ t('auth.confirmPasswordLabel') }}
              </label>
              <div class="nv-login-field">
                <input
                  id="signup-confirm"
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
              <div class="nv-login-recovery">
                <NuxtLinkLocale to="/recuperar-senha" class="nv-login-link">
                  {{ t('auth.forgotPassword') }}
                </NuxtLinkLocale>
              </div>

              <button type="submit" class="nv-login-button nv-login-primary" :disabled="sending">
                <span>{{ t('auth.signupSubmit') }}</span>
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
          v-else-if="state === 'sent'"
          :title="t('auth.signupSuccessTitle')"
          :subtitle="t('auth.signupSuccessText', { email })"
          app-link="nevoa://auth/signup"
        >
          <template #footer>
            <NuxtLinkLocale to="/" class="nv-login-link">
              {{ t('auth.backToSite') }}
            </NuxtLinkLocale>
          </template>
        </AuthCard>

        <AuthCard
          v-else
          :title="t('auth.confirmTitle')"
          :subtitle="t('auth.confirmText')"
          app-link="nevoa://auth/signup"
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
