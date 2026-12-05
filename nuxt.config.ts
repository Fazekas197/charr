export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	modules: [
		"@nuxt/ui",
		"@nuxt/image",
		"@pinia/nuxt",
		"@nuxtjs/supabase",
		"@vite-pwa/nuxt",
	],
	css: ["~/assets/css/main.css"],
	supabase: {
		redirect: false,
		types: "~~/shared/types/database.types.ts",
	},
	pwa: {
		registerType: "autoUpdate",
		devOptions: {
			enabled: true,
		},
		maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
		includeAssets: [
			"favicon.ico",
			"apple-touch-icon.png",
			"icons/icon.svg",
		],
		workbox: {
			navigateFallback: null,
		},
		manifest: {
			name: "Charr",
			short_name: "Charr",
			description: "Cooking recipes",
			start_url: "/",
			scope: "/",
			display: "standalone",
			background_color: "#121211",
			theme_color: "#121211",
			icons: [
				{
					src: "/icons/icon-192x192.png",
					sizes: "192x192",
					type: "image/png",
					purpose: "any",
				},
				{
					src: "/icons/icon-512x512.png",
					sizes: "512x512",
					type: "image/png",
					purpose: "any",
				},
				{
					src: "/icons/icon-maskable-192x192.png",
					sizes: "192x192",
					type: "image/png",
					purpose: "maskable",
				},
				{
					src: "/icons/icon-maskable-512x512.png",
					sizes: "512x512",
					type: "image/png",
					purpose: "maskable",
				},
			],
		},
	},
});
