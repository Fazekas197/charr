<template>
	<NuxtLayout name="add-recipe">
		<template #header>From text</template>

		<UForm @submit="onSubmit" class="space-y-4">
			<UFormField
				class="text-white/50"
				label="A caption, blog or any form of text"
			>
				<UTextarea
					placeholder="Paste a link"
					size="xl"
					:rows="7"
					v-model="form.recipeText"
				/>
			</UFormField>

			<UFormField class="text-white/50" label="Source link (optional)">
				<UInput
					placeholder="Paste a link"
					size="xl"
					v-model="form.source"
				/>
			</UFormField>

			<UButton
				label="Import Recipe"
				:loading="submitting"
				type="submit"
			/>
		</UForm>
	</NuxtLayout>
</template>

<script setup lang="ts">
	import { generateRecipe } from "~/utils/recipeParser";
	const supabase = useSupabaseClient<Database>();
	const recipeStore = useRecipeStore();
	definePageMeta({ layout: false });

	interface Form {
		recipeText: string;
		source: string;
	}

	const form = ref<Form>({
		recipeText: "",
		source: "",
	});

	const submitting = ref(false);
	const toast = useToast();

	async function onSubmit() {
		if (submitting.value) return;
		submitting.value = true;

		try {
			const recipeText = form.value.recipeText.trim();

			if (!recipeText) return;

			const parsed = await generateRecipe(supabase, recipeText);

			const finalObject: CreateRecipeInput = {
				...parsed,
				source: form.value.source,
				photo: null,
				collections: {
					fromExisting: [],
					fromAdded: [],
				},
				tags: {
					fromExisting: [],
					fromAdded: [],
				},
				linkedRecipes: [],
				serveWith: [],
			};

			const recipeId = await recipeStore.addRecipe(finalObject);
			await navigateTo(`/recipe/${recipeId}`);
		} catch (error) {
			toast.add({
				title: "An error has occurred",
				description: `There has been an error importing the recipe`,
				color: "error",
			});
			console.error(error);
		} finally {
			submitting.value = false;
		}
	}
</script>
