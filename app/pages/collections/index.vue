<template>
	<h1 class="text-4xl font-sencodary">Library</h1>
	<div class="flex flex-wrap gap-4">
		<RecipeCard
			v-for="recipe in recipes"
			:key="recipe.id"
			:img-src="recipe.img"
			:title="recipe.title"
			:desc="recipe.desc"
			:id="recipe.id"
			:is-collection="true"
		/>
	</div>
</template>

<script setup>
	const recipes = [
		{
			id: 1,
			img: "./image.png",
			title: "Stews",
			desc: "2 recipes",
		},
		{
			id: 2,
			img: "./image.png",
			title: "Sauces",
			desc: "2 recipes",
		},
		{
			id: 3,
			img: "./image.png",
			title: "Burgers",
			desc: "4 recipes",
		},
		{
			id: 4,
			img: "./image.png",
			title: "Pasta",
			desc: "10 recipes",
		},
	];
</script>
