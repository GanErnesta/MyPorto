// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],

  modules: ['@nuxtjs/google-fonts'],
  googleFonts: {
    families: {
      "Pixelify Sans": [400, 500, 600, 700],
      "Pixelify Serif": [400, 500, 600, 700],
      "Pixelify Mono": [400, 500, 600, 700],
      "Pixelify Display": [400, 500, 600, 700],
      "Pixelify Hand": [400, 500, 600, 700],
      "Pixelify Script": [400, 500, 600, 700],
      "Pixelify Rounded": [400, 500, 600, 700],
  }
  },


})
