import type { Collection } from "./collection.ts";
import type { Tag } from "./tags.ts";

export type RecipeDetail = {
	id: number;
	name: string;
	prepTimeInSec: number;
	cookTimeInSec: number;
	initialServings: number;
	img_path: string | null;
	tags: Tag[];
	collections: Pick<Collection, "id" | "name">[];
	ingredients: {
		id: number;
		name: string;
		qty: number | null;
		qty_measurement: string | null;
		recipe_id?: number;
	}[];
	steps: { step_nr: number; text: string }[];
	serve_with: { id: number; name: string }[];
	source: string | null;
};

export type CreateRecipeInput = {
	title: string;
	servings: number;
	prepTimeInSec: number | null;
	cookTimeInSec: number | null;
	source: string;
	photo: File | null;
	ingredients: {
		name: string;
		qty: number | null;
		qty_measurement: string | null;
	}[];
	instructions: { step_nr: number; step_text: string }[];
	linkedRecipes: {
		id: number;
		name: string;
		qty: number | null;
		qty_measurement: string | undefined;
	}[];
	serveWith: number[];
	collections: {
		fromExisting: number[];
		fromAdded: string[];
	};
	tags: {
		fromExisting: number[];
		fromAdded: string[];
	};
};

export type UpdateRecipeInput = Omit<
	CreateRecipeInput,
	"ingredients" | "linkedRecipes"
> & {
	img_path: string | null;
	ingredients: (CreateRecipeInput["ingredients"][number] & {
		id: number | null;
	})[];
	linkedRecipes: (CreateRecipeInput["linkedRecipes"][number] & {
		recipeIngredientId: number | null;
	})[];
};

export type RecipeFromTextResult = Pick<
	CreateRecipeInput,
	| "title"
	| "servings"
	| "prepTimeInSec"
	| "cookTimeInSec"
	| "ingredients"
	| "instructions"
>;
