<template>
	<h1 class="text-4xl font-sencodary">Library</h1>
	<div class="flex flex-wrap gap-4">
		<RecipeCard
			v-for="collection in collectionStore.collections"
			:key="collection.id"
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
