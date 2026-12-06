<template>
	<NuxtLayout name="add-recipe">
		<template #header>From text</template>

		<UFormField
			class="text-white/50"
			label="A caption, blog or any form of text"
		>
			<UTextarea
				placeholder="Paste a link"
				size="xl"
				:rows="7"
				v-model="form.recipeText"
			/>
		</UFormField>

		<UFormField class="text-white/50" label="Source link (optional)">
			<UInput
				placeholder="Paste a link"
				size="xl"
				v-model="form.source"
			/>
		</UFormField>
	</NuxtLayout>
</template>

<script setup lang="ts">
	definePageMeta({ layout: false });

	interface Form {
		recipeText: string;
		source: string;
	}

	const form = ref<Form>({
		recipeText: "",
		source: "",
	});

	function submit() {}
</script>
