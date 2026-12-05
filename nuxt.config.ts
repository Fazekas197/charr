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
});
