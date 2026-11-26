<template>
	<UFormField label="Tags">
		<div class="flex gap-x-3">
			<UInput
				placeholder="ex: quick, batch, dutch oven"
				size="xl"
				v-model="newTags"
				@keydown.enter.prevent="addTags()"
			/>
			<UButton
				icon="material-symbols:add-circle-outline-rounded"
				variant="outline"
				type="button"
				class="flex-2 px-4 rounded-xl border"
				@click="addTags()"
			/>
		</div>
		<div class="flex gap-2 mt-2 flex-wrap">
			<Label
				v-for="tag in tagsStore.tags"
				:text="tag.name"
				:key="tag.id"
				:is-active="modelValue.fromExisting.includes(tag.id)"
				@click="toggleExisting(tag.id)"
			/>
			<Label
				v-for="tag in modelValue.fromAdded"
				:text="tag"
				:key="tag"
				:is-active="true"
				@click="removeAdded(tag)"
			/>
		</div>
	</UFormField>
</template>

<script setup lang="ts">
	const tagsStore = useTagStore();

	const modelValue = defineModel<{
		fromExisting: number[];
		fromAdded: string[];
	}>({ required: true });

	const newTags = ref("");

	function toggleExisting(id: number) {
		const list = modelValue.value.fromExisting;
		modelValue.value.fromExisting = list.includes(id)
			? list.filter((t) => t !== id)
			: [...list, id];
	}

	function removeAdded(name: string) {
		modelValue.value.fromAdded = modelValue.value.fromAdded.filter(
			(t) => t !== name,
		);
	}

	function addTags() {
		const names = newTags.value
			.split(",")
			.map((t) => t.trim())
			.filter(Boolean);

		if (names.length === 0) return;

		for (const tagName of names) {
			const existingId = tagsStore.tags.find(
				(tag) => tag.name.toLowerCase() === tagName.toLowerCase(),
			)?.id;

			if (
				existingId !== undefined &&
				!modelValue.value.fromExisting.includes(existingId)
			) {
				modelValue.value.fromExisting.push(existingId);
			}

			const alreadyAdded = modelValue.value.fromAdded.some(
				(t) => t.toLowerCase() === tagName.toLowerCase(),
			);

			if (existingId === undefined && !alreadyAdded) {
				modelValue.value.fromAdded.push(tagName);
			}
		}

		newTags.value = "";
	}
</script>
