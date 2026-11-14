// supabase/functions/parse-recipe/index.ts
import { z } from "npm:zod@3";

const corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers":
		"authorization, x-client-info, apikey, content-type",
};

const UNITS = ["g", "kg", "ml", "l", "tsp", "tbsp", "pcs", "pinch"] as const;

const ResultSchema = z.object({
	ingredients: z.array(
		z.object({
			name: z.string(),
			qty: z.number().nullable(),
			qty_measurement: z.enum(UNITS).nullable(),
		}),
	),
	steps: z.array(
		z.object({
			step_nr: z.number().int(),
			step_text: z.string(),
		}),
	),
});

const jsonSchema = {
	name: "recipe",
	strict: true,
	schema: {
		type: "object",
		additionalProperties: false,
		required: ["ingredients", "steps"],
		properties: {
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
			steps: {
				type: "array",
				items: {
					type: "object",
					additionalProperties: false,
					required: ["step_nr", "step_text"],
					properties: {
						step_nr: { type: "integer" },
						step_text: { type: "string" },
					},
				},
			},
		},
	},
};

Deno.serve(async (req) => {
	if (req.method === "OPTIONS") {
		return new Response("ok", { headers: corsHeaders });
	}

	try {
		const { ingredients, instructions } = await req.json();

		if (
			typeof ingredients !== "string" ||
			typeof instructions !== "string"
		) {
			return Response.json(
				{ error: "Invalid input" },
				{ status: 400, headers: corsHeaders },
			);
		}
		if (ingredients.length + instructions.length > 10_000) {
			return Response.json(
				{ error: "Text too long" },
				{ status: 413, headers: corsHeaders },
			);
		}

		const res = await fetch(
			"https://openrouter.ai/api/v1/chat/completions",
			{
				method: "POST",
				headers: {
					Authorization: `Bearer ${Deno.env.get("OPENROUTER_API_KEY")}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					model: "openai/gpt-oss-120b",
					temperature: 0,
					response_format: {
						type: "json_schema",
						json_schema: jsonSchema,
					},
					messages: [
						{
							role: "system",
							content:
								"Parse the recipe text (Romanian or English) into ingredients and steps. Normalize units to the allowed enum. Convert fractions to decimals. Keep ingredient names in the original language. Do not invent items. Number steps starting from 1.",
						},
						{
							role: "user",
							content: `Ingredients:\n${ingredients}\n\nInstructions:\n${instructions}`,
						},
					],
				}),
			},
		);

		if (!res.ok) {
			return Response.json(
				{ error: "Parser unavailable" },
				{ status: 502, headers: corsHeaders },
			);
		}

		const data = await res.json();
		const parsed = ResultSchema.parse(
			JSON.parse(data.choices[0].message.content),
		);

		return Response.json(parsed, { headers: corsHeaders });
	} catch (e) {
		console.error(e);
		return Response.json(
			{ error: "Parse failed" },
			{ status: 500, headers: corsHeaders },
		);
	}
});
