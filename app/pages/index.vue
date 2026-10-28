<template>
	<h1 class="text-4xl font-sencodary">All Recipes</h1>
	<div class="flex flex-wrap gap-4">
		<RecipeCard
			v-for="recipe in store.recipes"
			:key="recipe.id"
			:img-src="recipe.img"
			:title="recipe.name"
			:desc="recipe.desc"
			:id="recipe.id"
		/>
	</div>
</template>

<script setup>
	const store = useRecipeStore();
	await callOnce(() => store.fetchRecipes());

	const recipes = [
		{
			id: 1,
			img: "./image.png",
			title: "Beef stew",
			desc: "1h prep · 3h cook",
		},
		{
			id: 2,
			img: "./image.png",
			title: "Beef stew",
			desc: "1h prep · 3h cook",
		},
		{
			id: 3,
			img: "./image.png",
			title: "Beef stew",
			desc: "1h prep · 3h cook",
		},
		{
			id: 4,
			img: "./image.png",
			title: "Beef stew",
			desc: "1h prep · 3h cook",
		},
	];
</script>
