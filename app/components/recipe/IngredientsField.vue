<template></template>

<script lang="ts" setup>
	const modelValue = defineModel<RecipeDetail["ingredients"]>({
		required: true,
	});
</script>
