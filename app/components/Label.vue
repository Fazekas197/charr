<template>
	<div
		class="px-2 py-1 rounded-full border-2 border-white w-fit"
		:class="isActive ? 'border-primary! bg-primary text-bg' : ''"
	>
		<NuxtLink :to="link" class="flex gap-x-1 items-center">
			<UIcon v-if="icon" :name="icon" class="size-3.5 text-center" />
			<p class="text-sm whitespace-nowrap">{{ text }}</p>
			<UIcon
				v-if="link"
				name="charm:link-external"
				class="size-3.5 text-center"
			/>
		</NuxtLink>
	</div>
</template>

<script lang="ts" setup>
	const props = defineProps(["text", "icon", "link", "isActive"]);
</script>
