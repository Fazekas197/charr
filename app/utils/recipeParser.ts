import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "~~/shared/types/database.types";
import type { RecipeFromTextResult } from "~~/shared/types/recipe";

export type ParsedRecipe = {
	ingredients: {
		name: string;
		qty: number | null;
		qty_measurement: string | null;
	}[];
	steps: { step_nr: number; step_text: string }[];
};

export async function parseRecipeText(
	supabase: SupabaseClient<Database>,
	ingredients: string,
	instructions: string,
): Promise<ParsedRecipe> {
	const { data, error } = await supabase.functions.invoke("recipe-parser", {
		body: { ingredients, instructions },
	});

	if (error || !data) throw error ?? new Error("Empty response");
	return data as ParsedRecipe;
}

export async function generateRecipe(
	supabase: SupabaseClient<Database>,
	text: string,
): Promise<RecipeFromTextResult> {
	const { data, error } = await supabase.functions.invoke(
		"recipe-from-text",
		{
			body: { text },
		},
	);

	if (error || !data) throw error ?? new Error("Empty response");

	return data as RecipeFromTextResult;
}
