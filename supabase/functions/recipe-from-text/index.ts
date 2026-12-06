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

const responseJsonSchema = {
	name: "recipe",
	strict: true,
	schema: {
		type: "object",
		additionalProperties: false,
		required: [
			"cookTimeInSec",
			"prepTimeInSec",
			"servings",
			"title",
			"ingredients",
			"instructions",
		],
		properties: {
			title: {
				type: "string",
			},
			servings: {
				type: "integer",
				minimum: 1,
			},
			prepTimeInSec: {
				type: ["number", "null"],
				exclusiveMinimum: 0,
			},
			cookTimeInSec: {
				type: ["number", "null"],
				exclusiveMinimum: 0,
			},
			ingredients: {
				type: "array",
				items: {
					type: "object",
					additionalProperties: false,
					required: ["name", "qty", "qty_measurement"],
					properties: {
						name: { type: "string" },
						qty: { type: ["number", "null"] },
						qty_measurement: {
							type: ["string", "null"],
							enum: [...UNITS, null],
						},
					},
				},
			},
			instructions: {
				type: "array",
				items: {
					type: "object",
					additionalProperties: false,
					required: ["step_nr", "step_text"],
					properties: {
						step_nr: { type: "integer", minimum: 1 },
						step_text: { type: "string" },
					},
				},
			},
		},
	},
};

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
