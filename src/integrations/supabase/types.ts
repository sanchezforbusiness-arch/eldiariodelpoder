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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      club_applications: {
        Row: {
          about: string | null
          created_at: string
          email: string
          id: string
          name: string
          phone: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          about?: string | null
          created_at?: string
          email: string
          id?: string
          name: string
          phone?: string | null
          role: string
        }
        Update: {
          about?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string | null
          role?: string
        }
        Relationships: []
      }
      correcciones_solicitudes: {
        Row: {
          created_at: string | null
          descripcion: string
          email: string
          id: string
          nombre: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          descripcion: string
          email: string
          id?: string
          nombre: string
          url: string
        }
        Update: {
          created_at?: string | null
          descripcion?: string
          email?: string
          id?: string
          nombre?: string
          url?: string
        }
        Relationships: []
      }
      newsletter_ediciones: {
        Row: {
          contenido: NonNullable<Json>
          created_at: string
          entradilla: string
          fecha: string
          id: string
          imagen_social: string | null
          numero: number
          publicada: boolean
          slug: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contenido: NonNullable<Json>
          created_at?: string
          entradilla: string
          fecha: string
          id?: string
          imagen_social?: string | null
          numero: number
          publicada?: boolean
          slug: string
          titulo: string
          updated_at?: string
        }
        Update: {
          contenido?: NonNullable<Json>
          created_at?: string
          entradilla?: string
          fecha?: string
          id?: string
          imagen_social?: string | null
          numero?: number
          publicada?: boolean
          slug?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      noticias: {
        Row: {
          antetitulo: string | null
          autor: string
          coautor: string | null
          created_at: string | null
          cuerpo: string
          destacada: boolean
          edicion: string
          es_premium: boolean
          etiquetas: string[]
          fecha_actualizacion: string
          fecha_publicacion: string
          fuentes: NonNullable<Json>
          id: string
          imagen_alt: string | null
          imagen_credito: string | null
          imagen_url: string | null
          lugar: string | null
          prioridad: number
          publicada: boolean
          seccion: string
          slug: string
          subtitulo: string
          tiempo_lectura: number | null
          titular: string
        }
        ComputedFields: never
        Insert: {
          antetitulo?: string | null
          autor: string
          coautor?: string | null
          created_at?: string | null
          cuerpo: string
          destacada?: boolean
          edicion?: string
          es_premium?: boolean
          etiquetas?: string[]
          fecha_actualizacion?: string
          fecha_publicacion?: string
          fuentes?: NonNullable<Json>
          id?: string
          imagen_alt?: string | null
          imagen_credito?: string | null
          imagen_url?: string | null
          lugar?: string | null
          prioridad?: number
          publicada?: boolean
          seccion: string
          slug: string
          subtitulo: string
          tiempo_lectura?: number | null
          titular: string
        }
        Update: {
          antetitulo?: string | null
          autor?: string
          coautor?: string | null
          created_at?: string | null
          cuerpo?: string
          destacada?: boolean
          edicion?: string
          es_premium?: boolean
          etiquetas?: string[]
          fecha_actualizacion?: string
          fecha_publicacion?: string
          fuentes?: NonNullable<Json>
          id?: string
          imagen_alt?: string | null
          imagen_credito?: string | null
          imagen_url?: string | null
          lugar?: string | null
          prioridad?: number
          publicada?: boolean
          seccion?: string
          slug?: string
          subtitulo?: string
          tiempo_lectura?: number | null
          titular?: string
        }
        Relationships: []
      }
      noticias_premium: {
        Row: {
          cuerpo: string
          noticia_id: string
        }
        ComputedFields: never
        Insert: {
          cuerpo: string
          noticia_id: string
        }
        Update: {
          cuerpo?: string
          noticia_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "noticias_premium_noticia_id_fkey"
            columns: ["noticia_id"]
            isOneToOne: true
            referencedRelation: "noticias"
            referencedColumns: ["id"]
          },
        ]
      }
      premium_solicitudes: {
        Row: {
          created_at: string | null
          email: string
          id: string
          plan: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          plan?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          plan?: string | null
        }
        Relationships: []
      }
      solicitudes_patrocinio: {
        Row: {
          cargo: string | null
          created_at: string | null
          email: string
          empresa: string
          id: string
          mercados: string[]
          nombre: string
          objetivo: string
          origen: string | null
          pais: string
          presupuesto: string
          web: string | null
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          created_at?: string | null
          email: string
          empresa: string
          id?: string
          mercados?: string[]
          nombre: string
          objetivo: string
          origen?: string | null
          pais: string
          presupuesto: string
          web?: string | null
        }
        Update: {
          cargo?: string | null
          created_at?: string | null
          email?: string
          empresa?: string
          id?: string
          mercados?: string[]
          nombre?: string
          objetivo?: string
          origen?: string | null
          pais?: string
          presupuesto?: string
          web?: string | null
        }
        Relationships: []
      }
      suscripciones: {
        Row: {
          created_at: string | null
          email: string | null
          estado: string
          fin: string | null
          id: string
          inicio: string | null
          plan: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          estado?: string
          fin?: string | null
          id?: string
          inicio?: string | null
          plan?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email?: string | null
          estado?: string
          fin?: string | null
          id?: string
          inicio?: string | null
          plan?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      translations: {
        Row: {
          created_at: string
          id: string
          lang: string
          source_hash: string
          source_text: string
          translated_text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lang: string
          source_hash: string
          source_text: string
          translated_text: string
        }
        Update: {
          created_at?: string
          id?: string
          lang?: string
          source_hash?: string
          source_text?: string
          translated_text?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      tiene_premium_activo: { Args: { _user_id: string }; Returns: boolean }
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
