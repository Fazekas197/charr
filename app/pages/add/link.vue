<template>
	<div class="space-y-4">
		<div class="flex items-baseline gap-x-2">
			<NuxtLink to="/">
				<UIcon
					name="material-symbols:cancel-outline-rounded"
					class="size-7"
				/>
			</NuxtLink>
			<h1 class="font-sencodary text-4xl">From a link</h1>
		</div>

		<UFormField
			class="text-white/50"
			label="Youtube, tik tok, reels or website link"
			size="lg"
		>
			<UInput placeholder="Paste a link" />
		</UFormField>

		<UButton label="Import Recipe" />
	</div>
</template>
