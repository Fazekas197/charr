
CREATE OR REPLACE FUNCTION public.fn_update_recipe(
    p_recipe_id bigint,
    p_name text,
    p_source text,
    p_cook_time_in_sec integer,
    p_prep_time_in_sec integer,
    p_initial_servings integer,
    p_profile_id uuid,
    p_img_path text,
    p_ingredients jsonb,
    p_instructions jsonb,
    p_linked_recipes jsonb,
    p_serve_with bigint[],
    p_collections jsonb,
    p_tags jsonb
)
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_recipe_id bigint;
BEGIN

    -- =====================================================
    -- 1. Update recipe
    -- =====================================================

    IF auth.uid() IS DISTINCT FROM p_profile_id THEN
        RAISE EXCEPTION 'Unauthorized';
    END IF;

    UPDATE public.recipes
    SET
        name = p_name,
        source = p_source,
        cook_time_in_sec = p_cook_time_in_sec,
        prep_time_in_sec = p_prep_time_in_sec,
        initial_servings = p_initial_servings,
        img_path = p_img_path
    WHERE id = p_recipe_id
      AND profile_id = p_profile_id
    RETURNING id INTO v_recipe_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Recipe not found or access denied';
    END IF;


    -- =====================================================
    -- 2. Update regular ingredients
    -- =====================================================

    -- Validate existing ingredient IDs.
    IF EXISTS (
        SELECT 1
        FROM jsonb_to_recordset(
            COALESCE(p_ingredients, '[]'::jsonb)
        ) AS x(id bigint)
        WHERE x.id IS NOT NULL
          AND NOT EXISTS (
              SELECT 1
              FROM public.recipe_ingredients ri
              WHERE ri.id = x.id
                AND ri.recipe_id = v_recipe_id
                AND ri.recipe_as_ingredient IS NULL
          )
    ) THEN
        RAISE EXCEPTION 'Invalid ingredient ID';
    END IF;

    -- Update existing ingredients.
    UPDATE public.recipe_ingredients ri
    SET
        name = x.name,
        qty = x.qty,
        qty_measurement = x.qty_measurement
    FROM jsonb_to_recordset(
        COALESCE(p_ingredients, '[]'::jsonb)
    ) AS x(
        id bigint,
        name text,
        qty numeric,
        qty_measurement text
    )
    WHERE ri.id = x.id
      AND ri.recipe_id = v_recipe_id
      AND ri.recipe_as_ingredient IS NULL
      AND x.id IS NOT NULL;

    -- Delete removed ingredients.
    -- This happens BEFORE inserting new ingredients.
    DELETE FROM public.recipe_ingredients ri
    WHERE ri.recipe_id = v_recipe_id
      AND ri.recipe_as_ingredient IS NULL
      AND NOT EXISTS (
          SELECT 1
          FROM jsonb_to_recordset(
              COALESCE(p_ingredients, '[]'::jsonb)
          ) AS x(id bigint)
          WHERE x.id = ri.id
      );

    -- Insert new ingredients.
    INSERT INTO public.recipe_ingredients (
        recipe_id,
        name,
        qty,
        qty_measurement
    )
    SELECT
        v_recipe_id,
        x.name,
        x.qty,
        x.qty_measurement
    FROM jsonb_to_recordset(
        COALESCE(p_ingredients, '[]'::jsonb)
    ) AS x(
        id bigint,
        name text,
        qty numeric,
        qty_measurement text
    )
    WHERE x.id IS NULL;


    -- =====================================================
    -- 3. Update linked recipe associations
    -- =====================================================

    -- Validate existing association IDs.
    IF EXISTS (
        SELECT 1
        FROM jsonb_to_recordset(
            COALESCE(p_linked_recipes, '[]'::jsonb)
        ) AS x(
            recipe_ingredient_id bigint,
            id bigint
        )
        WHERE x.id IS NULL
           OR (
               x.recipe_ingredient_id IS NOT NULL
               AND NOT EXISTS (
                   SELECT 1
                   FROM public.recipe_ingredients ri
                   WHERE ri.id = x.recipe_ingredient_id
                     AND ri.recipe_id = v_recipe_id
                     AND ri.recipe_as_ingredient IS NOT NULL
               )
           )
    ) THEN
        RAISE EXCEPTION 'Invalid linked recipe association';
    END IF;

    -- Update existing linked recipe associations.
    UPDATE public.recipe_ingredients ri
    SET
        recipe_as_ingredient = x.id,
        qty = x.qty,
        qty_measurement = x.qty_measurement
    FROM jsonb_to_recordset(
        COALESCE(p_linked_recipes, '[]'::jsonb)
    ) AS x(
        recipe_ingredient_id bigint,
        id bigint,
        qty numeric,
        qty_measurement text
    )
    WHERE ri.id = x.recipe_ingredient_id
      AND ri.recipe_id = v_recipe_id
      AND x.recipe_ingredient_id IS NOT NULL;

    -- Delete removed linked recipe associations.
    -- This also happens BEFORE inserting new associations.
    DELETE FROM public.recipe_ingredients ri
    WHERE ri.recipe_id = v_recipe_id
      AND ri.recipe_as_ingredient IS NOT NULL
      AND NOT EXISTS (
          SELECT 1
          FROM jsonb_to_recordset(
              COALESCE(p_linked_recipes, '[]'::jsonb)
          ) AS x(recipe_ingredient_id bigint)
          WHERE x.recipe_ingredient_id = ri.id
      );

    -- Insert new linked recipe associations.
    INSERT INTO public.recipe_ingredients (
        recipe_id,
        recipe_as_ingredient,
        qty,
        qty_measurement
    )
    SELECT
        v_recipe_id,
        x.id,
        x.qty,
        x.qty_measurement
    FROM jsonb_to_recordset(
        COALESCE(p_linked_recipes, '[]'::jsonb)
    ) AS x(
        recipe_ingredient_id bigint,
        id bigint,
        qty numeric,
        qty_measurement text
    )
    WHERE x.recipe_ingredient_id IS NULL;


    -- =====================================================
    -- 4. Update recipe steps
    -- =====================================================

    DELETE FROM public.recipe_steps
    WHERE recipe_id = v_recipe_id;

    INSERT INTO public.recipe_steps (
        recipe_id,
        step_nr,
        step_text
    )
    SELECT
        v_recipe_id,
        x.step_nr,
        x.step_text
    FROM jsonb_to_recordset(
        COALESCE(p_instructions, '[]'::jsonb)
    ) AS x(
        step_nr smallint,
        step_text text
    );


    -- =====================================================
    -- 5. Update serve with
    -- =====================================================

    DELETE FROM public.recipe_serves_with
    WHERE primary_recipe = v_recipe_id;

    INSERT INTO public.recipe_serves_with (
        primary_recipe,
        serves_with
    )
    SELECT DISTINCT
        v_recipe_id,
        s_id
    FROM unnest(
        COALESCE(p_serve_with, '{}'::bigint[])
    ) AS s_id
    ON CONFLICT (primary_recipe, serves_with) DO NOTHING;


    -- =====================================================
    -- 6. Update tags
    -- =====================================================

    DELETE FROM public.recipes_tags
    WHERE recipe_id = v_recipe_id;

    -- Link existing tags.
    INSERT INTO public.recipes_tags (
        recipe_id,
        tag_id
    )
    SELECT
        v_recipe_id,
        t.id
    FROM public.tags t
    JOIN jsonb_array_elements_text(
        COALESCE(p_tags->'fromExisting', '[]'::jsonb)
    ) AS x(value)
        ON t.id = x.value::bigint
    WHERE t.profile_id = p_profile_id
    ON CONFLICT (recipe_id, tag_id) DO NOTHING;

    -- Create new tags.
    INSERT INTO public.tags (
        name,
        profile_id
    )
    SELECT DISTINCT
        btrim(value),
        p_profile_id
    FROM jsonb_array_elements_text(
        COALESCE(p_tags->'fromAdded', '[]'::jsonb)
    )
    WHERE btrim(value) <> ''
    ON CONFLICT (profile_id, lower(name::text)) DO NOTHING;

    -- Link new tags.
    INSERT INTO public.recipes_tags (
        recipe_id,
        tag_id
    )
    SELECT
        v_recipe_id,
        t.id
    FROM public.tags t
    JOIN (
        SELECT DISTINCT btrim(value) AS name
        FROM jsonb_array_elements_text(
            COALESCE(p_tags->'fromAdded', '[]'::jsonb)
        )
        WHERE btrim(value) <> ''
    ) added
        ON lower(t.name::text) = lower(added.name)
    WHERE t.profile_id = p_profile_id
    ON CONFLICT (recipe_id, tag_id) DO NOTHING;


    -- =====================================================
    -- 7. Update collections
    -- =====================================================

    DELETE FROM public.recipes_collections
    WHERE recipe_id = v_recipe_id;

    -- Link existing collections.
    INSERT INTO public.recipes_collections (
        recipe_id,
        collection_id
    )
    SELECT
        v_recipe_id,
        c.id
    FROM public.collections c
    JOIN jsonb_array_elements_text(
        COALESCE(p_collections->'fromExisting', '[]'::jsonb)
    ) AS x(value)
        ON c.id = x.value::bigint
    WHERE c.profile_id = p_profile_id
    ON CONFLICT (recipe_id, collection_id) DO NOTHING;

    -- Create new collections.
    INSERT INTO public.collections (
        name,
        profile_id
    )
    SELECT DISTINCT
        btrim(value),
        p_profile_id
    FROM jsonb_array_elements_text(
        COALESCE(p_collections->'fromAdded', '[]'::jsonb)
    )
    WHERE btrim(value) <> ''
    ON CONFLICT (profile_id, lower(name::text)) DO NOTHING;

    -- Link new collections.
    INSERT INTO public.recipes_collections (
        recipe_id,
        collection_id
    )
    SELECT
        v_recipe_id,
        c.id
    FROM public.collections c
    JOIN (
        SELECT DISTINCT btrim(value) AS name
        FROM jsonb_array_elements_text(
            COALESCE(p_collections->'fromAdded', '[]'::jsonb)
        )
        WHERE btrim(value) <> ''
    ) added
        ON lower(c.name::text) = lower(added.name)
    WHERE c.profile_id = p_profile_id
    ON CONFLICT (recipe_id, collection_id) DO NOTHING;


    RETURN v_recipe_id;

END;
$$;


-- =========================================================
-- 8. Function permissions
-- =========================================================

REVOKE ALL ON FUNCTION public.fn_update_recipe(
    bigint,
    text,
    text,
    integer,
    integer,
    integer,
    uuid,
    text,
    jsonb,
    jsonb,
    jsonb,
    bigint[],
    jsonb,
    jsonb
) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.fn_update_recipe(
    bigint,
    text,
    text,
    integer,
    integer,
    integer,
    uuid,
    text,
    jsonb,
    jsonb,
    jsonb,
    bigint[],
    jsonb,
    jsonb
) TO authenticated;
