<template>
	<UForm id="form" class="space-y-4" @submit="$emit('submit', state)">
		<RecipePhotoUploadField
			v-model="state.photoFile"
			:img-path="'img_path' in state ? state.img_path : null"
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
				v-if="typeof state.ingredients === 'string'"
				:placeholder="`200g flour\n2 tbsp oil`"
				size="xl"
				:rows="4"
				v-model="state.ingredients"
			/>

			<RecipeIngredientsField v-else v-model="state.ingredients" />

			<RecipeLinkedRecipesField v-model="state.linkedRecipes" />
		</UFormField>

		<UFormField label="Instructions">
			<UTextarea
				v-if="typeof state.instructions === 'string'"
				:placeholder="`1. Cut all the vegies`"
				size="xl"
				:rows="4"
				v-model="state.instructions"
			/>

			<RecipeStepsField v-else v-model="state.instructions" />
		</UFormField>

		<RecipeServeWithField v-model="state.serveWith" />

		<UFormField label="Servings">
			<UInput
				placeholder="Add the number of servings"
				size="xl"
				v-model.number="state.servings"
				min="1"
			/>
		</UFormField>

		<RecipeDurationField label="Prep time" v-model="state.prepTimeInSec" />
		<RecipeDurationField label="Cook time" v-model="state.cookTimeInSec" />

		<RecipeCollectionsField v-model="state.collections" />
		<RecipeTagsField v-model="state.tags" />

		<UFormField label="Source">
			<UInput
				placeholder="Add a source link"
				size="xl"
				v-model.nullable="state.source"
			/>
		</UFormField>
		<UButton
			:label="isEditMode ? 'Edit Recipe' : 'Import Recipe'"
			type="submit"
			form="form"
			:loading="submitting"
		/>
	</UForm>
</template>

<script lang="ts" setup>
	defineEmits(["submit"]);
	const props = defineProps({
		submitting: { type: Boolean, default: false },
		recipeData: {
			type: Object as PropType<EditFormState>,
			required: false,
		},
	});

	const getDefaultState = (): CreateFormState => ({
		title: "",
		ingredients: "",
		linkedRecipes: [],
		instructions: "",
		serveWith: [],
		servings: 1,
		prepTimeInSec: null,
		cookTimeInSec: null,
		collections: { fromExisting: [], fromAdded: [] },
		tags: { fromExisting: [], fromAdded: [] },
		source: "",
		photoFile: null,
	});

	const state = ref<CreateFormState | EditFormState>(getDefaultState());
	const isEditMode = computed(() => "img_path" in state.value);

	watch(
		() => props.recipeData,
		(newData) => {
			if (newData) {
				state.value = JSON.parse(
					JSON.stringify(newData),
				) as EditFormState;
			} else {
				state.value = getDefaultState();
			}
		},
		{ immediate: true },
	);
</script>
