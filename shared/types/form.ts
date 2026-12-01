export type CreateFormState = {
	title: string;
	ingredients: string;
	linkedRecipes: {
		id: number;
		name: string;
		qty: number | null;
		qty_measurement: string | undefined;
	}[];
	instructions: string;
	serveWith: {
		id: number;
		name: string;
	}[];
	servings: number | null;
	prepTimeInSec: number | null;
	cookTimeInSec: number | null;
	collections: {
		fromExisting: number[];
		fromAdded: string[];
	};
	tags: {
		fromExisting: number[];
		fromAdded: string[];
	};
	source: string | null;
	photoFile: File | null;
};

export type EditFormState = Omit<
	CreateFormState,
	"ingredients" | "instructions" | "linkedRecipes"
> & {
	ingredients: RecipeDetail["ingredients"];
	instructions: RecipeDetail["steps"];
	linkedRecipes: (CreateFormState["linkedRecipes"][number] & {
		recipeIngredientId?: number;
	})[];
	img_path: string | null;
};
