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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      artist_applications: {
        Row: {
          artist_name: string
          bio: string | null
          created_at: string
          id: string
          payment_link: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          sample_url: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          artist_name: string
          bio?: string | null
          created_at?: string
          id?: string
          payment_link?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sample_url?: string | null
          status?: string
          user_id: string
        }
        Update: {
          artist_name?: string
          bio?: string | null
          created_at?: string
          id?: string
          payment_link?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sample_url?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      artist_earnings: {
        Row: {
          artist_id: string
          artist_share: number
          created_at: string
          currency: string
          gross_amount: number
          id: string
          paid_at: string | null
          platform_fee: number
          status: string
          subscription_id: string | null
        }
        ComputedFields: never
        Insert: {
          artist_id: string
          artist_share: number
          created_at?: string
          currency?: string
          gross_amount: number
          id?: string
          paid_at?: string | null
          platform_fee: number
          status?: string
          subscription_id?: string | null
        }
        Update: {
          artist_id?: string
          artist_share?: number
          created_at?: string
          currency?: string
          gross_amount?: number
          id?: string
          paid_at?: string | null
          platform_fee?: number
          status?: string
          subscription_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "artist_earnings_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "artist_earnings_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "artist_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      artist_subscriptions: {
        Row: {
          amount_paid: number
          artist_id: string
          created_at: string
          currency: string
          expires_at: string
          id: string
          payment_reference: string | null
          profile_id: string
          starts_at: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paid: number
          artist_id: string
          created_at?: string
          currency?: string
          expires_at?: string
          id?: string
          payment_reference?: string | null
          profile_id: string
          starts_at?: string
          status?: string
          user_id: string
        }
        Update: {
          amount_paid?: number
          artist_id?: string
          created_at?: string
          currency?: string
          expires_at?: string
          id?: string
          payment_reference?: string | null
          profile_id?: string
          starts_at?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "artist_subscriptions_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "artist_subscriptions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      artists: {
        Row: {
          artist_name: string
          avatar_url: string | null
          bio: string | null
          created_at: string
          currency: string
          id: string
          is_active: boolean
          is_verified: boolean
          payment_link: string | null
          profile_id: string | null
          subscription_price: number
          total_earnings: number
          total_subscribers: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          artist_name: string
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          currency?: string
          id?: string
          is_active?: boolean
          is_verified?: boolean
          payment_link?: string | null
          profile_id?: string | null
          subscription_price?: number
          total_earnings?: number
          total_subscribers?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          artist_name?: string
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          currency?: string
          id?: string
          is_active?: boolean
          is_verified?: boolean
          payment_link?: string | null
          profile_id?: string | null
          subscription_price?: number
          total_earnings?: number
          total_subscribers?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "artists_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ateliers: {
        Row: {
          accent: string
          assigned_count: number
          avatar_decoration: string
          capacity: number
          created_at: string
          cursor: string
          description: string
          font_family: string
          house: string
          id: string
          is_active: boolean
          mood: string
          name: string
          name_decoration: string
          page_effect: string
          slug: string
          sort_order: number
          swatch: string
          tagline: string
          theme: string
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent?: string
          assigned_count?: number
          avatar_decoration?: string
          capacity?: number
          created_at?: string
          cursor?: string
          description?: string
          font_family?: string
          house?: string
          id?: string
          is_active?: boolean
          mood?: string
          name: string
          name_decoration?: string
          page_effect?: string
          slug: string
          sort_order?: number
          swatch?: string
          tagline?: string
          theme?: string
          tier?: string
          updated_at?: string
        }
        Update: {
          accent?: string
          assigned_count?: number
          avatar_decoration?: string
          capacity?: number
          created_at?: string
          cursor?: string
          description?: string
          font_family?: string
          house?: string
          id?: string
          is_active?: boolean
          mood?: string
          name?: string
          name_decoration?: string
          page_effect?: string
          slug?: string
          sort_order?: number
          swatch?: string
          tagline?: string
          theme?: string
          tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      badges: {
        Row: {
          color: string
          created_at: string
          description: string | null
          display_name: string
          icon: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          display_name: string
          icon: string
          id?: string
          name: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          display_name?: string
          icon?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      bans: {
        Row: {
          ban_type: string
          banned_at: string
          banned_by: string | null
          expires_at: string | null
          id: string
          is_active: boolean
          reason: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          ban_type: string
          banned_at?: string
          banned_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          reason?: string | null
          value: string
        }
        Update: {
          ban_type?: string
          banned_at?: string
          banned_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          reason?: string | null
          value?: string
        }
        Relationships: []
      }
      battle_votes: {
        Row: {
          battle_id: string
          created_at: string
          id: string
          voted_for: string
          voter_identifier: string
        }
        ComputedFields: never
        Insert: {
          battle_id: string
          created_at?: string
          id?: string
          voted_for: string
          voter_identifier: string
        }
        Update: {
          battle_id?: string
          created_at?: string
          id?: string
          voted_for?: string
          voter_identifier?: string
        }
        Relationships: [
          {
            foreignKeyName: "battle_votes_battle_id_fkey"
            columns: ["battle_id"]
            isOneToOne: false
            referencedRelation: "profile_battles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "battle_votes_voted_for_fkey"
            columns: ["voted_for"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      copyright_confirmations: {
        Row: {
          confirmed_at: string
          file_name: string | null
          id: string
          ip_address: string | null
          music_url: string
          profile_id: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string
          file_name?: string | null
          id?: string
          ip_address?: string | null
          music_url: string
          profile_id?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          confirmed_at?: string
          file_name?: string | null
          id?: string
          ip_address?: string | null
          music_url?: string
          profile_id?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "copyright_confirmations_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      copyright_takedowns: {
        Row: {
          claimant_email: string
          claimant_name: string
          created_at: string
          description: string | null
          id: string
          music_url: string
          original_work_url: string | null
          profile_id: string | null
          report_id: string | null
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          claimant_email: string
          claimant_name: string
          created_at?: string
          description?: string | null
          id?: string
          music_url: string
          original_work_url?: string | null
          profile_id?: string | null
          report_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Update: {
          claimant_email?: string
          claimant_name?: string
          created_at?: string
          description?: string | null
          id?: string
          music_url?: string
          original_work_url?: string | null
          profile_id?: string | null
          report_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "copyright_takedowns_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copyright_takedowns_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "reports"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_codes: {
        Row: {
          applicable_tiers: string[]
          code: string
          created_at: string
          created_by: string | null
          currency: string
          discount_type: string
          discount_value: number
          expires_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          updated_at: string
          used_count: number
        }
        ComputedFields: never
        Insert: {
          applicable_tiers?: string[]
          code: string
          created_at?: string
          created_by?: string | null
          currency?: string
          discount_type?: string
          discount_value?: number
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          updated_at?: string
          used_count?: number
        }
        Update: {
          applicable_tiers?: string[]
          code?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          discount_type?: string
          discount_value?: number
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          updated_at?: string
          used_count?: number
        }
        Relationships: []
      }
      discount_redemptions: {
        Row: {
          discount_code_id: string
          discounted_price: number
          id: string
          original_price: number
          redeemed_at: string
          tier_upgraded_to: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          discount_code_id: string
          discounted_price: number
          id?: string
          original_price: number
          redeemed_at?: string
          tier_upgraded_to: string
          user_id: string
        }
        Update: {
          discount_code_id?: string
          discounted_price?: number
          id?: string
          original_price?: number
          redeemed_at?: string
          tier_upgraded_to?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "discount_redemptions_discount_code_id_fkey"
            columns: ["discount_code_id"]
            isOneToOne: false
            referencedRelation: "discount_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      enquiries: {
        Row: {
          category: string
          created_at: string
          id: string
          message: string
          organisation: string | null
          profile_id: string
          sender_email: string
          sender_name: string
          status: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          message: string
          organisation?: string | null
          profile_id: string
          sender_email: string
          sender_name: string
          status?: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          message?: string
          organisation?: string | null
          profile_id?: string
          sender_email?: string
          sender_name?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "enquiries_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      guestbook_entries: {
        Row: {
          author_name: string
          author_user_id: string | null
          created_at: string
          id: string
          message: string
          profile_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          author_user_id?: string | null
          created_at?: string
          id?: string
          message: string
          profile_id: string
          status?: string
        }
        Update: {
          author_name?: string
          author_user_id?: string | null
          created_at?: string
          id?: string
          message?: string
          profile_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "guestbook_entries_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_pages: {
        Row: {
          content: string
          id: string
          last_updated_by: string | null
          page_key: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string
          id?: string
          last_updated_by?: string | null
          page_key: string
          title: string
          updated_at?: string | null
        }
        Update: {
          content?: string
          id?: string
          last_updated_by?: string | null
          page_key?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      link_clicks: {
        Row: {
          clicked_at: string
          id: string
          link_id: string
          referrer: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          id?: string
          link_id: string
          referrer?: string | null
          user_agent?: string | null
        }
        Update: {
          clicked_at?: string
          id?: string
          link_id?: string
          referrer?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "link_clicks_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "social_links"
            referencedColumns: ["id"]
          },
        ]
      }
      membership_applications: {
        Row: {
          created_at: string
          email: string
          founding_interest: boolean
          full_name: string
          id: string
          instagram_handle: string | null
          location: string | null
          occupation: string | null
          portfolio_url: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          why_join: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          founding_interest?: boolean
          full_name: string
          id?: string
          instagram_handle?: string | null
          location?: string | null
          occupation?: string | null
          portfolio_url?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          why_join: string
        }
        Update: {
          created_at?: string
          email?: string
          founding_interest?: boolean
          full_name?: string
          id?: string
          instagram_handle?: string | null
          location?: string | null
          occupation?: string | null
          portfolio_url?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          why_join?: string
        }
        Relationships: []
      }
      moderator_actions: {
        Row: {
          action_type: string
          created_at: string
          details: Json | null
          id: string
          moderator_id: string
          reason: string | null
          target_profile_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          details?: Json | null
          id?: string
          moderator_id: string
          reason?: string | null
          target_profile_id: string
        }
        Update: {
          action_type?: string
          created_at?: string
          details?: Json | null
          id?: string
          moderator_id?: string
          reason?: string | null
          target_profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "moderator_actions_target_profile_id_fkey"
            columns: ["target_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      music_library: {
        Row: {
          artist: string | null
          artist_id: string | null
          created_at: string
          duration_seconds: number | null
          genre: string | null
          id: string
          is_free: boolean
          is_public: boolean
          name: string
          uploaded_by: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          artist?: string | null
          artist_id?: string | null
          created_at?: string
          duration_seconds?: number | null
          genre?: string | null
          id?: string
          is_free?: boolean
          is_public?: boolean
          name: string
          uploaded_by?: string | null
          url: string
        }
        Update: {
          artist?: string | null
          artist_id?: string | null
          created_at?: string
          duration_seconds?: number | null
          genre?: string | null
          id?: string
          is_free?: boolean
          is_public?: boolean
          name?: string
          uploaded_by?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "music_library_artist_id_fkey"
            columns: ["artist_id"]
            isOneToOne: false
            referencedRelation: "artists"
            referencedColumns: ["id"]
          },
        ]
      }
      order_notifications: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          notification_type: string
          order_id: string
          seller_profile_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          notification_type?: string
          order_id: string
          seller_profile_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          notification_type?: string
          order_id?: string
          seller_profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_notifications_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_notifications_seller_profile_id_fkey"
            columns: ["seller_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          amount: number
          buyer_email: string
          buyer_name: string | null
          created_at: string
          currency: string
          id: string
          notes: string | null
          payment_intent_id: string | null
          product_id: string | null
          product_name: string | null
          seller_name: string | null
          seller_profile_id: string | null
          shipping_address: Json | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          buyer_email: string
          buyer_name?: string | null
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          payment_intent_id?: string | null
          product_id?: string | null
          product_name?: string | null
          seller_name?: string | null
          seller_profile_id?: string | null
          shipping_address?: Json | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          buyer_email?: string
          buyer_name?: string | null
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          payment_intent_id?: string | null
          product_id?: string | null
          product_name?: string | null
          seller_name?: string | null
          seller_profile_id?: string | null
          shipping_address?: Json | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_seller_profile_id_fkey"
            columns: ["seller_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_notifications: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          message: string
          notification_type: string
          sent_by: string | null
          target_audience: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          message: string
          notification_type?: string
          sent_by?: string | null
          target_audience?: string
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          message?: string
          notification_type?: string
          sent_by?: string | null
          target_audience?: string
          title?: string
        }
        Relationships: []
      }
      product_images: {
        Row: {
          created_at: string
          display_order: number
          id: string
          image_url: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          image_url: string
          product_id: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_payment_links: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          payment_label: string
          payment_type: string
          payment_url: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          payment_label: string
          payment_type: string
          payment_url: string
          product_id: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          payment_label?: string
          payment_type?: string
          payment_url?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_payment_links_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          created_at: string
          currency: string
          description: string | null
          display_order: number
          file_url: string | null
          id: string
          image_url: string | null
          is_active: boolean
          is_featured: boolean
          name: string
          price: number
          product_type: string
          profile_id: string
          stock_quantity: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          description?: string | null
          display_order?: number
          file_url?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          name: string
          price?: number
          product_type?: string
          profile_id: string
          stock_quantity?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string
          description?: string | null
          display_order?: number
          file_url?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          name?: string
          price?: number
          product_type?: string
          profile_id?: string
          stock_quantity?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_badges: {
        Row: {
          awarded_at: string
          awarded_by: string | null
          badge_id: string
          id: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          awarded_at?: string
          awarded_by?: string | null
          badge_id: string
          id?: string
          profile_id: string
        }
        Update: {
          awarded_at?: string
          awarded_by?: string | null
          badge_id?: string
          id?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_badges_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_battles: {
        Row: {
          created_at: string
          ends_at: string
          id: string
          profile_a_id: string
          profile_b_id: string
          status: string
          votes_a: number
          votes_b: number
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at?: string
          id?: string
          profile_a_id: string
          profile_b_id: string
          status?: string
          votes_a?: number
          votes_b?: number
          winner_id?: string | null
        }
        Update: {
          created_at?: string
          ends_at?: string
          id?: string
          profile_a_id?: string
          profile_b_id?: string
          status?: string
          votes_a?: number
          votes_b?: number
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_battles_profile_a_id_fkey"
            columns: ["profile_a_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_battles_profile_b_id_fkey"
            columns: ["profile_b_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_battles_winner_id_fkey"
            columns: ["winner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_templates: {
        Row: {
          avatar_decoration: string | null
          bio_font_color: string | null
          created_at: string
          creator_name: string | null
          custom_font_url: string | null
          custom_gradient: string | null
          description: string | null
          font_color: string | null
          font_family: string | null
          id: string
          image_background_url: string | null
          is_public: boolean | null
          link_card_style: string | null
          music_url: string | null
          name: string
          name_decoration: string | null
          page_effect: string | null
          profile_id: string
          theme: string
          updated_at: string
          use_video_audio: boolean | null
          uses_count: number | null
          video_background_url: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_decoration?: string | null
          bio_font_color?: string | null
          created_at?: string
          creator_name?: string | null
          custom_font_url?: string | null
          custom_gradient?: string | null
          description?: string | null
          font_color?: string | null
          font_family?: string | null
          id?: string
          image_background_url?: string | null
          is_public?: boolean | null
          link_card_style?: string | null
          music_url?: string | null
          name: string
          name_decoration?: string | null
          page_effect?: string | null
          profile_id: string
          theme?: string
          updated_at?: string
          use_video_audio?: boolean | null
          uses_count?: number | null
          video_background_url?: string | null
        }
        Update: {
          avatar_decoration?: string | null
          bio_font_color?: string | null
          created_at?: string
          creator_name?: string | null
          custom_font_url?: string | null
          custom_gradient?: string | null
          description?: string | null
          font_color?: string | null
          font_family?: string | null
          id?: string
          image_background_url?: string | null
          is_public?: boolean | null
          link_card_style?: string | null
          music_url?: string | null
          name?: string
          name_decoration?: string | null
          page_effect?: string | null
          profile_id?: string
          theme?: string
          updated_at?: string
          use_video_audio?: boolean | null
          uses_count?: number | null
          video_background_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_templates_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_views: {
        Row: {
          id: string
          profile_id: string
          referrer: string | null
          user_agent: string | null
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          profile_id: string
          referrer?: string | null
          user_agent?: string | null
          viewed_at?: string
        }
        Update: {
          id?: string
          profile_id?: string
          referrer?: string | null
          user_agent?: string | null
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_views_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          allow_search_indexing: boolean
          avatar_decoration: string | null
          avatar_url: string | null
          battle_losses: number | null
          battle_rating: number | null
          battle_wins: number | null
          bio: string | null
          bio_font_color: string | null
          created_at: string
          current_atelier_id: string | null
          custom_cursor: string | null
          custom_font_url: string | null
          custom_gradient: string | null
          display_name: string
          enquiries_enabled: boolean
          enquiries_note: string | null
          font_color: string | null
          font_family: string | null
          greeting_enabled: boolean | null
          greeting_message: string | null
          hide_view_counts: boolean
          id: string
          image_background_url: string | null
          invite_only: boolean
          is_suspended: boolean | null
          is_template_public: boolean | null
          link_card_style: string | null
          linked_artist_id: string | null
          music_url: string | null
          name_decoration: string | null
          onboarding_completed: boolean | null
          page_effect: string | null
          preview_token: string
          shop_accent_color: string | null
          shop_banner_url: string | null
          shop_description: string | null
          shop_layout: string | null
          show_featured_first: boolean | null
          show_product_count: boolean | null
          suspended_at: string | null
          suspended_by: string | null
          suspension_reason: string | null
          theme: Database["public"]["Enums"]["link_theme"]
          tier: Database["public"]["Enums"]["user_tier"]
          updated_at: string
          use_video_audio: boolean | null
          user_id: string
          user_type: string | null
          username: string | null
          video_background_url: string | null
        }
        ComputedFields: never
        Insert: {
          allow_search_indexing?: boolean
          avatar_decoration?: string | null
          avatar_url?: string | null
          battle_losses?: number | null
          battle_rating?: number | null
          battle_wins?: number | null
          bio?: string | null
          bio_font_color?: string | null
          created_at?: string
          current_atelier_id?: string | null
          custom_cursor?: string | null
          custom_font_url?: string | null
          custom_gradient?: string | null
          display_name?: string
          enquiries_enabled?: boolean
          enquiries_note?: string | null
          font_color?: string | null
          font_family?: string | null
          greeting_enabled?: boolean | null
          greeting_message?: string | null
          hide_view_counts?: boolean
          id?: string
          image_background_url?: string | null
          invite_only?: boolean
          is_suspended?: boolean | null
          is_template_public?: boolean | null
          link_card_style?: string | null
          linked_artist_id?: string | null
          music_url?: string | null
          name_decoration?: string | null
          onboarding_completed?: boolean | null
          page_effect?: string | null
          preview_token?: string
          shop_accent_color?: string | null
          shop_banner_url?: string | null
          shop_description?: string | null
          shop_layout?: string | null
          show_featured_first?: boolean | null
          show_product_count?: boolean | null
          suspended_at?: string | null
          suspended_by?: string | null
          suspension_reason?: string | null
          theme?: Database["public"]["Enums"]["link_theme"]
          tier?: Database["public"]["Enums"]["user_tier"]
          updated_at?: string
          use_video_audio?: boolean | null
          user_id: string
          user_type?: string | null
          username?: string | null
          video_background_url?: string | null
        }
        Update: {
          allow_search_indexing?: boolean
          avatar_decoration?: string | null
          avatar_url?: string | null
          battle_losses?: number | null
          battle_rating?: number | null
          battle_wins?: number | null
          bio?: string | null
          bio_font_color?: string | null
          created_at?: string
          current_atelier_id?: string | null
          custom_cursor?: string | null
          custom_font_url?: string | null
          custom_gradient?: string | null
          display_name?: string
          enquiries_enabled?: boolean
          enquiries_note?: string | null
          font_color?: string | null
          font_family?: string | null
          greeting_enabled?: boolean | null
          greeting_message?: string | null
          hide_view_counts?: boolean
          id?: string
          image_background_url?: string | null
          invite_only?: boolean
          is_suspended?: boolean | null
          is_template_public?: boolean | null
          link_card_style?: string | null
          linked_artist_id?: string | null
          music_url?: string | null
          name_decoration?: string | null
          onboarding_completed?: boolean | null
          page_effect?: string | null
          preview_token?: string
          shop_accent_color?: string | null
          shop_banner_url?: string | null
          shop_description?: string | null
          shop_layout?: string | null
          show_featured_first?: boolean | null
          show_product_count?: boolean | null
          suspended_at?: string | null
          suspended_by?: string | null
          suspension_reason?: string | null
          theme?: Database["public"]["Enums"]["link_theme"]
          tier?: Database["public"]["Enums"]["user_tier"]
          updated_at?: string
          use_video_audio?: boolean | null
          user_id?: string
          user_type?: string | null
          username?: string | null
          video_background_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_current_atelier_id_fkey"
            columns: ["current_atelier_id"]
            isOneToOne: false
            referencedRelation: "ateliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_linked_artist_id_fkey"
            columns: ["linked_artist_id"]
            isOneToOne: false
            referencedRelation: "artists"
            referencedColumns: ["id"]
          },
        ]
      }
      reports: {
        Row: {
          created_at: string
          description: string | null
          id: string
          profile_id: string
          reason: string
          reporter_email: string
          resolution_notes: string | null
          resolved_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          profile_id: string
          reason: string
          reporter_email: string
          resolution_notes?: string | null
          resolved_at?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          profile_id?: string
          reason?: string
          reporter_email?: string
          resolution_notes?: string | null
          resolved_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      social_links: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          label: string | null
          platform: string
          profile_id: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          label?: string | null
          platform: string
          profile_id: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          label?: string | null
          platform?: string
          profile_id?: string
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_links_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tier_upgrade_requests: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          notes: string | null
          payment_method: string
          payment_reference: string
          requested_tier: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          payment_method: string
          payment_reference: string
          requested_tier: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          payment_method?: string
          payment_reference?: string
          requested_tier?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_notification_reads: {
        Row: {
          id: string
          notification_id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          notification_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          id?: string
          notification_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_notification_reads_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "platform_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_preview_profile: {
        Args: { p_token?: string; p_username: string }
        Returns: boolean
      }
      finalize_ended_battles: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      founding_seats_remaining: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_my_battle_vote: {
        Args: { p_battle_id: string; p_voter_identifier: string }
        Returns: string
      }
      get_role_level: { Args: { _user_id: string }; Returns: number }
      has_artist_role: { Args: { _user_id: string }; Returns: boolean }
      has_artist_subscription: {
        Args: { _artist_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin_or_owner: { Args: { _user_id: string }; Returns: boolean }
      is_membership_approved: { Args: { _email: string }; Returns: boolean }
      is_moderator_or_owner: { Args: { _user_id: string }; Returns: boolean }
      is_owner: { Args: { _user_id: string }; Returns: boolean }
      is_profile_owner: { Args: { profile_id: string }; Returns: boolean }
      prepare_account_deletion: {
        Args: { _user_id: string }
        Returns: undefined
      }
      preview_profile_page: {
        Args: { p_token?: string; p_username: string }
        Returns: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          label: string | null
          platform: string
          profile_id: string
          updated_at: string
          url: string
        }[]
        SetofOptions: {
          from: "*"
          to: "social_links"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      read_profile_page: {
        Args: { p_token?: string; p_username: string }
        Returns: Json
      }
    }
    Enums: {
      app_role:
        | "owner"
        | "moderator"
        | "platform_moderator"
        | "admin"
        | "artist"
      link_theme:
        | "void"
        | "minimalist"
        | "neon"
        | "gradient"
        | "cyberpunk"
        | "pastel"
        | "ocean"
        | "sunset"
        | "forest"
        | "retro"
        | "vaporwave"
        | "aurora"
        | "midnight"
        | "sakura"
        | "neon_city"
        | "marble"
        | "lavender"
        | "ember"
        | "obsidian"
        | "ivory"
        | "champagne"
      user_tier: "free" | "premium" | "premium_plus" | "owner"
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
    Enums: {
      app_role: ["owner", "moderator", "platform_moderator", "admin", "artist"],
      link_theme: [
        "void",
        "minimalist",
        "neon",
        "gradient",
        "cyberpunk",
        "pastel",
        "ocean",
        "sunset",
        "forest",
        "retro",
        "vaporwave",
        "aurora",
        "midnight",
        "sakura",
        "neon_city",
        "marble",
        "lavender",
        "ember",
        "obsidian",
        "ivory",
        "champagne",
      ],
      user_tier: ["free", "premium", "premium_plus", "owner"],
    },
  },
} as const
