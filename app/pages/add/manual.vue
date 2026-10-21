<template>
	<div class="space-y-4">
		<div class="flex items-baseline gap-x-2">
			<NuxtLink to="/">
				<UIcon
					name="material-symbols:cancel-outline-rounded"
					class="size-7"
				/>
			</NuxtLink>
			<h1 class="font-sencodary text-4xl">New recipe</h1>
		</div>

		<UForm class="space-y-4">
			<label
				for="photo-upload"
				class="flex flex-col items-center justify-center w-full h-40 rounded-xl border-2 border-dashed border-white"
			>
				<span class="text-white text-base">{{
					photoFile ? photoFile.name : "add a photo"
				}}</span>
			</label>
			<input
				id="photo-upload"
				type="file"
				accept="image/*"
				class="sr-only"
				@change="onPhotoChange"
			/>

			<UFormField label="Title">
				<UInput placeholder="ex: beef stew" size="xl" />
			</UFormField>

			<UFormField label="Ingredients">
				<UTextarea
					:placeholder="`200g flour\n2 tbsp oil`"
					size="xl"
					:rows="4"
				/>
				<USelect
					placeholder="Link existing recipe"
					class="mt-2"
					size="xl"
				/>
			</UFormField>

			<UFormField label="Instructions">
				<UTextarea
					:placeholder="`1. Cut all the vegies`"
					size="xl"
					:rows="4"
				/>
			</UFormField>

			<UFormField label="Serve with">
				<USelect placeholder="Link existing recipe" size="xl" />
			</UFormField>

			<UFormField label="Servings">
				<UInput placeholder="Add the number of servings" size="xl" />
			</UFormField>

			<UFormField label="Prep time">
				<div class="flex gap-x-2">
					<UInput placeholder="hours" size="xl" />
					<UInput placeholder="minutes" size="xl" />
				</div>
			</UFormField>

			<UFormField label="Cook time">
				<div class="flex gap-x-2">
					<UInput placeholder="hours" size="xl" />
					<UInput placeholder="minutes" size="xl" />
				</div>
			</UFormField>

			<UFormField label="Add to collection">
				<div class="flex flex-wrap gap-2 mt-2">
					<Label text="Beef" is-active="true" />
					<Label text="Dutch oven" />
					<Label text="Beef" is-active="true" />
					<Label text="Dutch oven" />
					<Label
						text="New collection"
						icon="akar-icons:circle-plus"
					/>
				</div>
			</UFormField>

			<UFormField label="Tags">
				<UInput placeholder="ex: quick, batch, dutch oven" size="xl" />
				<div class="flex gap-x-2 mt-2">
					<Label text="Beef" />
					<Label text="Dutch oven" />
				</div>
			</UFormField>

			<UFormField label="Source">
				<UInput placeholder="Add a source link" size="xl" />
			</UFormField>

			<UButton label="Import Recipe" type="submit" />
		</UForm>
	</div>
</template>

<script setup>
	const photoFile = ref(null);

	function onPhotoChange(event) {
		photoFile.value = event.target.files?.[0] ?? null;
	}
</script>
