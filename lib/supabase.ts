import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export type ArticleCategory =
  | "El Primer Crack"
  | "Segundo Crack"
  | "Desarrollo"
  | "Origen"
  | "Radar de Impacto";

export type SiteStats = {
  // Manually maintained via the Supabase Table Editor. Single row, id = 1.
  read_rate_percent: number;
  countries_reached: number;
};

export type Article = {
  id: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  // Full URL or a path under /public. Null/empty when the article has no cover.
  cover_image: string | null;
  // Photographer shown as "Foto: …" under the cover. Null/empty hides the caption.
  cover_image_credit: string | null;
  // CSS object-position for cropped covers on the home (e.g. "center 30%").
  // Null/empty means "center".
  cover_position: string | null;
  date: string;
  slug: string;
  category: ArticleCategory;
  issue_number: number;
  notified: boolean;
};
