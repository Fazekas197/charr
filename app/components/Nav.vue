<template>
	<div
		class="space-x-4 flex p-2 bg-nav rounded-full fixed bottom-5 left-1/2 -translate-x-1/2"
	>
		<NuxtLink
			v-for="link in links"
			:key="link.path"
			:to="link.path"
			class="p-2"
		>
			<UIcon :name="link.icon" class="size-7 block" />
		</NuxtLink>
	</div>
</template>

<script setup>
	const links = [
		{
			path: "/",
			icon: "material-symbols:stockpot-outline-rounded",
		},
		{
			path: "/collections",
			icon: "material-symbols:bookmark-check-outline",
		},
		{
			path: "/add",
			icon: "material-symbols:add-2-rounded",
		},
		{
			path: "/history",
			icon: "material-symbols:book-outline",
		},
	];
</script>
