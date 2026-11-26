CREATE OR REPLACE FUNCTION public.fn_add_recipe(
    p_name text,
    p_prep_time_in_sec integer,
    p_cook_time_in_sec integer,
    p_initial_servings integer,
    p_profile_id uuid,
    p_source text
)
RETURNS bigint
LANGUAGE plpgsql    
AS $$
DECLARE
    v_recipe_id bigint;
BEGIN
    -- Insert the new recipe into the recipes table
    INSERT INTO public.recipes(name, prep_time_in_sec, cook_time_in_sec, initial_servings, profile_id, source)
    VALUES (p_name, p_prep_time_in_sec, p_cook_time_in_sec, p_initial_servings, p_profile_id, p_source)
    RETURNING id INTO v_recipe_id;

    RETURN v_recipe_id;
END;
$$;