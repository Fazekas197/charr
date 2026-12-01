<template>
	<NuxtLayout name="add-recipe">
		<template #header>Edit recipe</template>

		<RecipeForm :recipe-data="recipe" />
	</NuxtLayout>
</template>

<script lang="ts" setup>
	definePageMeta({ layout: false });
	const recipeStore = useRecipeStore();
	const router = useRoute();

	const currentRecipe = await recipeStore.fetchRecipeById(
		Number(router.params.id),
	);

	if (!currentRecipe)
		throw createError({
			statusCode: 404,
			statusMessage: "Recipe not found",
		});

	const recipe: EditFormState = {
		title: currentRecipe.name,
		ingredients: currentRecipe.ingredients.filter(
			(ing) => ing.recipe_id === undefined,
		),
		linkedRecipes: currentRecipe.ingredients
			.filter((ing) => ing.recipe_id !== undefined)
			.map((ing) => ({
				id: ing.recipe_id as number,
				name: ing.name,
				qty: ing.qty,
				qty_measurement: ing.qty_measurement ?? "",
			})),
		instructions: currentRecipe.steps,
		serveWith: currentRecipe.serve_with,
		servings: currentRecipe.initialServings,
		prepTimeInSec: currentRecipe.prepTimeInSec,
		cookTimeInSec: currentRecipe.cookTimeInSec,
		collections: {
			fromExisting: currentRecipe.collections.map((coll) => coll.id),
			fromAdded: [],
		},
		tags: {
			fromExisting: currentRecipe.tags.map((tag) => tag.id),
			fromAdded: [],
		},
		source: currentRecipe.source ?? "",
		img_path: currentRecipe.img_path,
		photoFile: null,
	};
</script>
