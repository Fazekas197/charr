<template>
	<div
		class="space-x-4 flex p-2 bg-nav rounded-full fixed bottom-5 left-1/2 -translate-x-1/2"
	>
		<template v-for="link in links" :key="link.path">
			<UDrawer v-if="link.drawer" v-model:open="isDrawerOpen">
				<UButton
					variant="link"
					class="p-2 text-white!"
					@click="isDrawerOpen = true"
				>
					<UIcon :name="link.icon" class="size-7 block" />
				</UButton>

				<template #content>
					<div class="p-6 space-y-4">
						<h2 class="text-2xl font-sencodary">
							Add a new recipe
						</h2>
						<UButton
							label="Import from link"
							variant="outline"
							@click="navigate('/add/link')"
						/>
						<UButton
							label="Import from text"
							variant="outline"
							@click="navigate('/add/text')"
						/>
						<UButton
							label="Manual entry"
							variant="outline"
							@click="navigate('/add/manual')"
						/>
					</div>
				</template>
			</UDrawer>
			<NuxtLink v-else :to="link.path" class="p-2">
				<UIcon :name="link.icon" class="size-7 block" />
			</NuxtLink>
		</template>
	</div>
</template>

<script setup>
	const isDrawerOpen = ref(false);

	function navigate(path) {
		isDrawerOpen.value = false;
		navigateTo(path);
	}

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
			drawer: true,
		},
		{
			path: "/history",
			icon: "material-symbols:book-outline",
		},
	];
</script>
