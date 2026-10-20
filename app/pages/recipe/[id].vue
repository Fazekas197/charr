<template>
	<div class="relative h-[40vh]">
		<img
			src="/image.png"
			alt=""
			class="rounded-b-4xl w-full h-full object-cover"
		/>

		<!-- dark gradient at the top -->
		<div
			class="absolute inset-0 rounded-b-4xl bg-linear-to-b from-black/60 to-transparent"
		/>

		<!-- icon bar -->
		<div
			class="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4"
		>
			<UIcon
				name="material-symbols:arrow-circle-left-outline-rounded"
				class="size-8"
			/>
			<div class="flex items-center gap-3">
				<UIcon name="material-symbols:history-rounded" class="size-8" />
				<UIcon name="i-heroicons-ellipsis-vertical" class="size-8" />
			</div>
		</div>
	</div>

	<div class="space-y-6 px-6 py-6 pb-20">
		<!-- Title and Tags -->
		<div class="space-y-3">
			<h1 class="font-sencodary text-4xl">{{ recipe.title }}</h1>
			<div class="flex gap-x-2 overflow-x-auto flex-nowrap">
				<Label
					:text="`${formatTime(recipe.prepTime)} prep`"
					icon="solar:clock-circle-outline"
				/>
				<Label
					:text="`${formatTime(recipe.cookTime)} cook`"
					icon="solar:clock-circle-outline"
				/>
				<Label v-for="tag in recipe.tags" :text="tag" />
			</div>
		</div>
		<!-- Servings -->
		<div class="flex justify-between">
			<p class="text-lg">Servings</p>
			<div class="flex gap-x-4">
				<UIcon
					name="majesticons:minus-circle-line"
					class="size-5"
					@click="servings > 1 ? servings-- : servings"
				/>
				<p>{{ servings }}</p>
				<UIcon
					name="akar-icons:circle-plus"
					class="size-5"
					@click="servings++"
				/>
			</div>
		</div>
		<!-- Ingredients -->
		<div class="space-y-3">
			<h3 class="text-lg text-white/50">Instructions</h3>
			<div
				v-for="ingredient in recipe.ingredients"
				class="flex justify-between ml-6 border-b-2 border-white/50 space-y-2"
			>
				<p>{{ ingredient.name }}</p>
				<div class="flex items-center gap-x-2">
					<p>{{ ingredient.qty }}{{ ingredient.qty_measure }}</p>
					<UIcon
						v-if="ingredient.recipe_id"
						name="charm:link-external"
						class="size-4"
					/>
				</div>
			</div>
		</div>
		<!-- Instructions -->
		<div class="space-y-3">
			<h3 class="text-lg text-white/50">Instructions</h3>
			<div
				v-for="instruction in recipe.instructions"
				class="flex justify-between border-b-2 border-white/50 space-y-2 gap-x-3 pb-1"
			>
				<p class="font-sencodary text-xl text-primary">
					{{ instruction.order_nr }}
				</p>
				<p>{{ instruction.text }}</p>
			</div>
		</div>
		<!-- Serve with -->
		<div class="space-y-3" v-if="recipe.serve_with?.length">
			<h3 class="text-lg text-white/50">Serve with</h3>
			<div>
				<Label
					v-for="serve in recipe.serve_with"
					:text="serve.name"
					:link="`/recipe/${serve.id}`"
				/>
			</div>
		</div>

		<NuxtLink class="fixed bottom-5 left-4 right-4">
			<UButton
				label="Start Cooking"
				class="rounded-full w-full justify-center text-lg font-sencodary"
			/>
		</NuxtLink>
	</div>
</template>

<script lang="ts" setup>
	definePageMeta({
		layout: "recipe-layout",
	});

	const recipe = {
		title: "Irish stew",
		prepTime: 1800,
		cookTime: 9000,
		tags: ["Vita", "Batch", "Slow Cook", "Dutch Oven"],
		servings: 4,
		ingredients: [
			{ name: "rasol de vita", qty: 200, qty_measure: "g" },
			{ name: "rasol de vita", qty: 200, qty_measure: "g" },
			{
				name: "rasol de vita",
				qty: 200,
				qty_measure: "g",
				recipe_id: "1",
			},
		],
		instructions: [
			{
				order_nr: 1,
				text: "Preincalzeste dutch oven-ul si adauga 2 linguri de ulie",
			},
			{
				order_nr: 2,
				text: "Preincalzeste dutch oven-ul si adauga 2 linguri de ulie",
			},
			{
				order_nr: 3,
				text: "Preincalzeste dutch oven-ul si adauga 2 linguri de ulie",
			},
		],
		serve_with: [
			{
				id: 10,
				name: "Rice",
			},
		],
	};

	const servings = ref(recipe.servings);

	function formatTime(seconds: number): string {
		const h = Math.floor(seconds / 3600);
		const m = Math.floor((seconds % 3600) / 60);
		if (h && m) return `${h}h ${m}m`;
		if (h) return `${h}h`;
		return `${m}m`;
	}
</script>
