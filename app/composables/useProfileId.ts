export function useProfileId(): string {
	const user = useSupabaseUser();

	return user.value?.sub ?? "";
}
