<template>
	<NuxtLayout name="add-recipe">
		<template #header>New recipe</template>

		<RecipeForm />
	</NuxtLayout>
</template>

<script setup lang="ts">
	import { parseRecipeText } from "~/utils/recipeParser";

	definePageMeta({ layout: false });

	const recipeStore = useRecipeStore();
	const supabase = useSupabaseClient();
	const collectionStore = useCollectionStore();
	const tagsStore = useTagStore();

	await callOnce(async () => {
		await Promise.all([
			recipeStore.fetchRecipes(),
			collectionStore.fetchCollections(),
			tagsStore.fetchTags(),
		]);
	});

	const submitting = ref(false);
	const toast = useToast();

	function buildPayload(
		s: FormState,
		parsed: {
			ingredients: CreateRecipeInput["ingredients"];
			steps: CreateRecipeInput["instructions"];
		},
	): CreateRecipeInput {
		const linkedRecipes = s.linkedRecipes.map((r) => ({
			...r,
			qty: r.qty || null,
			qty_measurement: r.qty_measurement?.trim() || undefined,
		}));

		return {
			title: s.title,
			servings: s.servings || 1,
			prepTimeInSec: s.prepTimeInSec || null,
			cookTimeInSec: s.cookTimeInSec || null,
			source: s.source,
			photo: s.photoFile,
			ingredients: parsed.ingredients,
			instructions: parsed.steps,
			linkedRecipes,
			serveWith: s.serveWith.map((sw) => sw.id),
			collections: s.collections,
			tags: s.tags,
		};
	}

	// async function onSubmit() {
	// 	if (submitting.value) return;
	// 	submitting.value = true;

	// 	try {
	// 		const hasText =
	// 			state.value.ingredients.trim() ||
	// 			state.value.instructions.trim();

	// 		const parsed = hasText
	// 			? await parseRecipeText(
	// 					supabase,
	// 					state.value.ingredients,
	// 					state.value.instructions,
	// 				)
	// 			: { ingredients: [], steps: [] };

	// 		const finalObject = buildPayload(state.value, parsed);

	// 		const recipeId = await recipeStore.addRecipe(finalObject);
	// 		await navigateTo(`/recipe/${recipeId}`);
	// 	} catch (e) {
	// 		console.error(e);
	// 		toast.add({
	// 			title: "Something went wrong",
	// 			description:
	// 				e instanceof Error ? e.message : "Please try again.",
	// 			color: "error",
	// 		});
	// 	} finally {
	// 		submitting.value = false;
	// 	}
	// }
</script>
