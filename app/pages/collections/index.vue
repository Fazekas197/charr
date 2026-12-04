<template>
	<h1 class="text-4xl font-sencodary">Library</h1>
	<div class="grid grid-cols-2 gap-4">
		<RecipeCard
			v-for="collection in collectionStore.collections"
			:key="collection.id"
			class="w-full max-w-full!"
			:img-src="useRecipeImage(collection.imgPath)"
			:title="collection.name"
			:desc="`${collection.recipeCount} recipes`"
			:id="collection.id"
			:is-collection="true"
		/>
	</div>
</template>

<script setup>
	const collectionStore = useCollectionStore();
	await callOnce(() => collectionStore.fetchCollections());
</script>
