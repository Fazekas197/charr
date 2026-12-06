import "@supabase/functions-js/edge-runtime.d.ts";
import { z } from "npm:zod@3";
import { withSupabase } from "@supabase/server";
import type { CreateRecipeInput } from "../../../shared/types/recipe.ts";

type RecipeFromTextResult = Pick<
	CreateRecipeInput,
	| "title"
	| "servings"
	| "prepTimeInSec"
	| "cookTimeInSec"
	| "ingredients"
	| "instructions"
>;

const UNITS = ["g", "kg", "ml", "l", "tsp", "tbsp", "pcs", "pinch"] as const;

const RecipeFromTextResultSchema: z.ZodType<RecipeFromTextResult> = z.object({
	title: z.string().trim().min(1),
	servings: z.number().int().positive(),
	prepTimeInSec: z.number().positive().nullable(),
	cookTimeInSec: z.number().positive().nullable(),
	ingredients: z.array(
		z.object({
			name: z.string().trim().min(1),
			qty: z.number().nullable(),
			qty_measurement: z.enum(UNITS).nullable(),
		}),
	),
	instructions: z.array(
		z.object({
			step_nr: z.number().int().positive(),
			step_text: z.string(),
		}),
	),
});

export default {
	fetch: withSupabase({ auth: "user" }, async (req) => {
		try {
			const { text } = await req.json();

			if (typeof text !== "string" || text.trim() === "") {
				return Response.json(
					{ error: "Invalid input" },
					{ status: 400 },
				);
			}

			if (text.length > 10_000) {
				return Response.json(
					{ error: "Text too long" },
					{ status: 413 },
				);
			}

			return Response.json(
				{ message: "Text received successfully" },
				{ status: 200 },
			);
		} catch (error) {
			console.error(error);
			return Response.json({ error: "Parse failed" }, { status: 500 });
		}
	}),
};
