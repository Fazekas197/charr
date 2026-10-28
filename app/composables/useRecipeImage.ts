export function useRecipeImage(
	imgPath: string | null | undefined,
): string | null {
	if (!imgPath) return null;

	const config = useRuntimeConfig();
	return `${config.public.supabase.url}/storage/v1/object/public/${imgPath}`;
}
