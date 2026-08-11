// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: false },
	css: ["~/assets/css/main.css"],
	modules: [
		"@nuxt/ui",
		[
			"@nuxtjs/google-fonts",
			{
				display: "swap",
				preload: true,
				families: {
					Anybody: {
						wght: [400, 500, 600, 700, 800],
					},
					"IBM Plex Sans": {
						wght: [400, 500, 600],
						ital: [400],
					},
				},
			},
		],
	],
	app: {
		head: {
			htmlAttrs: { lang: "nl" },
			link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
			meta: [
				{ name: "theme-color", content: "#f7f7f2" },
				{ name: "color-scheme", content: "light" },
			],
		},
	},
});
