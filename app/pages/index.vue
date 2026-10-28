<template>
	<h1 class="text-4xl font-sencodary">All Recipes</h1>
	<div class="flex flex-wrap gap-4">
		<RecipeCard
			v-for="recipe in store.recipes"
			:key="recipe.id"
			:img-src="useRecipeImage(recipe.img_path)"
			:title="recipe.name"
			:desc="`${useFormatTime(recipe.prepTimeInSec)} prep · ${useFormatTime(recipe.cookTimeInSec)} cook`"
			:id="recipe.id"
		/>
	</div>
</template>

<script setup>
	const store = useRecipeStore();
	await callOnce(() => store.fetchRecipes());
</script>
