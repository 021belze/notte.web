export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  experimental: { payloadExtraction: false },
  css: ['~/assets/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Notte, merch K-pop custom (konsep demo)',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'description', content: 'Merch K-pop custom tanpa minimum order, dikirim dari Jakarta.' },
      ],
      link: [
        { rel: 'icon', type: 'image/webp', href: '/img/alpaka.webp' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=DM+Serif+Display&family=Lilita+One&family=Nunito:wght@400;600;800&display=swap' },
      ],
    },
  },
})
