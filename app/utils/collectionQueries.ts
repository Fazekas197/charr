import type { QueryData, SupabaseClient } from "@supabase/supabase-js";
import type { Collection } from "~~/shared/types/collection";
import type { Database } from "~~/shared/types/database.types";

export const collectionQuery = (
	supabase: SupabaseClient<Database>,
	profileId: string,
) =>
	supabase
		.from("collections")
		.select("id, name, recipes_collections(created_at, recipes(img_path))")
		.eq("profile_id", profileId)
		.order("name")
		.order("created_at", {
			referencedTable: "recipes_collections",
			ascending: true,
		});

type CollectionRow = QueryData<ReturnType<typeof collectionQuery>>[number];

export function toCollection(r: CollectionRow): Collection {
	const links = r.recipes_collections;

	return {
		id: r.id,
		name: r.name ?? "",
		recipeCount: links.length,
		imgPath:
			links.find((l) => l.recipes?.img_path)?.recipes?.img_path ??
			"collectionCover.png",
	};
}

export const deleteCollectionQuery = (
	supabase: SupabaseClient<Database>,
	collectionId: number,
	profileId: string,
) =>
	supabase
		.from("collections")
		.delete()
		.eq("id", collectionId)
		.eq("profile_id", profileId);
