import { useProfileId } from "~/composables/useProfileId";
import { tagQuery, toTag } from "~/utils/tagQueries";
import type { Database } from "~~/shared/types/database.types";

export const useTagStore = defineStore("tags", () => {
	const supabase = useSupabaseClient<Database>();

	const tags = ref<Tag[]>([]);

	async function fetchTags() {
		const { data, error } = await tagQuery(supabase, useProfileId());
		if (error) throw error;
		tags.value = data.map(toTag);
	}

	return { tags, fetchTags };
});
