<template>
	<div class="space-y-3">
		<div
			v-for="(value, index) in modelValue"
			:key="value.step_nr"
			class="flex items-baseline border-b-2 border-white/50 space-y-2 gap-x-3 pb-1"
		>
			<p class="font-sencodary text-xl text-primary">
				{{ index + 1 }}
			</p>
			<UTextarea placeholder="Add step" v-model="value.text" />
			<UIcon
				name="material-symbols:delete-outline-rounded"
				@click="modelValue.splice(index, 1)"
				class="size-7 cursor-pointer"
			/>
		</div>
		<UButton
			icon="material-symbols:add-circle-outline-rounded"
			variant="outline"
			@click="addStep()"
		/>
	</div>
</template>

<script lang="ts" setup>
	const modelValue = defineModel<EditFormState["instructions"]>({
		required: true,
	});

	const newStepIndex = ref<number>(0);

	function addStep() {
		newStepIndex.value--;
		modelValue.value.push({
			step_nr: newStepIndex.value,
			text: "",
		});
	}
</script>
