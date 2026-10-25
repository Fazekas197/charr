<template>
	<div class="space-y-4 p-8">
		<header class="flex items-baseline gap-x-2">
			<NuxtLink to="/">
				<UIcon
					name="material-symbols:cancel-outline-rounded"
					class="size-7"
				/>
			</NuxtLink>
			<h1 class="font-sencodary text-4xl">
				{{ recipe.title }}
			</h1>
		</header>

		<UTabs :items="items">
			<template #ingredients>
				<div class="space-y-3">
					<h3 class="text-lg text-white/50">Instructions</h3>
					<div
						v-for="ingredient in recipe.ingredients"
						class="flex justify-between ml-6 border-b-2 border-white/50 space-y-2"
					>
						<p>{{ ingredient.name }}</p>
						<div class="flex items-center gap-x-2">
							<p>
								{{ ingredient.qty }}{{ ingredient.qty_measure }}
							</p>
							<UIcon
								v-if="ingredient.recipe_id"
								name="charm:link-external"
								class="size-4"
							/>
							<UIcon
								name="material-symbols:edit-outline"
								class="size-4"
							/>
						</div>
					</div>
				</div>
			</template>

			<template #steps>
				<div class="space-y-4">
					<div class="space-y-1">
						<p class="text-white/50">
							step
							{{ recipe.steps[currentStepIndex]?.step_nr }} of
							{{ recipe.steps.length }}
						</p>
						<p class="text-lg">
							{{ recipe.steps[currentStepIndex]?.text }}
						</p>
					</div>

					<div class="space-y-2">
						<UFormField>
							<UTextarea
								placeholder="Optional: Add a note"
								:rows="6"
							/>
						</UFormField>
						<div class="flex gap-x-2">
							<UButton
								label="Back"
								variant="outline"
								@click="
									currentStepIndex > 0
										? currentStepIndex--
										: ''
								"
							/>
							<UButton
								label="Next"
								@click="
									currentStepIndex != recipe.steps.length - 1
										? currentStepIndex++
										: ''
								"
							/>
						</div>
					</div>
				</div>
			</template>

			<template #timer>
				<div class="space-y-3">
					<p class="text-center text-7xl">00:10:00</p>
					<UButton label="Start" />
				</div>
			</template>
		</UTabs>
	</div>
</template>

<script lang="ts" setup>
	definePageMeta({ layout: false });

	const items = [
		{
			label: "Ingredients",
			slot: "ingredients",
		},
		{
			label: "Steps",
			slot: "steps",
		},
		{
			label: "Timer",
			slot: "timer",
		},
	];

	const recipe = {
		title: "Beef Stew",
		steps: [
			{
				step_nr: 1,
				text: "Gateste vita pana prinde crusta. Intre timp taie legumele in bucati mari",
			},
			{
				step_nr: 2,
				text: "Gateste vita pana prinde crusta. Intre timp taie legumeleucati mari",
			},
			{
				step_nr: 3,
				text: "Gateste vita pana prinde crump taie legumele in bucati mari",
			},
			{
				step_nr: 4,
				text: "Gacrusta. Intre timp taie legumele in bucati mari",
			},
		],
		ingredients: [
			{ name: "rasol de vita", qty: 200, qty_measure: "g" },
			{ name: "rasol de vita", qty: 200, qty_measure: "g" },
			{
				name: "rasol de vita",
				qty: 200,
				qty_measure: "g",
				recipe_id: "1",
			},
		],
	};

	const currentStepIndex = ref(0);
</script>
