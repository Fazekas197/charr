<template>
	<div class="flex gap-x-3 items-center pb-3 w-full border-b border-white/50">
		<img
			:src="imgSrc"
			alt=""
			class="rounded-2xl aspect-square object-cover h-16"
		/>

		<div>
			<h2 class="font-sencodary text-base">{{ title }}</h2>
			<p class="text-sm text-white/50">
				{{ date }} · {{ changes }} changes
			</p>
		</div>
	</div>
</template>

<script lang="ts" setup>
	const props = defineProps(["imgSrc", "title", "date", "changes"]);
</script>
