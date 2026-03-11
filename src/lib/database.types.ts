export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      pages: {
        Row: {
          id: string;
          slug: string;
          title: string;
          content: string | null;
          status: 'draft' | 'published';
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['pages']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['pages']['Insert']>;
      };
      seo_metadata: {
        Row: {
          id: string;
          page_id: string;
          title: string | null;
          description: string | null;
          canonical: string | null;
          og_title: string | null;
          og_description: string | null;
          og_image: string | null;
          noindex: boolean;
          schema_json: Json | null;
        };
        Insert: Omit<Database['public']['Tables']['seo_metadata']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['seo_metadata']['Insert']>;
      };
      navigation: {
        Row: {
          id: string;
          label: string;
          url: string;
          order: number;
          location: 'header' | 'footer' | 'both';
          parent_id: string | null;
        };
        Insert: Omit<Database['public']['Tables']['navigation']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['navigation']['Insert']>;
      };
      faqs: {
        Row: {
          id: string;
          question: string;
          answer: string;
          order: number;
          category: string | null;
          published: boolean;
        };
        Insert: Omit<Database['public']['Tables']['faqs']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['faqs']['Insert']>;
      };
      testimonials: {
        Row: {
          id: string;
          name: string;
          quote: string;
          role: string | null;
          organization: string | null;
          image_url: string | null;
          order: number;
          published: boolean;
        };
        Insert: Omit<Database['public']['Tables']['testimonials']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['testimonials']['Insert']>;
      };
      resources: {
        Row: {
          id: string;
          title: string;
          slug: string;
          content: string;
          excerpt: string | null;
          category: string | null;
          published_at: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['resources']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['resources']['Insert']>;
      };
      workshops: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          date: string | null;
          location: string | null;
          signup_url: string | null;
          capacity: number | null;
          published: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['workshops']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['workshops']['Insert']>;
      };
      form_submissions: {
        Row: {
          id: string;
          type: 'contact' | 'training' | 'newsletter' | 'workshop';
          name: string | null;
          email: string;
          phone: string | null;
          data: Json;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['form_submissions']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['form_submissions']['Insert']>;
      };
      site_settings: {
        Row: { key: string; value: string };
        Insert: Database['public']['Tables']['site_settings']['Row'];
        Update: Partial<Database['public']['Tables']['site_settings']['Row']>;
      };
    };
  };
}
