import type { QueryData, SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "~~/shared/types/database.types";

export const tagQuery = (
	supabase: SupabaseClient<Database>,
	profileId: string,
) =>
	supabase
		.from("tags")
		.select("id, name")
		.eq("profile_id", profileId)
		.order("name");

type TagRow = QueryData<ReturnType<typeof tagQuery>>[number];

export function toTag(r: TagRow): Tag {
	return { id: r.id, name: r.name ?? "" };
}
