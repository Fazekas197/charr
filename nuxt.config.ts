// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	modules: ["@nuxt/ui", "@nuxt/image", "@pinia/nuxt", "@nuxtjs/supabase"],
	css: ["~/assets/css/main.css"],
	supabase: {
		redirect: false,
	},
});
