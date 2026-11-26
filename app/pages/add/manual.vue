<template>
	<NuxtLayout name="add-recipe">
		<template #header>New recipe</template>

		<UForm id="form" class="space-y-4" @submit="onSubmit">
			<label
				for="photo-upload"
				class="flex flex-col items-center justify-center w-full h-40 rounded-xl border-2 border-dashed border-white"
			>
				<span class="text-white text-base">{{
					photoFile ? photoFile.name : "add a photo"
				}}</span>
			</label>
			<input
				id="photo-upload"
				type="file"
				accept="image/*"
				class="sr-only"
				@change="onPhotoChange"
			/>

			<UFormField label="Title">
				<UInput
					placeholder="ex: beef stew"
					size="xl"
					v-model="state.title"
				/>
			</UFormField>

			<UFormField label="Ingredients">
				<UTextarea
					:placeholder="`200g flour\n2 tbsp oil`"
					size="xl"
					:rows="4"
					v-model="state.ingredients"
				/>

				<div class="mt-2 space-y-2">
					<div
						v-for="(linkedRecipe, index) in state.linkedRecipes"
						:key="linkedRecipe.id"
						class="flex items-center gap-2"
					>
						<span class="w-1/3 whitespace-nowrap truncate mr-4">{{
							linkedRecipe.name
						}}</span>
						<UInput
							class="flex-1"
							placeholder="qty"
							v-model.number="linkedRecipe.qty"
						/>
						<UInput
							class="flex-1"
							placeholder="g"
							v-model="linkedRecipe.qty_measurement"
						/>
						<UIcon
							name="material-symbols:delete-outline-rounded"
							@click="state.linkedRecipes.splice(index, 1)"
							class="size-7 cursor-pointer"
						/>
					</div>
				</div>

				<USelect
					placeholder="Link existing recipe"
					class="mt-2"
					size="xl"
					:items="availableLinkedRecipes"
					v-model.nullable="linkedRecipePick"
					value-key="id"
				/>
			</UFormField>

			<UFormField label="Instructions">
				<UTextarea
					:placeholder="`1. Cut all the vegies`"
					size="xl"
					:rows="4"
					v-model="state.instructions"
				/>
			</UFormField>

			<UFormField label="Serve with">
				<div class="mt-2 space-y-2">
					<div
						v-for="(serveWith, index) in state.serveWith"
						:key="serveWith.id"
						class="flex items-center gap-2 justify-between"
					>
						<span
							class="w-1/3 whitespace-nowrap truncate mr-4 test-base"
							>{{ serveWith.name }}</span
						>
						<UIcon
							name="material-symbols:delete-outline-rounded"
							@click="state.serveWith.splice(index, 1)"
							class="size-7 cursor-pointer"
						/>
					</div>
				</div>

				<USelect
					class="mt-2"
					placeholder="Link existing recipe"
					size="xl"
					:items="availableServeWith"
					v-model.nullable="serveWithPick"
					value-key="id"
				/>
			</UFormField>

			<UFormField label="Servings">
				<UInput
					placeholder="Add the number of servings"
					size="xl"
					v-model.number="state.servings"
					min="1"
				/>
			</UFormField>

			<UFormField label="Prep time">
				<div class="flex gap-x-2">
					<UInput
						placeholder="hours"
						size="xl"
						v-model.number="state.prepTimeH"
						min="0"
					/>
					<UInput
						placeholder="minutes"
						size="xl"
						v-model.number="state.prepTimeMin"
						min="0"
					/>
				</div>
			</UFormField>

			<UFormField label="Cook time">
				<div class="flex gap-x-2">
					<UInput
						placeholder="hours"
						size="xl"
						v-model.number="state.cookTimeH"
						min="0"
					/>
					<UInput
						placeholder="minutes"
						size="xl"
						v-model.number="state.cookTimeMin"
						min="0"
					/>
				</div>
			</UFormField>

			<UFormField label="Add to collection">
				<div class="flex flex-wrap gap-2 mt-2">
					<Label
						v-for="collection in collectionStore.collections"
						:text="collection.name"
						:key="collection.id"
						:is-active="
							state.collections.fromExisting.includes(
								collection.id,
							)
						"
						@click="toggleCollection(collection.id)"
					/>
					<Label
						v-for="collection in state.collections.fromAdded"
						:text="collection"
						:key="collection"
						:is-active="true"
						@click="
							state.collections.fromAdded =
								state.collections.fromAdded.filter(
									(coll) => coll !== collection,
								)
						"
					/>
					<UModal v-model:open="open" title="Add a new collection">
						<Label
							text="Add Collection"
							icon="material-symbols:add-circle-outline-rounded"
						/>

						<template #body>
							<div>
								<UForm
									@submit="addCollection()"
									class="space-y-3"
								>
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

			<UFormField label="Tags">
				<div class="flex gap-x-3">
					<UInput
						placeholder="ex: quick, batch, dutch oven"
						size="xl"
						v-model="newTags"
						@keydown.enter.prevent="addTag()"
					/>
					<UButton
						icon="material-symbols:add-circle-outline-rounded"
						variant="outline"
						class="flex-2 px-4 rounded-xl border"
						@click="addTag()"
					/>
				</div>
				<div class="flex gap-2 mt-2 flex-wrap">
					<Label
						v-for="tag in tagsStore.tags"
						:text="tag.name"
						:key="tag.id"
						:is-active="state.tags.fromExisting.includes(tag.id)"
						@click="toggleTags(tag.id)"
					/>
					<Label
						v-for="tag in state.tags.fromAdded"
						:text="tag"
						:key="tag"
						:is-active="true"
						@click="
							state.tags.fromAdded = state.tags.fromAdded.filter(
								(t) => t !== tag,
							)
						"
					/>
				</div>
			</UFormField>

			<UFormField label="Source">
				<UInput
					placeholder="Add a source link"
					size="xl"
					v-model="state.source"
				/>
			</UFormField>
			<UButton
				label="Import Recipe"
				type="submit"
				form="form"
				:loading="submitting"
			/>
		</UForm>
	</NuxtLayout>
</template>

<script setup lang="ts">
	definePageMeta({ layout: false });
	const recipeStore = useRecipeStore();
	const supabase = useSupabaseClient();
	const collectionStore = useCollectionStore();
	const tagsStore = useTagStore();
	await callOnce(async () => {
		await Promise.all([
			recipeStore.fetchRecipes(),
			collectionStore.fetchCollections(),
			tagsStore.fetchTags(),
		]);
	});

	const photoFile = ref<File | null>(null);

	function onPhotoChange(event: any) {
		photoFile.value = event.target.files?.[0] ?? null;
	}

	const linkedRecipePick = ref<number | null>(null);

	watch(linkedRecipePick, (newLinked) => {
		if (!newLinked) return;
		if (!recipeStore.getRecipeById(newLinked)) return;

		state.value.linkedRecipes.push({
			id: newLinked,
			name: recipeStore.getRecipeById(newLinked)?.name ?? "",
			qty: null,
			qty_measurement: undefined,
		});

		linkedRecipePick.value = null;
	});

	const availableLinkedRecipes = computed(() => {
		return recipeStore.recipes
			.filter(
				(recipe) =>
					!state.value.linkedRecipes.some(
						(linked) => linked.id === recipe.id,
					),
			)
			.map((recipe) => ({
				id: recipe.id,
				label: recipe.name,
			}));
	});

	const serveWithPick = ref<number | null>(null);

	watch(serveWithPick, (newServeWith) => {
		if (!newServeWith) return;
		if (!recipeStore.getRecipeById(newServeWith)) return;

		state.value.serveWith.push({
			id: newServeWith,
			name: recipeStore.getRecipeById(newServeWith)?.name ?? "",
		});

		serveWithPick.value = null;
	});

	const availableServeWith = computed(() => {
		return recipeStore.recipes
			.filter(
				(recipe) =>
					!state.value.serveWith.some(
						(linked) => linked.id === recipe.id,
					),
			)
			.map((recipe) => ({
				id: recipe.id,
				label: recipe.name,
			}));
	});

	function toggleCollection(id: number) {
		state.value.collections.fromExisting =
			state.value.collections.fromExisting.includes(id)
				? state.value.collections.fromExisting.filter((c) => c !== id)
				: [...state.value.collections.fromExisting, id];
	}

	function toggleTags(id: number) {
		state.value.tags.fromExisting = state.value.tags.fromExisting.includes(
			id,
		)
			? state.value.tags.fromExisting.filter((c) => c !== id)
			: [...state.value.tags.fromExisting, id];
	}

	const open = ref<boolean>(false);
	const newCollection = ref<string>("");

	function addCollection() {
		const trimmedCollection = newCollection.value.trim();
		if (trimmedCollection == "") return;

		const existingId = collectionStore.collections.find(
			(collection) =>
				collection.name.toLowerCase() ===
				trimmedCollection.toLowerCase(),
		)?.id;
		if (
			existingId &&
			!state.value.collections.fromExisting.includes(existingId)
		) {
			state.value.collections.fromExisting.push(existingId);
		}

		const alreadyExists = state.value.collections.fromAdded.some(
			(collection) =>
				collection.toLowerCase() === trimmedCollection.toLowerCase(),
		);
		if (!existingId && !alreadyExists) {
			state.value.collections.fromAdded.push(trimmedCollection);
		}

		open.value = false;
		newCollection.value = "";
	}

	const newTags = ref<string>("");

	function addTag() {
		const allTags = newTags.value
			.split(",")
			.map((tag) => tag.trim())
			.filter(Boolean);

		if (allTags.length === 0) return;

		for (const tagName of allTags) {
			const existingId = tagsStore.tags.find(
				(tag) => tag.name.toLowerCase() === tagName.toLowerCase(),
			)?.id;

			if (
				existingId !== undefined &&
				!state.value.tags.fromExisting.includes(existingId)
			) {
				state.value.tags.fromExisting.push(existingId);
			}

			const alreadyExists = state.value.tags.fromAdded.some(
				(tag) => tag.toLowerCase() === tagName.toLowerCase(),
			);

			if (existingId === undefined && !alreadyExists) {
				state.value.tags.fromAdded.push(tagName);
			}
		}

		newTags.value = "";
	}

	type State = {
		title: string;
		ingredients: string;
		linkedRecipes: {
			id: number;
			name: string;
			qty: number | null;
			qty_measurement: string | undefined;
		}[];
		instructions: string;
		serveWith: {
			id: number;
			name: string;
		}[];
		servings: number | null;
		prepTimeMin: number | null;
		prepTimeH: number | null;
		cookTimeMin: number | null;
		cookTimeH: number | null;
		collections: {
			fromExisting: number[];
			fromAdded: string[];
		};
		tags: {
			fromExisting: number[];
			fromAdded: string[];
		};
		source: string;
	};

	const state = ref<State>({
		title: "",
		ingredients: "",
		linkedRecipes: [],
		instructions: "",
		serveWith: [],
		servings: 1,
		prepTimeMin: null,
		prepTimeH: null,
		cookTimeMin: null,
		cookTimeH: null,
		collections: { fromExisting: [], fromAdded: [] },
		tags: { fromExisting: [], fromAdded: [] },
		source: "",
	});

	type ParsedRecipe = {
		ingredients: {
			name: string;
			qty: number | null;
			qty_measurement: string | null;
		}[];
		steps: { step_nr: number; step_text: string }[];
	};

	const submitting = ref(false);
	const toast = useToast();

	async function parseText(): Promise<ParsedRecipe> {
		const { data, error } = await supabase.functions.invoke(
			"recipe-parser",
			{
				body: {
					ingredients: state.value.ingredients,
					instructions: state.value.instructions,
				},
			},
		);

		if (error || !data) throw error ?? new Error("Empty response");
		return data as ParsedRecipe;
	}

	async function onSubmit() {
		if (submitting.value) return;
		submitting.value = true;

		try {
			state.value.linkedRecipes.forEach((r) => {
				r.qty = r.qty || null;
				r.qty_measurement = r.qty_measurement?.trim() || undefined;
			});

			const serveWith = state.value.serveWith.map((s) => s.id) ?? [];

			const servings = state.value.servings || 1;
			state.value.servings = servings;

			const prepTimeInSec =
				(state.value.prepTimeH || 0) * 3600 +
				(state.value.prepTimeMin || 0) * 60;
			const cookTimeInSec =
				(state.value.cookTimeH || 0) * 3600 +
				(state.value.cookTimeMin || 0) * 60;

			const hasText =
				state.value.ingredients.trim() ||
				state.value.instructions.trim();
			const parsed: ParsedRecipe = hasText
				? await parseText()
				: { ingredients: [], steps: [] };

			const {
				prepTimeH,
				prepTimeMin,
				cookTimeH,
				cookTimeMin,
				instructions,
				ingredients,
				...rest
			} = state.value;

			const finalObject: CreateRecipeInput = {
				...rest,
				servings,
				serveWith,
				prepTimeInSec,
				cookTimeInSec,
				photo: photoFile.value,
				ingredients: parsed.ingredients,
				instructions: parsed.steps,
			};

			const recipeId = await recipeStore.addRecipe(finalObject);
			await navigateTo(`/recipe/${recipeId}`);
		} catch (e) {
			console.error(e);
			toast.add({
				title: "Couldn't parse the recipe",
				description: "Please try again.",
				color: "error",
			});
		} finally {
			submitting.value = false;
		}
	}
</script>
