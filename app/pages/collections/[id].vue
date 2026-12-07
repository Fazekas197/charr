<template>
	<div class="flex justify-between">
		<div class="flex items-baseline-last gap-x-2">
			<NuxtLink to="/collections">
				<UIcon
					name="material-symbols:arrow-circle-left-outline-rounded"
					class="size-7"
			/></NuxtLink>
			<h1 class="text-4xl font-sencodary">{{ collection.name }}</h1>
		</div>
		<UPopover>
			<UIcon name="i-heroicons-ellipsis-vertical" class="size-8" />

			<template #content>
				<UButton
					label="Delete"
					variant="link"
					class="rounded-none bg-transparent text-red-500"
					@click="
						collectionStore.deleteCollectionById(id);
						navigateTo('/collections');
					"
				/>
			</template>
		</UPopover>
	</div>
	<div class="grid grid-cols-2 gap-4">
		<RecipeCard
			v-for="recipe in recipes"
			:key="recipe.id"
			class="w-full max-w-full!"
			:img-src="useRecipeImage(recipe.img_path)"
			:title="recipe.name"
			:desc="`${useFormatTime(recipe.prepTimeInSec)} prep · ${useFormatTime(recipe.cookTimeInSec)} cook`"
			:id="recipe.id"
		/>
	</div>
</template>

<script setup>
	const id = Number(useRoute().params.id);
	const collectionStore = useCollectionStore();
	const recipeStore = useRecipeStore();

	await callOnce(`collection-${id}`, async () => {
		await Promise.all([
			collectionStore.fetchCollectionById(id),
			recipeStore.fetchRecipes(),
		]);
	});

	const collection = computed(() => collectionStore.getCollectionById(id));
	const recipes = computed(() => recipeStore.getRecipesByCollection(id));
</script>
