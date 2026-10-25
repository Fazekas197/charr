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
		<div class="space-y-4">
			<div class="space-y-1">
				<p class="text-white/50">
					step {{ recipe.steps[currentStepIndex]?.step_nr }} of
					{{ recipe.steps.length }}
				</p>
				<p class="text-lg">
					{{ recipe.steps[currentStepIndex]?.text }}
				</p>
			</div>

			<div class="space-y-2">
				<UFormField>
					<UTextarea placeholder="Optional: Add a note" :rows="6" />
				</UFormField>
				<div class="flex gap-x-2">
					<UButton
						label="Back"
						variant="outline"
						@click="currentStepIndex > 0 ? currentStepIndex-- : ''"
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
	</div>
</template>

<script lang="ts" setup>
	definePageMeta({ layout: false });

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
	};

	const currentStepIndex = ref(0);
</script>
