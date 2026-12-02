<template>
	<div>
		<label
			for="photo-upload"
			class="relative flex flex-col items-center justify-center w-full h-40 rounded-xl border-2 border-dashed border-white cursor-pointer overflow-hidden"
		>
			<img
				v-if="previewUrl"
				:src="previewUrl"
				alt="Recipe photo"
				class="absolute inset-0 w-full h-full object-cover pointer-events-none"
			/>

			<span v-else class="text-white text-base"> add a photo </span>
		</label>

		<input
			id="photo-upload"
			type="file"
			accept="image/*, .heic, .heif"
			class="sr-only"
			@change="onPhotoChange"
		/>
	</div>
</template>

<script setup lang="ts">
	import { heicTo, isHeic } from "heic-to";

	const modelValue = defineModel<File | null>({ default: null });

	const props = defineProps<{
		imgPath?: string | null;
	}>();

	async function onPhotoChange(event: Event) {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];

		if (!file) return;

		try {
			if (await isHeic(file)) {
				const jpegBlob = await heicTo({
					blob: file,
					type: "image/jpeg",
					quality: 0.85,
				});

				modelValue.value = new File(
					[jpegBlob],
					file.name.replace(/\.(heic|heif)$/i, "") + ".jpg",
					{
						type: "image/jpeg",
						lastModified: file.lastModified,
					},
				);
			} else {
				modelValue.value = file;
			}
		} catch (error) {
			console.error("Error processing image:", error);
			input.value = "";
		}
	}

	const filePreviewUrl = ref<string | null>(null);

	watch(
		modelValue,
		(file) => {
			if (filePreviewUrl.value) {
				URL.revokeObjectURL(filePreviewUrl.value);
			}

			filePreviewUrl.value = file ? URL.createObjectURL(file) : null;
		},
		{ immediate: true },
	);

	const previewUrl = computed(
		() => filePreviewUrl.value ?? useRecipeImage(props.imgPath),
	);

	onBeforeUnmount(() => {
		if (filePreviewUrl.value) {
			URL.revokeObjectURL(filePreviewUrl.value);
		}
	});
</script>
