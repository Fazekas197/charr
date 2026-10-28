import { useProfileId } from "~/composables/useProfileId";
import { recipesQuery } from "~/utils/recipeQueries";
import type { Database } from "~~/shared/types/database.types";

export const useRecipeStore = defineStore("recipes", () => {
	const supabase = useSupabaseClient<Database>();

	const recipes = ref<RecipeDetail[]>([]);

	async function fetchRecipes() {
		const { data, error } = await recipesQuery(supabase, useProfileId());
		if (error) throw error;
		recipes.value = data.map(toRecipeDetail);
	}

	function getRecipeById(id: number) {
		return recipes.value.find((r) => r.id === id);
	}

	return { recipes, fetchRecipes, getRecipeById };
});
