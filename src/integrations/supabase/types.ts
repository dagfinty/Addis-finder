export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      business_crowd_sizes: {
        Row: {
          business_id: string | null
          id: string
          size: Database["public"]["Enums"]["crowd_size"]
        }
        Insert: {
          business_id?: string | null
          id?: string
          size: Database["public"]["Enums"]["crowd_size"]
        }
        Update: {
          business_id?: string | null
          id?: string
          size?: Database["public"]["Enums"]["crowd_size"]
        }
        Relationships: [
          {
            foreignKeyName: "business_crowd_sizes_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      business_photos: {
        Row: {
          business_id: string | null
          caption: string | null
          created_at: string | null
          id: string
          uploaded_by: string | null
          url: string
        }
        Insert: {
          business_id?: string | null
          caption?: string | null
          created_at?: string | null
          id?: string
          uploaded_by?: string | null
          url: string
        }
        Update: {
          business_id?: string | null
          caption?: string | null
          created_at?: string | null
          id?: string
          uploaded_by?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_photos_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_photos_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      business_social_media: {
        Row: {
          business_id: string | null
          created_at: string | null
          id: string
          platform: Database["public"]["Enums"]["social_media_platform"]
          url: string
        }
        Insert: {
          business_id?: string | null
          created_at?: string | null
          id?: string
          platform: Database["public"]["Enums"]["social_media_platform"]
          url: string
        }
        Update: {
          business_id?: string | null
          created_at?: string | null
          id?: string
          platform?: Database["public"]["Enums"]["social_media_platform"]
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_social_media_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      business_vibe_tags: {
        Row: {
          business_id: string | null
          id: string
          tag: Database["public"]["Enums"]["vibe_tag"]
        }
        Insert: {
          business_id?: string | null
          id?: string
          tag: Database["public"]["Enums"]["vibe_tag"]
        }
        Update: {
          business_id?: string | null
          id?: string
          tag?: Database["public"]["Enums"]["vibe_tag"]
        }
        Relationships: [
          {
            foreignKeyName: "business_vibe_tags_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      businesses: {
        Row: {
          address: string
          created_at: string | null
          created_by: string | null
          description: string | null
          established_year: number | null
          estimated_spend_max: number | null
          estimated_spend_min: number | null
          has_website: boolean | null
          id: string
          latitude: number | null
          longitude: number | null
          marketing_budget_max: number
          marketing_budget_min: number
          name: string
          neighborhood: Database["public"]["Enums"]["neighborhood"]
          phone_number: string | null
          type: Database["public"]["Enums"]["business_type"]
          updated_at: string | null
          website_url: string | null
        }
        Insert: {
          address: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          established_year?: number | null
          estimated_spend_max?: number | null
          estimated_spend_min?: number | null
          has_website?: boolean | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          marketing_budget_max?: number
          marketing_budget_min?: number
          name: string
          neighborhood: Database["public"]["Enums"]["neighborhood"]
          phone_number?: string | null
          type: Database["public"]["Enums"]["business_type"]
          updated_at?: string | null
          website_url?: string | null
        }
        Update: {
          address?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          established_year?: number | null
          estimated_spend_max?: number | null
          estimated_spend_min?: number | null
          has_website?: boolean | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          marketing_budget_max?: number
          marketing_budget_min?: number
          name?: string
          neighborhood?: Database["public"]["Enums"]["neighborhood"]
          phone_number?: string | null
          type?: Database["public"]["Enums"]["business_type"]
          updated_at?: string | null
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "businesses_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_usage: {
        Row: {
          businesses_viewed: number | null
          date: string
          id: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          businesses_viewed?: number | null
          date?: string
          id?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          businesses_viewed?: number | null
          date?: string
          id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      payment_submissions: {
        Row: {
          amount: number
          id: string
          notes: string | null
          payment_method: string
          reviewed_at: string | null
          reviewed_by: string | null
          screenshot_url: string | null
          status: string
          submitted_at: string
          transaction_id: string
          user_email: string
          user_id: string
        }
        Insert: {
          amount: number
          id?: string
          notes?: string | null
          payment_method: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          screenshot_url?: string | null
          status?: string
          submitted_at?: string
          transaction_id: string
          user_email: string
          user_id: string
        }
        Update: {
          amount?: number
          id?: string
          notes?: string | null
          payment_method?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          screenshot_url?: string | null
          status?: string
          submitted_at?: string
          transaction_id?: string
          user_email?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string | null
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: []
      }
      review_photos: {
        Row: {
          created_at: string | null
          id: string
          review_id: string | null
          url: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          review_id?: string | null
          url: string
        }
        Update: {
          created_at?: string | null
          id?: string
          review_id?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "review_photos_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          business_id: string | null
          comment: string | null
          created_at: string | null
          id: string
          rating: number
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          business_id?: string | null
          comment?: string | null
          created_at?: string | null
          id?: string
          rating: number
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          business_id?: string | null
          comment?: string | null
          created_at?: string | null
          id?: string
          rating?: number
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          stripe_customer_id: string | null
          subscribed: boolean
          subscription_end: string | null
          subscription_tier: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          stripe_customer_id?: string | null
          subscribed?: boolean
          subscription_end?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          stripe_customer_id?: string | null
          subscribed?: boolean
          subscription_end?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          id: string
          role: string
          user_id: string
        }
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role?: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_user_subscription_tier: {
        Args: { user_uuid?: string }
        Returns: string
      }
      increment_business_view: {
        Args: { user_uuid: string }
        Returns: undefined
      }
      is_admin: {
        Args: { user_uuid?: string }
        Returns: boolean
      }
    }
    Enums: {
      business_type:
        | "restaurant"
        | "cafe"
        | "retail"
        | "salon"
        | "barbershop"
        | "tailor"
        | "bakery"
        | "grocery"
        | "electronics"
        | "clothing"
        | "jewelry"
        | "art"
        | "furniture"
        | "mall"
        | "park"
        | "lounge"
        | "other"
      crowd_size: "solo" | "couples" | "small-groups" | "large-groups" | "any"
      neighborhood:
        | "bole"
        | "kirkos"
        | "arada"
        | "yeka"
        | "gulele"
        | "lideta"
        | "kolfe-keranio"
        | "nifas-silk-lafto"
        | "akaki-kaliti"
        | "addis-ketema"
      social_media_platform: "facebook" | "instagram" | "twitter" | "linkedin"
      vibe_tag:
        | "romantic"
        | "family-friendly"
        | "energetic"
        | "quiet"
        | "trendy"
        | "traditional"
        | "artistic"
        | "outdoor"
        | "cozy"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      business_type: [
        "restaurant",
        "cafe",
        "retail",
        "salon",
        "barbershop",
        "tailor",
        "bakery",
        "grocery",
        "electronics",
        "clothing",
        "jewelry",
        "art",
        "furniture",
        "mall",
        "park",
        "lounge",
        "other",
      ],
      crowd_size: ["solo", "couples", "small-groups", "large-groups", "any"],
      neighborhood: [
        "bole",
        "kirkos",
        "arada",
        "yeka",
        "gulele",
        "lideta",
        "kolfe-keranio",
        "nifas-silk-lafto",
        "akaki-kaliti",
        "addis-ketema",
      ],
      social_media_platform: ["facebook", "instagram", "twitter", "linkedin"],
      vibe_tag: [
        "romantic",
        "family-friendly",
        "energetic",
        "quiet",
        "trendy",
        "traditional",
        "artistic",
        "outdoor",
        "cozy",
      ],
    },
  },
} as const
