<template>
	<div>
		<div
			v-for="(value, index) in modelValue"
			:key="value.id"
			class="flex items-center gap-2"
		>
			<UInput
				class="w-1/3 whitespace-nowrap truncate mr-4"
				v-model="value.name"
				placeholder="Ingredient"
			/>
			<UInput
				class="flex-1"
				placeholder="qty"
				v-model.number="value.qty"
			/>
			<UInput
				class="flex-1"
				placeholder="g"
				v-model.nullable="value.qty_measurement"
			/>
			<UIcon
				name="material-symbols:delete-outline-rounded"
				@click="modelValue.splice(index, 1)"
				class="size-7 cursor-pointer"
			/>
		</div>
	</div>
</template>

<script lang="ts" setup>
	const modelValue = defineModel<RecipeDetail["ingredients"]>({
		required: true,
	});
</script>
