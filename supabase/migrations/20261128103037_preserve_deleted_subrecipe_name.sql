CREATE OR REPLACE FUNCTION public.preserve_deleted_subrecipe_name()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.recipe_ingredients
  SET name = OLD.name
  WHERE recipe_as_ingredient = OLD.id
    AND name IS NULL;

  RETURN OLD;
END;
$$;

DROP TRIGGER IF EXISTS before_delete_recipe_preserve_name ON public.recipes;

CREATE TRIGGER before_delete_recipe_preserve_name
BEFORE DELETE ON public.recipes
FOR EACH ROW
EXECUTE FUNCTION public.preserve_deleted_subrecipe_name();