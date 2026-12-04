<template>
	<h1 class="text-4xl font-sencodary">Journal</h1>

	<div
		v-for="(entries, month) in groupedByMonth"
		:key="month"
		class="space-y-2"
	>
		<h2 class="text-base text-white/50">{{ month }}</h2>

		<NuxtLink
			v-for="recipe in entries"
			:key="recipe.id"
			:to="`/journal/${recipe.id}`"
		>
			<VertRecipeCard
				:img-src="recipe.img"
				:title="recipe.title"
				:date="recipe.date"
				:changes="recipe.changes"
			/>
		</NuxtLink>
	</div>
</template>

<script lang="ts" setup>
	const recipes = [
		{
			id: 1,
			img: "./default.jpg",
			title: "Beef stew",
			date: "12.10.2026",
			changes: 4,
		},
		{
			id: 2,
			img: "./default.jpg",
			title: "Bechamel",
			date: "12.10.2026",
			changes: 0,
		},
		{
			id: 3,
			img: "./default.jpg",
			title: "Pasta Alfredo",
			date: "12.10.2026",
			changes: 1,
		},
		{
			id: 4,
			img: "./default.jpg",
			title: "Beef Burger",
			date: "12.09.2026",
			changes: 2,
		},
		{
			id: 5,
			img: "./default.jpg",
			title: "Caesar Salad",
			date: "12.09.2026",
			changes: 0,
		},
	];

	/** Converts "dd.mm.yyyy" → full month name, e.g. "October" */
	function getMonthName(date: string): string {
		const [day, month, year] = date.split(".");
		return new Date(`${year}-${month}-${day}`).toLocaleString("en-US", {
			month: "long",
		});
	}

	/** Groups recipes by month name, preserving insertion order */
	const groupedByMonth = computed(() => {
		return recipes.reduce(
			(acc, recipe) => {
				const month = getMonthName(recipe.date);
				if (!acc[month]) acc[month] = [];
				acc[month].push(recipe);
				return acc;
			},
			{} as Record<string, typeof recipes>,
		);
	});
</script>
