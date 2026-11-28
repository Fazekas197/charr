<template>
	<div class="mt-2 space-y-2">
		<div
			v-for="(linkedRecipe, index) in modelValue"
			:key="linkedRecipe.id"
			class="flex items-center gap-2"
		>
			<span class="w-1/3 whitespace-nowrap truncate mr-4">{{
				linkedRecipe.name
			}}</span>
			<UInput
				class="flex-1"
				placeholder="qty"
				v-model.number="linkedRecipe.qty"
			/>
			<UInput
				class="flex-1"
				placeholder="g"
				v-model="linkedRecipe.qty_measurement"
			/>
			<UIcon
				name="material-symbols:delete-outline-rounded"
				@click="modelValue.splice(index, 1)"
				class="size-7 cursor-pointer"
			/>
		</div>
	</div>

	<USelect
		placeholder="Link existing recipe"
		class="mt-2"
		size="xl"
		:items="available"
		:model-value="undefined"
		@update:model-value="onPick"
		value-key="id"
	/>
</template>

<script setup lang="ts">
	type LinkedRecipe = {
		id: number;
		name: string;
		qty: number | null;
		qty_measurement: string | undefined;
	};

	const modelValue = defineModel<LinkedRecipe[]>({ required: true });

	const recipeStore = useRecipeStore();

	await recipeStore.fetchRecipes();

	const available = computed(() =>
		recipeStore.recipes
			.filter(
				(recipe) =>
					!modelValue.value.some((linked) => linked.id === recipe.id),
			)
			.map((recipe) => ({ id: recipe.id, label: recipe.name })),
	);

	function onPick(id: number | null) {
		if (!id) return;
		const recipe = recipeStore.getRecipeById(id);
		if (!recipe) return;

		modelValue.value.push({
			id: recipe.id,
			name: recipe.name,
			qty: null,
			qty_measurement: undefined,
		});
	}
</script>
