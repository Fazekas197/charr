import type { Collection } from "./collection";

export type RecipeDetail = {
	id: number;
	name: string;
	prepTimeInSec: number;
	cookTimeInSec: number;
	initialServings: number;
	img_path: string | null;
	tags: string[];
	collections: Pick<Collection, "id" | "name">[];
	ingredients: {
		name: string;
		qty: number | null;
		qty_measurement: string | null;
		recipe_id?: number;
	}[];
	steps: { step_nr: number; text: string }[];
	serve_with: { id: number; name: string }[];
};
