// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/content', '@nuxt/image', '@nuxt/ui', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css', '~/assets/css/auth.css'],
  nitro: {
    prerender: {
      routes: [
        '/redefinir-senha',
        '/auth/callback',
        '/en/redefinir-senha',
        '/en/auth/callback',
        '/es/redefinir-senha',
        '/es/auth/callback'
      ]
    }
  },
  runtimeConfig: {
    public: {
      supabaseUrl: process.env.NUXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '',
      supabasePublishableKey: process.env.NUXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || ''
    }
  },
  i18n: {
    defaultLocale: 'pt',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    baseUrl: 'https://4sllan.github.io/nevoa',
    locales: [
      { code: 'pt', language: 'pt-BR', name: 'Português (Brasil)', file: 'pt.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'es', language: 'es-419', name: 'Español (Latinoamérica)', file: 'es.json' }
    ]
  }
})
