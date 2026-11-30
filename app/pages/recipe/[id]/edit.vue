<template>
	<NuxtLayout name="add-recipe">
		<template #header>Edit recipe</template>

		<RecipeForm :recipe-data="recipe" />
	</NuxtLayout>
</template>

<script lang="ts" setup>
	definePageMeta({ layout: false });

	const recipe: EditFormState = {
		title: "Classic Lasagna Bolognese",
		ingredients: [
			{
				id: 1,
				name: "Lasagna noodles",
				qty: 12,
				qty_measurement: "sheets",
			},
			{
				id: 2,
				name: "Ricotta cheese",
				qty: 450,
				qty_measurement: "g",
			},
			{
				id: 3,
				name: "Mozzarella cheese, shredded",
				qty: 300,
				qty_measurement: "g",
			},
			{
				id: 4,
				name: "Parmesan cheese, grated",
				qty: 100,
				qty_measurement: "g",
			},
			{
				id: 5,
				name: "Fresh basil leaves",
				qty: null,
				qty_measurement: null,
			},
			{
				id: 6,
				name: "Slow-Simmered Ragu",
				qty: 750,
				qty_measurement: "ml",
				recipe_id: 42,
			},
		],
		linkedRecipes: [
			{
				id: 42,
				name: "Slow-Simmered Ragu",
				qty: 750,
				qty_measurement: "ml",
			},
			{
				id: 18,
				name: "Béchamel Sauce",
				qty: null,
				qty_measurement: undefined,
			},
		],
		instructions: [
			{
				step_nr: 1,
				text: "Preheat the oven to 190°C (375°F) and lightly grease a 9x13-inch baking dish.",
			},
			{
				step_nr: 2,
				text: "Spread a thin layer of ragu on the bottom of the dish, then layer noodles, ricotta, béchamel, ragu, and mozzarella.",
			},
			{
				step_nr: 3,
				text: "Repeat the layers three times, finishing with a generous topping of mozzarella and grated Parmesan.",
			},
			{
				step_nr: 4,
				text: "Cover tightly with foil and bake for 25 minutes. Uncover and bake for another 20 minutes until bubbling and golden.",
			},
			{
				step_nr: 5,
				text: "Let rest for 15 minutes before slicing and garnishing with fresh basil leaves.",
			},
		],
		serveWith: [
			{
				id: 101,
				name: "Roasted Garlic Bread",
			},
			{
				id: 104,
				name: "Arugula Parmesan Salad",
			},
		],
		servings: 8,
		prepTimeInSec: 1800,
		cookTimeInSec: 2700,
		collections: {
			fromExisting: [1, 4],
			fromAdded: ["Sunday Family Dinners"],
		},
		tags: {
			fromExisting: [12, 19, 25],
			fromAdded: ["comfort-food", "make-ahead"],
		},
		source: "https://example.com/recipes/classic-lasagna-bolognese",
		photoFile: null,
	};
</script>
