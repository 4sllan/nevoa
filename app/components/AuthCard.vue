<script setup lang="ts">
const props = withDefaults(defineProps<{
  title: string
  subtitle?: string
  providers?: boolean
  appLink?: string
}>(), {
  subtitle: '',
  providers: false,
  appLink: ''
})

const emit = defineEmits<{
  oauth: [provider: 'google' | 'azure' | 'github']
}>()

const { t } = useI18n()
</script>

<template>
  <div class="nv-login">
    <div class="nv-login-card">
      <div class="nv-login-heading">
        <h1 class="nv-login-title">
          {{ props.title }}
        </h1>
        <p v-if="props.subtitle" class="nv-login-subtitle">
          {{ props.subtitle }}
        </p>
      </div>

      <slot />

      <template v-if="providers">
        <div class="nv-login-separator">
          <span>
            {{ t('auth.separator') }}
          </span>
        </div>

        <div class="nv-login-providers">
          <button type="button" class="nv-login-button nv-login-provider" @click="emit('oauth', 'google')">
            <svg class="provider-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{{ t('auth.providers.google') }}</span>
          </button>
          <button type="button" class="nv-login-button nv-login-provider" @click="emit('oauth', 'azure')">
            <svg class="provider-icon" viewBox="0 0 21 21" aria-hidden="true">
              <path fill="#f25022" d="M1 1h9v9H1z" />
              <path fill="#7fba00" d="M11 1h9v9H1z" />
              <path fill="#00a4ef" d="M1 11h9v9H1z" />
              <path fill="#ffb900" d="M11 11h9v9H1z" />
            </svg>
            <span>{{ t('auth.providers.microsoft') }}</span>
          </button>
          <button type="button" class="nv-login-button nv-login-provider" @click="emit('oauth', 'github')">
            <svg class="provider-icon fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            <span>{{ t('auth.providers.github') }}</span>
          </button>
        </div>
      </template>

      <div v-if="props.appLink" class="nv-login-actions nv-login-app">
        <a :href="props.appLink" class="nv-login-button nv-login-primary">
          {{ t('auth.openApp') }}
        </a>
      </div>

      <div v-if="$slots.footer" class="nv-login-foot">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.nv-login {
  --nv-login-focus-border: #8b28d6;
  --nv-login-focus-shadow: 0 0 0 1px rgb(139 40 214 / 25%);

  box-sizing: border-box;
  width: 100%;
  max-width: var(--nv-auth-max);
  flex-shrink: 0;
  padding-inline: var(--nv-space-4);
  color: var(--nv-text);
  font-size: var(--nv-text-sm);
  line-height: var(--nv-leading-ui);
}

.nv-login-card {
  width: 100%;
  padding: var(--nv-space-8) var(--nv-space-7);
  border: 1px solid var(--nv-border);
  border-radius: var(--nv-radius-xl);
  background: var(--nv-gradient-surface);
  box-shadow: var(--nv-shadow-card);
}

.nv-login-heading {
  margin-bottom: var(--nv-space-6);
  text-align: center;
}

.nv-login-title {
  margin: 0;
  font-size: var(--nv-text-xl);
  font-weight: var(--nv-weight-bold);
  line-height: 1.75rem;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.nv-login-subtitle {
  margin: 6px 0 0;
  color: var(--nv-text-secondary);
}

.nv-login-separator {
  display: flex;
  align-items: center;
  gap: var(--nv-space-3);
  margin-block: var(--nv-space-6);
  color: var(--nv-text-secondary);
  font-size: var(--nv-text-xs);
  line-height: var(--nv-leading-ui);
  white-space: nowrap;
}

.nv-login-separator::before,
.nv-login-separator::after {
  height: 1px;
  flex: 1;
  background: var(--nv-border);
  content: '';
}

.nv-login-providers {
  display: grid;
  gap: var(--nv-space-2);
}

.provider-icon {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}

.nv-login-button {
  display: flex;
  width: 100%;
  min-height: var(--nv-control-height);
  align-items: center;
  justify-content: center;
  gap: var(--nv-space-2);
  padding: 10px var(--nv-space-4);
  border: 1px solid transparent;
  border-radius: var(--nv-radius-md);
  color: var(--nv-text);
  font-size: inherit;
  font-weight: var(--nv-weight-semibold);
  line-height: inherit;
  cursor: pointer;
  transition:
    background-color var(--nv-duration-fast) var(--nv-ease),
    border-color var(--nv-duration-fast) var(--nv-ease),
    box-shadow var(--nv-duration-normal) var(--nv-ease);
}

.nv-login-button:focus-visible {
  outline: none;
  box-shadow: var(--nv-focus-ring);
}

.nv-login-provider {
  border-color: var(--nv-border-control);
  background: var(--nv-field-bg);
}

.nv-login-provider:hover {
  border-color: var(--nv-border-hover);
  background: var(--nv-surface-raised);
}

.nv-login-provider:active {
  background: var(--nv-active);
}

.nv-login-foot {
  margin-top: var(--nv-space-6);
  text-align: center;
}

.nv-login-app {
  margin-top: var(--nv-space-4);
}

.nv-login-app .nv-login-button {
  text-decoration: none;
}

@media (max-width: 639px) {
  .nv-login-card {
    padding-inline: var(--nv-space-4);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nv-login-button {
    transition: none;
  }
}
</style>
