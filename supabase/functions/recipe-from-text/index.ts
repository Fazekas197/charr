import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

console.log("Hello from Functions!");

export default {
	fetch: withSupabase({ auth: "user" }, async (req) => {
		const { text } = await req.json();

		return Response.json({
			message: `Hello ${text}!`,
		});
	}),
};
