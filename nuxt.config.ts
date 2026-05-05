// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: ["@nuxt/fonts", "@nuxt/ui","@pinia/nuxt","@nuxtjs/supabase"],
  css: ["@/assets/css/main.css"],
  devtools: { enabled: true },
  ui: {
    colorMode: false
  },
  supabase: {
    redirect:false,
  }
});
