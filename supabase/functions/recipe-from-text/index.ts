import "@supabase/functions-js/edge-runtime.d.ts";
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
