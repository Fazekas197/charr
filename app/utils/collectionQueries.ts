import type { QueryData, SupabaseClient } from "@supabase/supabase-js";
import type { Collection } from "~~/shared/types/collection";
import type { Database } from "~~/shared/types/database.types";

export const collectionQuery = (
	supabase: SupabaseClient<Database>,
	profileId: string,
) =>
	supabase
		.from("collections")
		.select(
			`
        id, name, recipes_collections(count)
    `,
		)
		.eq("profile_id", profileId)
		.order("name");

type CollectionRow = QueryData<ReturnType<typeof collectionQuery>>[number];

export function toCollection(r: CollectionRow): Collection {
	return {
		id: r.id,
		name: r.name ?? "",
		recipeCount: r.recipes_collections[0]?.count ?? 0,
	};
}
