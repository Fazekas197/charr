import type { Tables } from "./database.types";

export type RecipeDetail = {
	id: number;
	title: string;
	prepTimeInSec: number;
	cookTimeInSec: number;
	initialServings: number;
	tags: string[];
	collections: string[];
	ingredients: {
		name: string;
		qty: number | null;
		qty_measurement: number | null;
		recipe_id?: number;
	}[];
	instructions: { order_nr: number; text: string }[];
	serve_with: { id: number; name: string }[];
};
