export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      collections: {
        Row: {
          created_at: string
          id: number
          name: string | null
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          name?: string | null
          profile_id: string
        }
        Update: {
          created_at?: string
          id?: number
          name?: string | null
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "collections_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cook_log_ingredient_changes: {
        Row: {
          cook_log_id: number
          id: number
          ingredient_id: number
          new_qty: number | null
          new_qty_measurement: string | null
        }
        ComputedFields: never
        Insert: {
          cook_log_id: number
          id?: number
          ingredient_id: number
          new_qty?: number | null
          new_qty_measurement?: string | null
        }
        Update: {
          cook_log_id?: number
          id?: number
          ingredient_id?: number
          new_qty?: number | null
          new_qty_measurement?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cook_log_ingredient_changes_cook_log_id_fkey"
            columns: ["cook_log_id"]
            isOneToOne: false
            referencedRelation: "cook_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cook_log_ingredient_changes_ingredient_id_fkey"
            columns: ["ingredient_id"]
            isOneToOne: false
            referencedRelation: "recipe_ingredients"
            referencedColumns: ["id"]
          },
        ]
      }
      cook_log_step_notes: {
        Row: {
          cook_log_id: number
          id: number
          note: string | null
          step_nr: number
        }
        ComputedFields: never
        Insert: {
          cook_log_id: number
          id?: number
          note?: string | null
          step_nr: number
        }
        Update: {
          cook_log_id?: number
          id?: number
          note?: string | null
          step_nr?: number
        }
        Relationships: [
          {
            foreignKeyName: "cook_log_step_notes_cook_log_id_fkey"
            columns: ["cook_log_id"]
            isOneToOne: false
            referencedRelation: "cook_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      cook_logs: {
        Row: {
          cooked_at: string
          created_at: string
          id: number
          profile_id: string
          recipe_id: number
          servings: number | null
        }
        ComputedFields: never
        Insert: {
          cooked_at?: string
          created_at?: string
          id?: number
          profile_id: string
          recipe_id: number
          servings?: number | null
        }
        Update: {
          cooked_at?: string
          created_at?: string
          id?: number
          profile_id?: string
          recipe_id?: number
          servings?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cook_logs_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cook_logs_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          first_name: string | null
          id: string
          last_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_name?: string | null
          id: string
          last_name?: string | null
        }
        Update: {
          created_at?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
        }
        Relationships: []
      }
      recipe_ingredients: {
        Row: {
          created_at: string
          id: number
          name: string | null
          qty: number | null
          qty_measurement: string | null
          recipe_as_ingredient: number | null
          recipe_id: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          name?: string | null
          qty?: number | null
          qty_measurement?: string | null
          recipe_as_ingredient?: number | null
          recipe_id?: number | null
        }
        Update: {
          created_at?: string
          id?: number
          name?: string | null
          qty?: number | null
          qty_measurement?: string | null
          recipe_as_ingredient?: number | null
          recipe_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "recipe_ingredients_recipe_as_ingredient_fkey"
            columns: ["recipe_as_ingredient"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_ingredients_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_serves_with: {
        Row: {
          created_at: string
          primary_recipe: number
          serves_with: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          primary_recipe: number
          serves_with: number
        }
        Update: {
          created_at?: string
          primary_recipe?: number
          serves_with?: number
        }
        Relationships: [
          {
            foreignKeyName: "recipe_serves_with_primary_recipe_fkey"
            columns: ["primary_recipe"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_serves_with_serves_with_fkey"
            columns: ["serves_with"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_steps: {
        Row: {
          created_at: string
          recipe_id: number
          step_nr: number
          step_text: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          recipe_id: number
          step_nr: number
          step_text?: string | null
        }
        Update: {
          created_at?: string
          recipe_id?: number
          step_nr?: number
          step_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recipe_steps_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes: {
        Row: {
          cook_time_in_sec: number | null
          created_at: string
          id: number
          img_path: string | null
          initial_servings: number | null
          name: string | null
          prep_time_in_sec: number | null
          profile_id: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          cook_time_in_sec?: number | null
          created_at?: string
          id?: number
          img_path?: string | null
          initial_servings?: number | null
          name?: string | null
          prep_time_in_sec?: number | null
          profile_id?: string | null
          source?: string | null
        }
        Update: {
          cook_time_in_sec?: number | null
          created_at?: string
          id?: number
          img_path?: string | null
          initial_servings?: number | null
          name?: string | null
          prep_time_in_sec?: number | null
          profile_id?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recipes_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes_collections: {
        Row: {
          collection_id: number
          created_at: string
          recipe_id: number
        }
        ComputedFields: never
        Insert: {
          collection_id: number
          created_at?: string
          recipe_id: number
        }
        Update: {
          collection_id?: number
          created_at?: string
          recipe_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "recipes_collections_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "collections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipes_collections_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes_tags: {
        Row: {
          created_at: string
          recipe_id: number
          tag_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          recipe_id: number
          tag_id: number
        }
        Update: {
          created_at?: string
          recipe_id?: number
          tag_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "recipes_tags_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipes_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      tags: {
        Row: {
          created_at: string
          id: number
          name: string | null
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          name?: string | null
          profile_id: string
        }
        Update: {
          created_at?: string
          id?: number
          name?: string | null
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tags_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      fn_add_recipe: {
        Args: {
          p_collections?: Json
          p_cook_time_in_sec: number
          p_img_path?: string
          p_ingredients?: Json
          p_initial_servings: number
          p_instructions?: Json
          p_linked_recipes?: Json
          p_name: string
          p_prep_time_in_sec: number
          p_profile_id: string
          p_serve_with?: number[]
          p_source: string
          p_tags?: Json
        }
        Returns: number
      }
      fn_update_recipe: {
        Args: {
          p_collections: Json
          p_cook_time_in_sec: number
          p_img_path: string
          p_ingredients: Json
          p_initial_servings: number
          p_instructions: Json
          p_linked_recipes: Json
          p_name: string
          p_prep_time_in_sec: number
          p_profile_id: string
          p_recipe_id: number
          p_serve_with: number[]
          p_source: string
          p_tags: Json
        }
        Returns: number
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
