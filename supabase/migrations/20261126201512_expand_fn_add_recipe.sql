DROP FUNCTION IF EXISTS public.fn_add_recipe(text, integer, integer, integer, uuid, text);

CREATE OR REPLACE FUNCTION public.fn_add_recipe(
    p_name text,
    p_prep_time_in_sec integer,
    p_cook_time_in_sec integer,
    p_initial_servings integer,
    p_profile_id uuid,
    p_source text,
    p_img_path text DEFAULT NULL,
    p_ingredients jsonb DEFAULT '[]'::jsonb,
    p_instructions jsonb DEFAULT '[]'::jsonb,
    p_linked_recipes jsonb DEFAULT '[]'::jsonb,
    p_serve_with bigint[] DEFAULT '{}'::bigint[],
    p_collections jsonb DEFAULT '{"fromExisting": [], "fromAdded": []}'::jsonb,
    p_tags jsonb DEFAULT '{"fromExisting": [], "fromAdded": []}'::jsonb
)
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_recipe_id bigint;
BEGIN
    -- Insert the new recipe into the recipes table
    INSERT INTO public.recipes (
        name,
        prep_time_in_sec,
        cook_time_in_sec,
        initial_servings,
        profile_id,
        source,
        img_path
    )
    VALUES (
        p_name,
        p_prep_time_in_sec,
        p_cook_time_in_sec,
        p_initial_servings,
        p_profile_id,
        p_source,
        p_img_path
    )
    RETURNING id INTO v_recipe_id;

    -- Insert ingredients into the recipe_ingredients table
    INSERT INTO public.recipe_ingredients (
        recipe_id, name, qty, qty_measurement
    )
    SELECT v_recipe_id, x.name, x.qty, x.qty_measurement
    FROM jsonb_to_recordset(COALESCE(p_ingredients, '[]'::jsonb))
        AS x(name text, qty numeric, qty_measurement text);

    -- Insert linked recipes
    INSERT INTO public.recipe_ingredients (
        recipe_id,
        recipe_as_ingredient,
        qty,
        qty_measurement
    )
    SELECT v_recipe_id, x.id, x.qty, x.qty_measurement
    FROM jsonb_to_recordset(COALESCE(p_linked_recipes, '[]'::jsonb))
        AS x(id bigint, qty numeric, qty_measurement text);

    -- Insert steps
    INSERT INTO public.recipe_steps (
        recipe_id,
        step_nr,
        step_text
    )
    SELECT v_recipe_id, x.step_nr, x.step_text
    FROM jsonb_to_recordset(COALESCE(p_instructions, '[]'::jsonb))
        AS x(step_nr smallint, step_text text);

    -- Insert serve with
    INSERT INTO public.recipe_serves_with (
        primary_recipe,
        serves_with
    )
    SELECT v_recipe_id, s_id
    FROM unnest(COALESCE(p_serve_with, '{}'::bigint[])) AS s_id
    ON CONFLICT (primary_recipe, serves_with) DO NOTHING;

    -- Link existing collections
    INSERT INTO public.recipes_collections (
        recipe_id,
        collection_id
    )
    SELECT v_recipe_id, value::bigint
    FROM jsonb_array_elements_text(COALESCE(p_collections->'fromExisting', '[]'::jsonb))
    ON CONFLICT (recipe_id, collection_id) DO NOTHING;

    -- Create new collections (if not already present), then link in a separate statement
    INSERT INTO public.collections (name, profile_id)
    SELECT DISTINCT btrim(value), p_profile_id
    FROM jsonb_array_elements_text(COALESCE(p_collections->'fromAdded', '[]'::jsonb))
    WHERE btrim(value) <> ''
    ON CONFLICT (profile_id, lower(name::text)) DO NOTHING;

    INSERT INTO public.recipes_collections (recipe_id, collection_id)
    SELECT v_recipe_id, c.id
    FROM public.collections c
    JOIN (
        SELECT DISTINCT btrim(value) AS name
        FROM jsonb_array_elements_text(COALESCE(p_collections->'fromAdded', '[]'::jsonb))
        WHERE btrim(value) <> ''
    ) a ON lower(c.name::text) = lower(a.name)
    WHERE c.profile_id = p_profile_id
    ON CONFLICT (recipe_id, collection_id) DO NOTHING;

    -- Link existing tags
    INSERT INTO public.recipes_tags (recipe_id, tag_id)
    SELECT v_recipe_id, value::bigint
    FROM jsonb_array_elements_text(COALESCE(p_tags->'fromExisting', '[]'::jsonb))
    ON CONFLICT (recipe_id, tag_id) DO NOTHING;

    -- Create new tags (if not already present), then link in a separate statement
    INSERT INTO public.tags (name, profile_id)
    SELECT DISTINCT btrim(value), p_profile_id
    FROM jsonb_array_elements_text(COALESCE(p_tags->'fromAdded', '[]'::jsonb))
    WHERE btrim(value) <> ''
    ON CONFLICT (profile_id, lower(name::text)) DO NOTHING;

    INSERT INTO public.recipes_tags (recipe_id, tag_id)
    SELECT v_recipe_id, t.id
    FROM public.tags t
    JOIN (
        SELECT DISTINCT btrim(value) AS name
        FROM jsonb_array_elements_text(COALESCE(p_tags->'fromAdded', '[]'::jsonb))
        WHERE btrim(value) <> ''
    ) a ON lower(t.name::text) = lower(a.name)
    WHERE t.profile_id = p_profile_id
    ON CONFLICT (recipe_id, tag_id) DO NOTHING;

    RETURN v_recipe_id;
END;
$$;