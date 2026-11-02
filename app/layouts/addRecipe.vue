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
				<slot name="header"> </slot>
			</h1>
		</header>
		<main class="space-y-4">
			<slot></slot>
			<UButton label="Import Recipe" type="submit" form="form" />
		</main>
	</div>
</template>
