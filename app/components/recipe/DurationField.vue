<template>
	<UFormField :label="label">
		<div class="flex gap-x-2">
			<UInput
				placeholder="hours"
				size="xl"
				:model-value="hours"
				min="0"
				@update:model-value="onHoursChange"
			/>
			<UInput
				placeholder="minutes"
				size="xl"
				:model-value="minutes"
				min="0"
				@update:model-value="onMinutesChange"
			/>
		</div>
	</UFormField>
</template>

<script setup lang="ts">
	defineProps<{ label: string }>();

	const modelValue = defineModel<number | null>({ default: null });

	const hours = computed(() => {
		const val = modelValue.value ?? 0;
		return Math.floor(val / 3600) || null;
	});

	const minutes = computed(() => {
		const val = modelValue.value ?? 0;
		return Math.floor((val % 3600) / 60) || null;
	});

	function onHoursChange(val: string | number | null) {
		const h = Number(val) || 0;
		const m = Math.floor(((modelValue.value ?? 0) % 3600) / 60);
		modelValue.value = h * 3600 + m * 60 || null;
	}

	function onMinutesChange(val: string | number | null) {
		const h = Math.floor((modelValue.value ?? 0) / 3600);
		const m = Number(val) || 0;
		modelValue.value = h * 3600 + m * 60 || null;
	}
</script>
