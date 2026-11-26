<template>
	<UFormField label="Serve with">
		<div class="mt-2 space-y-2">
			<div
				v-for="(item, index) in modelValue"
				:key="item.id"
				class="flex items-center gap-2 justify-between"
			>
				<span class="w-1/3 whitespace-nowrap truncate mr-4 text-base">{{
					item.name
				}}</span>
				<UIcon
					name="material-symbols:delete-outline-rounded"
					@click="modelValue.splice(index, 1)"
					class="size-7 cursor-pointer"
				/>
			</div>
		</div>

		<USelect
			class="mt-2"
			placeholder="Link existing recipe"
			size="xl"
			:items="available"
			:model-value="undefined"
			@update:model-value="onPick"
			value-key="id"
		/>
	</UFormField>
</template>

<script setup lang="ts">
	type ServeWithItem = {
		id: number;
		name: string;
	};

	const modelValue = defineModel<ServeWithItem[]>({ required: true });

	const recipeStore = useRecipeStore();

	const available = computed(() =>
		recipeStore.recipes
			.filter(
				(recipe) =>
					!modelValue.value.some((item) => item.id === recipe.id),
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
		});
	}
</script>
