# Chris Online

Nederlandse portfolio- en studiosite voor premium, story-driven Shopify-websites. De homepage positioneert het aanbod rond drie doorlopende fases: Design, Develop en Maintain.

## Stack

- Nuxt 4 en Vue 3
- GSAP + ScrollTrigger voor progressieve scroll-storytelling
- Nuxt UI / Tailwind CSS 4
- Lokale Google Font-build via `@nuxtjs/google-fonts`

## Lokaal draaien

```bash
npm install
npm run dev
```

De ontwikkelserver draait standaard op `http://localhost:3000`.

## Productiecheck

```bash
npm run build
```

Motion wordt alleen client-side geactiveerd. Met `prefers-reduced-motion: reduce` worden de drie fases als gewone, statische hoofdstukken getoond en zijn scroll- en entree-animaties uitgeschakeld.
