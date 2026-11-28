<template>
	<NuxtLayout name="add-recipe">
		<template #header>New recipe</template>

		<UForm id="form" class="space-y-4" @submit="onSubmit">
			<RecipePhotoUploadField v-model="state.photoFile" />

			<UFormField label="Title">
				<UInput
					placeholder="ex: beef stew"
					size="xl"
					v-model="state.title"
				/>
			</UFormField>

			<UFormField label="Ingredients">
				<UTextarea
					:placeholder="`200g flour\n2 tbsp oil`"
					size="xl"
					:rows="4"
					v-model="state.ingredients"
				/>

				<RecipeLinkedRecipesField v-model="state.linkedRecipes" />
			</UFormField>

			<UFormField label="Instructions">
				<UTextarea
					:placeholder="`1. Cut all the vegies`"
					size="xl"
					:rows="4"
					v-model="state.instructions"
				/>
			</UFormField>

			<RecipeServeWithField v-model="state.serveWith" />

			<UFormField label="Servings">
				<UInput
					placeholder="Add the number of servings"
					size="xl"
					v-model.number="state.servings"
					min="1"
				/>
			</UFormField>

			<RecipeDurationField
				label="Prep time"
				v-model="state.prepTimeInSec"
			/>
			<RecipeDurationField
				label="Cook time"
				v-model="state.cookTimeInSec"
			/>

			<RecipeCollectionsField v-model="state.collections" />
			<RecipeTagsField v-model="state.tags" />

			<UFormField label="Source">
				<UInput
					placeholder="Add a source link"
					size="xl"
					v-model="state.source"
				/>
			</UFormField>
			<UButton
				label="Import Recipe"
				type="submit"
				form="form"
				:loading="submitting"
			/>
		</UForm>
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

	const state = ref<FormState>({
		title: "",
		ingredients: "",
		linkedRecipes: [],
		instructions: "",
		serveWith: [],
		servings: 1,
		prepTimeInSec: null,
		cookTimeInSec: null,
		collections: { fromExisting: [], fromAdded: [] },
		tags: { fromExisting: [], fromAdded: [] },
		source: "",
		photoFile: null,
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

	async function onSubmit() {
		if (submitting.value) return;
		submitting.value = true;

		try {
			const hasText =
				state.value.ingredients.trim() ||
				state.value.instructions.trim();

			const parsed = hasText
				? await parseRecipeText(
						supabase,
						state.value.ingredients,
						state.value.instructions,
					)
				: { ingredients: [], steps: [] };

			const finalObject = buildPayload(state.value, parsed);

			const recipeId = await recipeStore.addRecipe(finalObject);
			await navigateTo(`/recipe/${recipeId}`);
		} catch (e) {
			console.error(e);
			toast.add({
				title: "Something went wrong",
				description:
					e instanceof Error ? e.message : "Please try again.",
				color: "error",
			});
		} finally {
			submitting.value = false;
		}
	}
</script>
