import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "~~/shared/types/database.types";

const RECIPE_BUCKET = "recipe_images";

export async function uploadRecipePhoto(
	supabase: SupabaseClient<Database>,
	profileId: string,
	file: File,
): Promise<string> {
	const nameExt = file.name.includes(".")
		? file.name.split(".").pop()?.toLowerCase()
		: undefined;
	const mimeExt = file.type.split("/")[1]?.toLowerCase();
	const ext = nameExt || mimeExt || "jpg";
	const objectPath = `${profileId}/${crypto.randomUUID()}.${ext}`;

	const { data, error } = await supabase.storage
		.from(RECIPE_BUCKET)
		.upload(objectPath, file, {
			contentType: file.type || undefined,
			upsert: false,
		});

	if (error) throw error;
	return `${RECIPE_BUCKET}/${data.path}`;
}

export async function deleteRecipePhoto(
	supabase: SupabaseClient<Database>,
	imgPath: string,
): Promise<void> {
	const prefix = `${RECIPE_BUCKET}/`;
	const objectPath = imgPath.startsWith(prefix)
		? imgPath.slice(prefix.length)
		: imgPath;

	const { error } = await supabase.storage
		.from(RECIPE_BUCKET)
		.remove([objectPath]);

	if (error) throw error;
}
