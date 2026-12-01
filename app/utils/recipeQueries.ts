import type { QueryData, SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "~~/shared/types/database.types";
import type { CreateRecipeInput } from "#imports";

export const recipesQuery = (
	supabase: SupabaseClient<Database>,
	profileId: string,
) =>
	supabase
		.from("recipes")
		.select(
			`*,
            recipes_tags(tags(id, name)),
            recipes_collections(collections(id, name)),
            recipe_ingredients!recipe_id(
                *,
                linked:recipes!recipe_as_ingredient(id, name)
            ),
            recipe_steps(*),
            recipe_serves_with!primary_recipe(
                serves:recipes!serves_with(id, name)
            )
            `,
		)
		.eq("profile_id", profileId)
		.order("created_at", { ascending: false })
		.order("step_nr", { referencedTable: "recipe_steps" });

type RecipeRow = QueryData<ReturnType<typeof recipesQuery>>[number];

export function toRecipeDetail(r: RecipeRow): RecipeDetail {
	return {
		id: r.id,
		name: r.name ?? "",
		prepTimeInSec: r.prep_time_in_sec ?? 0,
		cookTimeInSec: r.cook_time_in_sec ?? 0,
		initialServings: r.initial_servings ?? 1,
		img_path: r.img_path,
		tags: r.recipes_tags.flatMap((row) =>
			row.tags ? [{ id: row.tags.id, name: row.tags.name ?? "" }] : [],
		),
		collections: r.recipes_collections.flatMap((row) =>
			row.collections
				? [{ id: row.collections.id, name: row.collections.name ?? "" }]
				: [],
		),
		ingredients: r.recipe_ingredients.map((ing) => ({
			id: ing.id,
			name: ing.linked?.name ?? ing.name ?? "",
			qty: ing.qty,
			qty_measurement: ing.qty_measurement ?? "",
			recipe_id: ing.linked?.id,
		})),
		steps: r.recipe_steps.map((step) => ({
			step_nr: step.step_nr,
			text: step.step_text ?? "",
		})),
		serve_with: r.recipe_serves_with.flatMap((row) =>
			row.serves
				? [{ id: row.serves.id, name: row.serves.name ?? "" }]
				: [],
		),
		source: r.source ?? null,
	};
}

export const addRecipeQuery = (
	supabase: SupabaseClient<Database>,
	profileId: string,
	recipe: CreateRecipeInput,
	imgPath?: string,
) =>
	supabase.rpc("fn_add_recipe", {
		p_name: recipe.title,
		p_source: recipe.source,
		p_cook_time_in_sec: recipe.cookTimeInSec as number,
		p_prep_time_in_sec: recipe.prepTimeInSec as number,
		p_initial_servings: recipe.servings,
		p_profile_id: profileId,
		p_img_path: imgPath,
		p_ingredients: recipe.ingredients,
		p_instructions: recipe.instructions,
		p_linked_recipes: recipe.linkedRecipes.map((r) => ({
			...r,
			qty_measurement: r.qty_measurement ?? null,
		})),
		p_serve_with: recipe.serveWith,
		p_collections: recipe.collections,
		p_tags: recipe.tags,
	});

export const updateRecipeQuery = (
	supabase: SupabaseClient<Database>,
	profileId: string,
	recipeId: number,
	recipe: UpdateRecipeInput,
	imgPath: string | null,
) =>
	supabase.rpc("fn_update_recipe", {
		p_recipe_id: recipeId,
		p_name: recipe.title,
		p_source: recipe.source,
		p_cook_time_in_sec: recipe.cookTimeInSec as number,
		p_prep_time_in_sec: recipe.prepTimeInSec as number,
		p_initial_servings: recipe.servings,
		p_profile_id: profileId,
		p_img_path: imgPath as string,
		p_ingredients: recipe.ingredients,
		p_instructions: recipe.instructions,
		p_linked_recipes: recipe.linkedRecipes.map((lr) => ({
			recipe_ingredient_id: lr.recipeIngredientId,
			id: lr.id,
			qty: lr.qty,
			qty_measurement: lr.qty_measurement ?? null,
		})),
		p_serve_with: recipe.serveWith,
		p_collections: recipe.collections,
		p_tags: recipe.tags,
	});

export const deleteRecipeQuery = (
	supabase: SupabaseClient<Database>,
	recipeId: number,
	profileId: string,
) =>
	supabase
		.from("recipes")
		.delete()
		.eq("id", recipeId)
		.eq("profile_id", profileId);
