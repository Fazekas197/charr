<template>
	<h1 class="text-4xl font-sencodary">Journal</h1>
	<div class="flex flex-wrap gap-4">
		<VertRecipeCard
			v-for="recipe in recipes"
			:img-src="recipe.img"
			:title="recipe.title"
			:date="recipe.date"
			:changes="recipe.changes"
		/>
	</div>
</template>

<script lang="ts" setup>
	const recipes = [
		{
			id: 1,
			img: "./image.png",
			title: "Stews",
			date: "12.10.2026",
			changes: 4,
		},
	];
</script>
