export type SiteStatus = "NO_SITE" | "HAS_SITE" | "NEEDS_VERIFICATION";
export type LeadScoreBucket = "alta" | "media" | "baixa";
export type CrmStatus =
  | "novo"
  | "contato_realizado"
  | "respondeu"
  | "interessado"
  | "proposta_enviada"
  | "cliente"
  | "sem_interesse";
export type StatusFiltro = "sem_site" | "com_site" | "todos";

export type ProfileRow = {
  id: string;
  nome: string;
  email: string | null;
  whatsapp_message_template: string;
  default_quantidade: 10 | 25 | 50 | 100;
  default_estado: string | null;
  default_cidade: string | null;
  default_nicho: string | null;
  created_at: string;
  updated_at: string;
};

export type SearchRow = {
  id: string;
  user_id: string;
  estado: string;
  cidade: string;
  bairro: string | null;
  nicho: string;
  quantidade_solicitada: 10 | 25 | 50 | 100;
  status_filtro: StatusFiltro;
  result_count: number;
  created_at: string;
};

export type LeadRow = {
  id: string;
  user_id: string;
  search_id: string;
  nome: string;
  nicho: string;
  estado: string;
  cidade: string;
  bairro: string | null;
  endereco: string | null;
  telefone_raw: string | null;
  telefone_normalizado: string | null;
  instagram_handle: string | null;
  google_maps_url: string | null;
  rating: number | null;
  review_count: number | null;
  horario_funcionamento: string | null;
  descricao: string | null;
  site_status: SiteStatus;
  site_status_matched_field: string | null;
  lead_score: number;
  lead_score_bucket: LeadScoreBucket;
  crm_status: CrmStatus;
  notes: string;
  is_favorito: boolean;
  created_at: string;
  updated_at: string;
};

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow;
        Insert: Partial<ProfileRow> & { id: string };
        Update: Partial<ProfileRow>;
        Relationships: [];
      };
      searches: {
        Row: SearchRow;
        Insert: Omit<SearchRow, "id" | "created_at" | "result_count"> & {
          id?: string;
          created_at?: string;
          result_count?: number;
        };
        Update: Partial<SearchRow>;
        Relationships: [];
      };
      leads: {
        Row: LeadRow;
        Insert: Omit<LeadRow, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<LeadRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};
