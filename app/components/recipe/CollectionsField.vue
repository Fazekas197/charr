<template>
	<UFormField label="Add to collection">
		<div class="flex flex-wrap gap-2 mt-2">
			<Label
				v-for="collection in collectionStore.collections"
				:text="collection.name"
				:key="collection.id"
				:is-active="modelValue.fromExisting.includes(collection.id)"
				@click="toggleExisting(collection.id)"
			/>
			<Label
				v-for="name in modelValue.fromAdded"
				:text="name"
				:key="name"
				:is-active="true"
				@click="removeAdded(name)"
			/>
			<UModal v-model:open="open" title="Add a new collection">
				<Label
					text="Add Collection"
					icon="material-symbols:add-circle-outline-rounded"
				/>

				<template #body>
					<div>
						<UForm @submit="addCollection()" class="space-y-3">
							<UInput
								placeholder="Add collection"
								size="xl"
								v-model="newCollection"
							/>
							<UButton label="Submit" type="submit" />
						</UForm>
					</div>
				</template>
			</UModal>
		</div>
	</UFormField>
</template>

<script setup lang="ts">
	const collectionStore = useCollectionStore();

	const modelValue = defineModel<{
		fromExisting: number[];
		fromAdded: string[];
	}>({ required: true });

	const open = ref(false);
	const newCollection = ref("");

	function toggleExisting(id: number) {
		const list = modelValue.value.fromExisting;
		modelValue.value.fromExisting = list.includes(id)
			? list.filter((c) => c !== id)
			: [...list, id];
	}

	function removeAdded(name: string) {
		modelValue.value.fromAdded = modelValue.value.fromAdded.filter(
			(c) => c !== name,
		);
	}

	function addCollection() {
		const trimmed = newCollection.value.trim();
		if (trimmed === "") return;

		const existingId = collectionStore.collections.find(
			(c) => c.name.toLowerCase() === trimmed.toLowerCase(),
		)?.id;

		if (
			existingId &&
			!modelValue.value.fromExisting.includes(existingId)
		) {
			modelValue.value.fromExisting.push(existingId);
		}

		const alreadyAdded = modelValue.value.fromAdded.some(
			(c) => c.toLowerCase() === trimmed.toLowerCase(),
		);
		if (!existingId && !alreadyAdded) {
			modelValue.value.fromAdded.push(trimmed);
		}

		open.value = false;
		newCollection.value = "";
	}
</script>
