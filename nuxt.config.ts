// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devServer: {
    port: 3000,
    host: "0.0.0.0", // Use '0.0.0.0' to make it accessible from other devices on your local network
  },
  devtools: { enabled: true },

  modules: ["@nuxt/ui", "@nuxt/eslint", "nuxt-lottie"],

  css: ["~/assets/css/main.css"],

  compatibilityDate: "2025-07-16",
});
