<template>
	<div>
		<label
			for="photo-upload"
			class="flex flex-col items-center justify-center w-full h-40 rounded-xl border-2 border-dashed border-white cursor-pointer"
		>
			<span class="text-white text-base">{{
				modelValue ? modelValue.name : "add a photo"
			}}</span>
		</label>
		<input
			id="photo-upload"
			type="file"
			accept="image/*"
			class="sr-only"
			@change="onPhotoChange"
		/>
	</div>
</template>

<script setup lang="ts">
	const modelValue = defineModel<File | null>({ default: null });

	function onPhotoChange(event: Event) {
		const input = event.target as HTMLInputElement;
		modelValue.value = input.files?.[0] ?? null;
	}
</script>
