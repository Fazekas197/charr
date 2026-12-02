<template>
	<div class="relative h-[40vh]">
		<img
			:src="useRecipeImage(recipe?.img_path) || ''"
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
			<button
				@click="navigateTo('/')"
				class="flex items-center hover:opacity-75 transition-opacity"
			>
				<UIcon
					name="material-symbols:arrow-circle-left-outline-rounded"
					class="size-8"
				/>
			</button>
			<div class="flex items-center gap-3">
				<UIcon name="material-symbols:history-rounded" class="size-8" />
				<UPopover>
					<UIcon
						name="i-heroicons-ellipsis-vertical"
						class="size-8"
					/>

					<template #content>
						<UButton
							label="Edit"
							variant="link"
							class="rounded-none bg-transparent"
							@click="navigateTo(`/recipe/${id}/edit`)"
						/>
						<UButton
							label="Delete"
							variant="link"
							class="rounded-none bg-transparent text-red-500"
							@click="
								recipeStore.deleteRecipe(id);
								navigateTo('/');
							"
						/>
					</template>
				</UPopover>
			</div>
		</div>
	</div>

	<div class="space-y-6 px-6 py-6 pb-20">
		<!-- Title and Tags -->
		<div class="space-y-3">
			<h1 class="font-sencodary text-4xl">{{ recipe?.name }}</h1>
			<div class="flex gap-x-2 overflow-x-auto flex-nowrap">
				<Label
					:text="`${useFormatTime(recipe?.prepTimeInSec ?? 0)} prep`"
					icon="solar:clock-circle-outline"
				/>
				<Label
					:text="`${useFormatTime(recipe?.cookTimeInSec ?? 0)} cook`"
					icon="solar:clock-circle-outline"
				/>
				<Label v-for="tag in recipe?.tags" :text="tag.name" />
			</div>
		</div>
		<!-- Servings -->
		<div class="flex justify-between">
			<p class="text-lg">Servings</p>
			<div class="flex gap-x-4">
				<UIcon
					name="majesticons:minus-circle-line"
					class="size-5"
					@click="servings > 1 ? servings-- : servings"
				/>
				<p>{{ servings }}</p>
				<UIcon
					name="akar-icons:circle-plus"
					class="size-5"
					@click="servings++"
				/>
			</div>
		</div>
		<!-- Ingredients -->
		<div class="space-y-3">
			<h3 class="text-lg text-white/50">Ingredients</h3>
			<div
				v-for="ingredient in recipe?.ingredients"
				class="flex justify-between ml-6 border-b-2 border-white/50 space-y-2"
			>
				<p>{{ ingredient.name }}</p>
				<div class="flex items-center gap-x-2">
					<p>{{ ingredient.qty }}{{ ingredient.qty_measurement }}</p>
					<NuxtLink
						v-if="ingredient.recipe_id"
						:to="`/recipe/${ingredient.recipe_id}`"
					>
						<UIcon name="charm:link-external" class="size-4" />
					</NuxtLink>
				</div>
			</div>
		</div>
		<!-- Instructions -->
		<div class="space-y-3">
			<h3 class="text-lg text-white/50">Instructions</h3>
			<div
				v-for="step in recipe?.steps"
				class="flex items-baseline border-b-2 border-white/50 space-y-2 gap-x-3 pb-1"
			>
				<p class="font-sencodary text-xl text-primary">
					{{ step.step_nr }}
				</p>
				<p>{{ step.text }}</p>
			</div>
		</div>
		<!-- Serve with -->
		<div class="space-y-3" v-if="recipe?.serve_with?.length">
			<h3 class="text-lg text-white/50">Serve with</h3>
			<div class="flex gap-x-2 flex-wrap">
				<Label
					v-for="serve in recipe?.serve_with"
					:text="serve.name"
					:link="`/recipe/${serve.id}`"
				/>
			</div>
		</div>

		<NuxtLink
			class="fixed bottom-5 left-4 right-4"
			:to="`/recipe/${useRoute().params.id}/cook`"
		>
			<UButton label="Start Cooking" />
		</NuxtLink>
	</div>
</template>

<script lang="ts" setup>
	definePageMeta({ layout: false });
	const route = useRoute();
	const id = Number(route.params.id);

	const recipeStore = useRecipeStore();
	await callOnce(`recipe-${id}`, () => recipeStore.fetchRecipeById(id));

	const recipe = computed(() => recipeStore.getRecipeById(id));

	if (!recipe.value) {
		throw createError({
			statusCode: 404,
			statusMessage: "Recipe not found",
		});
	}

	const servings = ref(recipe?.value.initialServings ?? 1);
</script>
