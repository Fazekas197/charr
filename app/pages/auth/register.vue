<template>
	<div
		class="flex flex-col justify-center items-center h-dvh space-y-6 mx-12"
	>
		<h1 class="text-4xl font-sencodary">Sign Up</h1>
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
			<UFormField label="Confirm Password" name="confirm_password">
				<UInput
					icon="material-symbols:key-outline-rounded"
					v-model="state.confirm_password"
					placeholder="Confirm password"
					type="password"
				/>
			</UFormField>

			<UButton type="submit" class="mt-4"> Log In </UButton>
		</UForm>
		<p class="text-gray-300">
			Already have an account?
			<NuxtLink to="/auth/login" class="underline">Log In</NuxtLink>
		</p>
	</div>
</template>

<script lang="ts" setup>
	const supabase = useSupabaseClient();
	import * as z from "zod";
	import type { FormSubmitEvent } from "@nuxt/ui";

	definePageMeta({ layout: false });

	const schema = z
		.object({
			email: z.email("Invalid email"),
			password: z
				.string("Password is required")
				.min(8, "Must be at least 8 characters"),
			confirm_password: z.string("Confirm password is required"),
		})
		.refine((data) => data.password === data.confirm_password, {
			error: "Passwords do not match",
			path: ["confirm_password"],
			when(payload) {
				const value = payload.value as
					| { confirm_password?: unknown }
					| undefined;
				return typeof value?.confirm_password === "string";
			},
		});

	type Schema = z.output<typeof schema>;

	const state = reactive<Partial<Schema>>({
		email: undefined,
		password: undefined,
		confirm_password: undefined,
	});

	const toast = useToast();
	async function onSubmit(event: FormSubmitEvent<Schema>) {
		try {
			const { data, error } = await supabase.auth.signUp({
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
			console.log(error);
			toast.add({
				title: "Error",
				color: "error",
				description: "Something went wrong",
			});
		}
	}
</script>
