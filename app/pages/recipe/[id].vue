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
</template>

<script lang="ts" setup>
	definePageMeta({
		layout: "recipe-layout",
	});
</script>
