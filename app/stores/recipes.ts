import { useProfileId } from "~/composables/useProfileId";
import { recipesQuery, addRecipeQuery } from "~/utils/recipeQueries";
import type { Database } from "~~/shared/types/database.types";
import type { CreateRecipeInput } from "#imports";
import { useCollectionStore } from "#imports";
import { useTagStore } from "#imports";

export const useRecipeStore = defineStore("recipes", () => {
	const supabase = useSupabaseClient<Database>();

	const recipes = ref<RecipeDetail[]>([]);

	const collectionStore = useCollectionStore();
	const tagStore = useTagStore();

	async function fetchRecipes() {
		const { data, error } = await recipesQuery(supabase, useProfileId());
		if (error) throw error;
		recipes.value = data.map(toRecipeDetail);
	}

	function getRecipeById(id: number) {
		return recipes.value.find((r) => r.id === id);
	}

	async function fetchRecipeById(id: number) {
		const cached = getRecipeById(id);
		if (cached) return cached;

		const { data, error } = await recipesQuery(supabase, useProfileId())
			.eq("id", id)
			.maybeSingle();

		if (error) throw error;
		if (!data) return null;

		const recipe = toRecipeDetail(data);
		recipes.value.push(recipe);
		return recipe;
	}

	function getRecipesByCollection(collectionId: number) {
		return recipes.value.filter((r) =>
			r.collections.some((c) => c.id === collectionId),
		);
	}

	async function addRecipe(input: CreateRecipeInput) {
		const { data: recipeId, error } = await addRecipeQuery(
			supabase,
			useProfileId(),
			input,
		);
		if (error) throw error;

		await Promise.all([
			fetchRecipes(),
			collectionStore.fetchCollections(),
			tagStore.fetchTags(),
		]);
		return recipeId;
	}

	return {
		recipes,
		fetchRecipes,
		getRecipeById,
		fetchRecipeById,
		getRecipesByCollection,
		addRecipe,
	};
});
