export default defineNuxtRouteMiddleware((to) => {
	const session = useSupabaseSession();
	const isAuthRoute = to.path === "/auth" || to.path.startsWith("/auth/");

	if (!session.value && !isAuthRoute) {
		return navigateTo("/auth/login");
	}

	if (session.value && isAuthRoute) {
		return navigateTo("/");
	}
});
