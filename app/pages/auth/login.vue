<template>
	<div
		class="flex flex-col justify-center items-center h-dvh space-y-6 mx-12"
	>
		<h1 class="text-4xl font-sencodary">Log In</h1>
		<UForm
			:schema="schema"
			:state="state"
			class="space-y-2 w-full"
			@submit="onSubmit"
		>
			<UFormField label="Email" name="email">
				<UInput
					icon="material-symbols:mail-outline-rounded"
					placeholder="Enter email"
					v-model="state.email"
				/>
			</UFormField>

			<UFormField label="Password" name="password">
				<UInput
					icon="material-symbols:key-outline-rounded"
					v-model="state.password"
					placeholder="Enter password"
					type="password"
				/>
			</UFormField>

			<UButton type="submit" class="mt-4"> Log In </UButton>
		</UForm>
		<p class="text-gray-300">
			Don't have an account?
			<NuxtLink to="/auth/register" class="underline">Sign Up</NuxtLink>
		</p>
	</div>
</template>

<script lang="ts" setup>
	const supabase = useSupabaseClient();

	import * as z from "zod";
	import type { FormSubmitEvent } from "@nuxt/ui";

	definePageMeta({ layout: false });

	const schema = z.object({
		email: z.email("Invalid email"),
		password: z
			.string("Password is required")
			.min(8, "Must be at least 8 characters"),
	});

	type Schema = z.output<typeof schema>;

	const state = reactive<Partial<Schema>>({
		email: undefined,
		password: undefined,
	});

	const toast = useToast();
	async function onSubmit(event: FormSubmitEvent<Schema>) {
		try {
			const { data, error } = await supabase.auth.signInWithPassword({
				email: state.email || "",
				password: state.password || "",
			});
			if (error) throw error;
			toast.add({
				title: "Success",
				description: "You are now logged in",
			});
			await navigateTo("/");
		} catch (error) {
			toast.add({
				title: "Error",
				color: "error",
				description: "Something went wrong",
			});
		}
	}
</script>
