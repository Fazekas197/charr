<template>
	<NuxtLink
		class="flex-1 min-w-36 max-w-1/2"
		:to="isCollection ? `/collections/${id}` : `/recipe/${id}`"
	>
		<NuxtImg
			:src="imgSrc"
			:alt="imgAlt"
			class="rounded-4xl aspect-square w-full object-cover"
		/>
		<div class="px-3 py-1">
			<p class="font-sencodary">{{ title }}</p>
			<p class="text-xs text-white/75">{{ desc }}</p>
		</div>
	</NuxtLink>
</template>

<script setup>
	const props = defineProps([
		"imgSrc",
		"imgAlt",
		"title",
		"desc",
		"id",
		"isCollection",
	]);
</script>
