<template>
	<NuxtLayout name="add-recipe">
		<template #header>From text</template>

		<UFormField
			class="text-white/50"
			label="A caption, blog or any form of text"
		>
			<UTextarea placeholder="Paste a link" size="xl" :rows="7" />
		</UFormField>

		<UFormField class="text-white/50" label="Source link (optional)">
			<UInput placeholder="Paste a link" size="xl" />
		</UFormField>
	</NuxtLayout>
</template>

<script setup>
	definePageMeta({ layout: false });
</script>
