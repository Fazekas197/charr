<template>
	<NuxtLayout name="add-recipe">
		<template #header>Edit recipe</template>

		<RecipeForm
			:recipe-data="recipe"
			:submitting="submitting"
			@submit="onSubmit"
		/>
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
				recipeIngredientId: ing.id,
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

	function buildUpdatePayload(state: EditFormState): UpdateRecipeInput {
		return {
			title: state.title,
			servings: state.servings ?? 1,
			photo: state.photoFile,
			img_path: state.img_path,
			ingredients: state.ingredients.map((ing) => ({
				id: ing.id > 0 ? ing.id : null,
				name: ing.name,
				qty: ing.qty,
				qty_measurement: ing.qty_measurement,
			})),
			instructions: state.instructions.map((inst, index) => ({
				step_nr: index + 1,
				step_text: inst.text,
			})),
			linkedRecipes: state.linkedRecipes.map((lr) => ({
				recipeIngredientId: lr.recipeIngredientId ?? null,
				id: lr.id,
				name: lr.name,
				qty: lr.qty,
				qty_measurement: lr.qty_measurement,
			})),
			serveWith: state.serveWith.map((sw) => sw.id),
			collections: state.collections,
			tags: state.tags,
			cookTimeInSec: state.cookTimeInSec,
			prepTimeInSec: state.prepTimeInSec,
			source: state.source || "",
		};
	}

	const submitting = ref<boolean>(false);
	async function onSubmit(state: EditFormState) {
		submitting.value = true;

		try {
			const payload = buildUpdatePayload(state);

			await recipeStore.updateRecipe(Number(router.params.id), payload);

			await navigateTo(`/recipe/${Number(router.params.id)}`);
		} finally {
			submitting.value = false;
		}
	}
</script>
