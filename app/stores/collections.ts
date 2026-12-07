import { useProfileId } from "~/composables/useProfileId";
import type { Database } from "~~/shared/types/database.types";

export const useCollectionStore = defineStore("collections", () => {
	const supabase = useSupabaseClient<Database>();

	const collections = ref<Collection[]>([]);

	async function fetchCollections() {
		const { data, error } = await collectionQuery(supabase, useProfileId());
		if (error) throw error;
		collections.value = data.map(toCollection);
	}

	function getCollectionById(id: number) {
		return collections.value.find((c) => c.id === id);
	}

	async function fetchCollectionById(id: number) {
		const cached = getCollectionById(id);
		if (cached) return cached;

		const { data, error } = await collectionQuery(supabase, useProfileId())
			.eq("id", id)
			.maybeSingle();

		if (error) throw error;
		if (!data) return null;

		const collection = toCollection(data);
		collections.value.push(collection);
		return collection;
	}

	async function deleteCollectionById(collectionId: number) {
		try {
			const profileId = useProfileId();
			const collection = getCollectionById(collectionId);
			if (!collection) throw new Error("Collection not found");

			const { error } = await deleteCollectionQuery(
				supabase,
				collectionId,
				profileId,
			);
			if (error) throw error;
			collections.value = collections.value.filter(
				(c) => c.id !== collectionId,
			);
		} catch (error) {
			console.error("Error deleting collection:", error);
		}
	}

	return {
		collections,
		fetchCollections,
		getCollectionById,
		fetchCollectionById,
		deleteCollectionById,
	};
});
