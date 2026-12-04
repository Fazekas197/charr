<template>
	<div class="flex justify-between">
		<h1 class="text-4xl font-sencodary">All Recipes</h1>
		<UPopover>
			<UButton
				icon="material-symbols:person-rounded"
				color="neutral"
				variant="ghost"
				class="w-fit bg-transparent"
			/>

			<template #content>
				<UButton
					label="Log Out"
					variant="ghost"
					class="rounded-none text-white"
					@click="signOut"
				/>
			</template>
		</UPopover>
	</div>
	<div class="flex gap-x-2 overflow-x-auto flex-nowrap">
		<Label
			v-for="tag in tagStore.tags"
			:key="tag.id"
			:text="tag.name"
			:is-active="selectedTagIds.includes(tag.id)"
			@click="toggleTag(tag.id)"
		/>
	</div>
	<div class="grid grid-cols-2 gap-4">
		<RecipeCard
			v-for="recipe in filteredRecipes"
			:key="recipe.id"
			class="w-full max-w-full!"
			:img-src="useRecipeImage(recipe.img_path)"
			:title="recipe.name"
			:desc="`${useFormatTime(recipe.prepTimeInSec)} prep · ${useFormatTime(recipe.cookTimeInSec)} cook`"
			:id="recipe.id"
		/>
	</div>
</template>

<script setup lang="ts">
	const recipeStore = useRecipeStore();
	const tagStore = useTagStore();
	const supabase = useSupabaseClient();

	await callOnce(async () => {
		await Promise.all([recipeStore.fetchRecipes(), tagStore.fetchTags()]);
	});

	const selectedTagIds = ref<number[]>([]);

	function toggleTag(id: number) {
		selectedTagIds.value = selectedTagIds.value.includes(id)
			? selectedTagIds.value.filter((t) => t !== id)
			: [...selectedTagIds.value, id];
	}

	const filteredRecipes = computed(() =>
		recipeStore.recipes.filter((r) =>
			selectedTagIds.value.every((id) => r.tags.some((t) => t.id === id)),
		),
	);

	async function signOut() {
		try {
			const { error } = await supabase.auth.signOut();
			if (error) throw error;
			await navigateTo("/auth/login");
		} catch (error) {}
	}
</script>
