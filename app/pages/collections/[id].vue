<template>
	<div class="flex items-baseline gap-x-2">
		<NuxtLink to="/collections">
			<UIcon
				name="material-symbols:arrow-circle-left-outline-rounded"
				class="size-7"
		/></NuxtLink>
		<h1 class="text-4xl font-sencodary">{{ collection }}</h1>
	</div>
	<div class="flex flex-wrap gap-4">
		<RecipeCard
			v-for="recipe in recipes"
			:key="recipe.id"
			:img-src="recipe.img"
			:title="recipe.title"
			:desc="recipe.desc"
			:id="recipe.id"
		/>
	</div>
</template>

<script setup>
	const collection = "Stews";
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
