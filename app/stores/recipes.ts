import { useProfileId } from "~/composables/useProfileId";
import { recipesQuery, addRecipeQuery } from "~/utils/recipeQueries";
import { deleteRecipePhoto, uploadRecipePhoto } from "~/utils/recipeStorage";
import type { Database } from "~~/shared/types/database.types";
import type { CreateRecipeInput } from "#imports";
import { useCollectionStore, useTagStore } from "#imports";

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
		const profileId = useProfileId();
		const imgPath = input.photo
			? await uploadRecipePhoto(supabase, profileId, input.photo)
			: undefined;

		let recipeId: number;
		try {
			const { data, error } = await addRecipeQuery(
				supabase,
				profileId,
				input,
				imgPath,
			);
			if (error) throw error;
			recipeId = data;
		} catch (err) {
			if (imgPath) {
				await deleteRecipePhoto(supabase, imgPath).catch(console.error);
			}
			throw err;
		}

		await Promise.all([
			fetchRecipes(),
			collectionStore.fetchCollections(),
			tagStore.fetchTags(),
		]);
		return recipeId;
	}

	async function updateRecipe(recipeId: number, input: UpdateRecipeInput) {
		const profileId = useProfileId();
		const newImgPath = input.photo
			? await uploadRecipePhoto(supabase, profileId, input.photo)
			: null;

		const imgPath = newImgPath ?? input.img_path;

		try {
			const { error } = await updateRecipeQuery(
				supabase,
				profileId,
				recipeId,
				input,
				imgPath,
			);
			if (error) throw error;
		} catch (err) {
			if (newImgPath) {
				await deleteRecipePhoto(supabase, newImgPath).catch(
					console.error,
				);
			}
			throw err;
		}

		if (newImgPath && input.img_path && input.img_path !== newImgPath) {
			await deleteRecipePhoto(supabase, input.img_path).catch(
				console.error,
			);
		}

		await Promise.all([
			fetchRecipes(),
			collectionStore.fetchCollections(),
			tagStore.fetchTags(),
		]);
	}

	async function deleteRecipe(recipeId: number) {
		try {
			const profileId = useProfileId();
			const recipe = getRecipeById(recipeId);
			if (!recipe) throw new Error("Recipe not found");

			await deleteRecipeQuery(supabase, recipeId, profileId);
			recipes.value = recipes.value.filter((r) => r.id !== recipeId);
		} catch (error) {
			console.error("Error deleting recipe:", error);
		}
	}

	return {
		recipes,
		fetchRecipes,
		getRecipeById,
		fetchRecipeById,
		getRecipesByCollection,
		addRecipe,
		updateRecipe,
		deleteRecipe,
	};
});
