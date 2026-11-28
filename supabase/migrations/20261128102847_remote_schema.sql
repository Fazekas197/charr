REVOKE ALL ON SEQUENCE "public"."collections_id_seq" FROM "anon";

REVOKE ALL ON SEQUENCE "public"."cook_log_ingredient_changes_id_seq" FROM "anon";

REVOKE ALL ON SEQUENCE "public"."cook_log_step_notes_id_seq" FROM "anon";

REVOKE ALL ON SEQUENCE "public"."cook_logs_id_seq" FROM "anon";

REVOKE ALL ON SEQUENCE "public"."recipe_ingredients_id_seq" FROM "anon";

REVOKE ALL ON SEQUENCE "public"."recipes_id_seq" FROM "anon";

REVOKE ALL ON SEQUENCE "public"."tags_id_seq" FROM "anon";

REVOKE ALL ON TABLE "public"."collections" FROM "anon";

REVOKE ALL ON TABLE "public"."cook_log_ingredient_changes" FROM "anon";

REVOKE ALL ON TABLE "public"."cook_log_step_notes" FROM "anon";

REVOKE ALL ON TABLE "public"."cook_logs" FROM "anon";

REVOKE ALL ON TABLE "public"."profiles" FROM "anon";

REVOKE ALL ON TABLE "public"."recipe_ingredients" FROM "anon";

REVOKE ALL ON TABLE "public"."recipe_serves_with" FROM "anon";

REVOKE ALL ON TABLE "public"."recipe_steps" FROM "anon";

REVOKE ALL ON TABLE "public"."recipes" FROM "anon";

REVOKE ALL ON TABLE "public"."recipes_collections" FROM "anon";

REVOKE ALL ON TABLE "public"."recipes_tags" FROM "anon";

REVOKE ALL ON TABLE "public"."tags" FROM "anon";

DROP POLICY "dev: allow read" ON "public"."collections";

DROP POLICY "dev: allow read" ON "public"."recipe_ingredients";

DROP POLICY "dev: allow read" ON "public"."recipe_serves_with";

DROP POLICY "dev: allow read" ON "public"."recipe_steps";

DROP POLICY "dev: allow read" ON "public"."recipes";

DROP POLICY "dev: allow read" ON "public"."recipes_collections";

DROP POLICY "dev: allow read" ON "public"."recipes_tags";

DROP POLICY "dev: allow read" ON "public"."tags";

ALTER TABLE "public"."recipe_ingredients"
  DROP CONSTRAINT "recipe_ingredients_recipe_as_ingredient_fkey";

ALTER TABLE "public"."recipes_tags"
  DROP CONSTRAINT "recipes_tags_recipe_id_fkey";

ALTER TABLE "public"."recipe_ingredients"
  ADD CONSTRAINT "recipe_ingredients_recipe_as_ingredient_fkey" FOREIGN KEY (recipe_as_ingredient) REFERENCES public.recipes(id) ON UPDATE CASCADE ON DELETE SET NULL;

ALTER TABLE "public"."recipes_tags"
  ADD CONSTRAINT "recipes_tags_recipe_id_fkey" FOREIGN KEY (recipe_id) REFERENCES public.recipes(id) ON UPDATE CASCADE ON DELETE CASCADE;

CREATE INDEX idx_collections_profile_id ON public.collections USING btree (profile_id);

CREATE INDEX idx_cook_log_ingredient_changes_cook_log ON public.cook_log_ingredient_changes USING btree (cook_log_id);

CREATE INDEX idx_cook_log_ingredient_changes_ingredient ON public.cook_log_ingredient_changes USING btree (ingredient_id);

CREATE INDEX idx_cook_log_step_notes_cook_log ON public.cook_log_step_notes USING btree (cook_log_id);

CREATE INDEX idx_cook_logs_profile_id ON public.cook_logs USING btree (profile_id);

CREATE INDEX idx_cook_logs_recipe_id ON public.cook_logs USING btree (recipe_id);

CREATE INDEX idx_recipe_ingredients_as_ingredient ON public.recipe_ingredients USING btree (recipe_as_ingredient);

CREATE INDEX idx_recipe_ingredients_recipe_id ON public.recipe_ingredients USING btree (recipe_id);

CREATE INDEX idx_recipe_serves_with_primary ON public.recipe_serves_with USING btree (primary_recipe);

CREATE INDEX idx_recipe_serves_with_serves ON public.recipe_serves_with USING btree (serves_with);

CREATE INDEX idx_recipe_steps_recipe_id ON public.recipe_steps USING btree (recipe_id);

CREATE INDEX idx_recipes_collections_collection ON public.recipes_collections USING btree (collection_id);

CREATE INDEX idx_recipes_collections_recipe ON public.recipes_collections USING btree (recipe_id);

CREATE INDEX idx_recipes_profile_id ON public.recipes USING btree (profile_id);

CREATE INDEX idx_recipes_tags_recipe ON public.recipes_tags USING btree (recipe_id);

CREATE INDEX idx_recipes_tags_tag ON public.recipes_tags USING btree (tag_id);

CREATE INDEX idx_tags_profile_id ON public.tags USING btree (profile_id);

CREATE POLICY "collections_owner_policy" ON "public"."collections"
  FOR ALL
  TO "authenticated"
  USING ((profile_id = ( SELECT auth.uid() AS uid)))
  WITH CHECK ((profile_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "cook_log_ingredient_changes_owner_policy" ON "public"."cook_log_ingredient_changes"
  FOR ALL
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.cook_logs cl
     JOIN public.recipe_ingredients ri ON (((ri.id = cook_log_ingredient_changes.ingredient_id) AND (ri.recipe_id = cl.recipe_id))))
  WHERE ((cl.id = cook_log_ingredient_changes.cook_log_id) AND (cl.profile_id = ( SELECT auth.uid() AS uid))))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM (public.cook_logs cl
     JOIN public.recipe_ingredients ri ON (((ri.id = cook_log_ingredient_changes.ingredient_id) AND (ri.recipe_id = cl.recipe_id))))
  WHERE ((cl.id = cook_log_ingredient_changes.cook_log_id) AND (cl.profile_id = ( SELECT auth.uid() AS uid))))));

CREATE POLICY "cook_log_step_notes_owner_policy" ON "public"."cook_log_step_notes"
  FOR ALL
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.cook_logs cl
  WHERE ((cl.id = cook_log_step_notes.cook_log_id) AND (cl.profile_id = ( SELECT auth.uid() AS uid))))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM public.cook_logs cl
  WHERE ((cl.id = cook_log_step_notes.cook_log_id) AND (cl.profile_id = ( SELECT auth.uid() AS uid))))));

CREATE POLICY "cook_logs_owner_policy" ON "public"."cook_logs"
  FOR ALL
  TO "authenticated"
  USING (((profile_id = ( SELECT auth.uid() AS uid)) AND (EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = cook_logs.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid)))))))
  WITH CHECK (((profile_id = ( SELECT auth.uid() AS uid)) AND (EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = cook_logs.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid)))))));

CREATE POLICY "profiles_owner_policy" ON "public"."profiles"
  FOR ALL
  TO "authenticated"
  USING ((id = ( SELECT auth.uid() AS uid)))
  WITH CHECK ((id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "recipe_ingredients_owner_policy" ON "public"."recipe_ingredients"
  FOR ALL
  TO "authenticated"
  USING (((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipe_ingredients.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid))))) AND ((recipe_as_ingredient IS NULL) OR (EXISTS ( SELECT 1
   FROM public.recipes r2
  WHERE ((r2.id = recipe_ingredients.recipe_as_ingredient) AND (r2.profile_id = ( SELECT auth.uid() AS uid))))))))
  WITH CHECK (((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipe_ingredients.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid))))) AND ((recipe_as_ingredient IS NULL) OR (EXISTS ( SELECT 1
   FROM public.recipes r2
  WHERE ((r2.id = recipe_ingredients.recipe_as_ingredient) AND (r2.profile_id = ( SELECT auth.uid() AS uid))))))));

CREATE POLICY "recipe_serves_with_owner_policy" ON "public"."recipe_serves_with"
  FOR ALL
  TO "authenticated"
  USING (((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipe_serves_with.primary_recipe) AND (r.profile_id = ( SELECT auth.uid() AS uid))))) AND (EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipe_serves_with.serves_with) AND (r.profile_id = ( SELECT auth.uid() AS uid)))))))
  WITH CHECK (((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipe_serves_with.primary_recipe) AND (r.profile_id = ( SELECT auth.uid() AS uid))))) AND (EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipe_serves_with.serves_with) AND (r.profile_id = ( SELECT auth.uid() AS uid)))))));

CREATE POLICY "recipe_steps_owner_policy" ON "public"."recipe_steps"
  FOR ALL
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipe_steps.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid))))))
  WITH CHECK ((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipe_steps.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid))))));

CREATE POLICY "recipes_owner_policy" ON "public"."recipes"
  FOR ALL
  TO "authenticated"
  USING ((profile_id = ( SELECT auth.uid() AS uid)))
  WITH CHECK ((profile_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "recipes_collections_owner_policy" ON "public"."recipes_collections"
  FOR ALL
  TO "authenticated"
  USING (((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipes_collections.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid))))) AND (EXISTS ( SELECT 1
   FROM public.collections c
  WHERE ((c.id = recipes_collections.collection_id) AND (c.profile_id = ( SELECT auth.uid() AS uid)))))))
  WITH CHECK (((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipes_collections.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid))))) AND (EXISTS ( SELECT 1
   FROM public.collections c
  WHERE ((c.id = recipes_collections.collection_id) AND (c.profile_id = ( SELECT auth.uid() AS uid)))))));

CREATE POLICY "recipes_tags_owner_policy" ON "public"."recipes_tags"
  FOR ALL
  TO "authenticated"
  USING (((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipes_tags.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid))))) AND (EXISTS ( SELECT 1
   FROM public.tags t
  WHERE ((t.id = recipes_tags.tag_id) AND (t.profile_id = ( SELECT auth.uid() AS uid)))))))
  WITH CHECK (((EXISTS ( SELECT 1
   FROM public.recipes r
  WHERE ((r.id = recipes_tags.recipe_id) AND (r.profile_id = ( SELECT auth.uid() AS uid))))) AND (EXISTS ( SELECT 1
   FROM public.tags t
  WHERE ((t.id = recipes_tags.tag_id) AND (t.profile_id = ( SELECT auth.uid() AS uid)))))));

CREATE POLICY "tags_owner_policy" ON "public"."tags"
  FOR ALL
  TO "authenticated"
  USING ((profile_id = ( SELECT auth.uid() AS uid)))
  WITH CHECK ((profile_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "recipe_images_no_delete" ON "storage"."objects"
  AS RESTRICTIVE
  FOR DELETE
  TO PUBLIC
  USING ((bucket_id <> 'recipe_images'::text));

CREATE POLICY "recipe_images_read_own_folder" ON "storage"."objects"
  FOR SELECT
  TO "authenticated"
  USING (((bucket_id = 'recipe_images'::text) AND ((storage.foldername(name))[1] = ( SELECT (auth.uid())::text AS uid))));

CREATE POLICY "recipe_images_restrict_own_folder" ON "storage"."objects"
  AS RESTRICTIVE
  FOR ALL
  TO PUBLIC
  USING (((bucket_id <> 'recipe_images'::text) OR ((( SELECT auth.uid() AS uid) IS NOT NULL) AND ((storage.foldername(name))[1] = ( SELECT (auth.uid())::text AS uid)))))
  WITH CHECK (((bucket_id <> 'recipe_images'::text) OR ((( SELECT auth.uid() AS uid) IS NOT NULL) AND ((storage.foldername(name))[1] = ( SELECT (auth.uid())::text AS uid)))));

CREATE POLICY "recipe_images_update_own_folder" ON "storage"."objects"
  FOR UPDATE
  TO "authenticated"
  USING (((bucket_id = 'recipe_images'::text) AND ((storage.foldername(name))[1] = ( SELECT (auth.uid())::text AS uid))))
  WITH CHECK (((bucket_id = 'recipe_images'::text) AND ((storage.foldername(name))[1] = ( SELECT (auth.uid())::text AS uid))));

CREATE POLICY "recipe_images_upload_own_folder" ON "storage"."objects"
  FOR INSERT
  TO "authenticated"
  WITH CHECK (((bucket_id = 'recipe_images'::text) AND ((storage.foldername(name))[1] = ( SELECT (auth.uid())::text AS uid))));

REVOKE ALL ON SEQUENCE "public"."collections_id_seq" FROM "authenticated";

GRANT SELECT, USAGE ON SEQUENCE "public"."collections_id_seq" TO "authenticated";

REVOKE ALL ON SEQUENCE "public"."cook_log_ingredient_changes_id_seq" FROM "authenticated";

GRANT SELECT, USAGE ON SEQUENCE "public"."cook_log_ingredient_changes_id_seq" TO "authenticated";

REVOKE ALL ON SEQUENCE "public"."cook_log_step_notes_id_seq" FROM "authenticated";

GRANT SELECT, USAGE ON SEQUENCE "public"."cook_log_step_notes_id_seq" TO "authenticated";

REVOKE ALL ON SEQUENCE "public"."cook_logs_id_seq" FROM "authenticated";

GRANT SELECT, USAGE ON SEQUENCE "public"."cook_logs_id_seq" TO "authenticated";

REVOKE ALL ON SEQUENCE "public"."recipe_ingredients_id_seq" FROM "authenticated";

GRANT SELECT, USAGE ON SEQUENCE "public"."recipe_ingredients_id_seq" TO "authenticated";

REVOKE ALL ON SEQUENCE "public"."recipes_id_seq" FROM "authenticated";

GRANT SELECT, USAGE ON SEQUENCE "public"."recipes_id_seq" TO "authenticated";

REVOKE ALL ON SEQUENCE "public"."tags_id_seq" FROM "authenticated";

GRANT SELECT, USAGE ON SEQUENCE "public"."tags_id_seq" TO "authenticated";

REVOKE ALL ON TABLE "public"."collections" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."collections" TO "authenticated";

REVOKE ALL ON TABLE "public"."cook_log_ingredient_changes" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."cook_log_ingredient_changes" TO "authenticated";

REVOKE ALL ON TABLE "public"."cook_log_step_notes" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."cook_log_step_notes" TO "authenticated";

REVOKE ALL ON TABLE "public"."cook_logs" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."cook_logs" TO "authenticated";

REVOKE ALL ON TABLE "public"."profiles" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."profiles" TO "authenticated";

REVOKE ALL ON TABLE "public"."recipe_ingredients" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."recipe_ingredients" TO "authenticated";

REVOKE ALL ON TABLE "public"."recipe_serves_with" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."recipe_serves_with" TO "authenticated";

REVOKE ALL ON TABLE "public"."recipe_steps" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."recipe_steps" TO "authenticated";

REVOKE ALL ON TABLE "public"."recipes" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."recipes" TO "authenticated";

REVOKE ALL ON TABLE "public"."recipes_collections" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."recipes_collections" TO "authenticated";

REVOKE ALL ON TABLE "public"."recipes_tags" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."recipes_tags" TO "authenticated";

REVOKE ALL ON TABLE "public"."tags" FROM "authenticated";

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE "public"."tags" TO "authenticated";

