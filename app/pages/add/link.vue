<template>
	<NuxtLayout name="add-recipe">
		<template #header>From a link </template>

		<UFormField label="Youtube, tik tok, reels or website link">
			<UInput placeholder="Paste a link" size="xl" />
		</UFormField>
	</NuxtLayout>
</template>

<script setup>
	definePageMeta({ layout: false });
</script>
