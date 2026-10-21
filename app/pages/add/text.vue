<template>
	<div class="space-y-4">
		<div class="flex items-baseline gap-x-2">
			<NuxtLink to="/">
				<UIcon
					name="material-symbols:cancel-outline-rounded"
					class="size-7"
				/>
			</NuxtLink>
			<h1 class="font-sencodary text-4xl">From text</h1>
		</div>

		<UFormField
			class="text-white/50"
			label="A caption, blog or any form of text"
		>
			<UTextarea placeholder="Paste a link" size="xl" :rows="7" />
		</UFormField>

		<UFormField class="text-white/50" label="Source link (optional)">
			<UInput placeholder="Paste a link" size="xl" />
		</UFormField>

		<UButton label="Import Recipe" />
	</div>
</template>
