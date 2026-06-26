import { NextResponse } from 'next/server'
import { isAdminAuthed } from '@/lib/admin-auth'

const PROJECT_REF = 'vpnkulspeflxrjsmicqd'

const MIGRATION_SQL = `
-- Table: menu_items
CREATE TABLE IF NOT EXISTS menu_items (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  label text NOT NULL,
  slug text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Table: tiktok_videos
CREATE TABLE IF NOT EXISTS tiktok_videos (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  tiktok_url text NOT NULL,
  video_id text NOT NULL,
  title text,
  author_name text,
  thumbnail_url text,
  position integer NOT NULL DEFAULT 0,
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Table: cover_images
CREATE TABLE IF NOT EXISTS cover_images (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url text NOT NULL,
  title text,
  description text,
  position integer NOT NULL DEFAULT 0,
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Table: social_links
CREATE TABLE IF NOT EXISTS social_links (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  platform text NOT NULL,
  url text NOT NULL,
  icon text,
  position integer NOT NULL DEFAULT 0,
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Table: site_settings
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  key text UNIQUE NOT NULL,
  value text,
  created_at timestamptz DEFAULT now()
);

-- Table: notification_tokens
CREATE TABLE IF NOT EXISTS notification_tokens (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  token text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE tiktok_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE cover_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_tokens ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY IF NOT EXISTS "Public can read menu_items" ON menu_items FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Public can read tiktok_videos" ON tiktok_videos FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Public can read cover_images" ON cover_images FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Public can read social_links" ON social_links FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Public can read site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Allow insert notification_tokens" ON notification_tokens FOR INSERT WITH CHECK (true);

-- Service role full access policies
CREATE POLICY IF NOT EXISTS "Service role full access menu_items" ON menu_items USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS "Service role full access tiktok_videos" ON tiktok_videos USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS "Service role full access cover_images" ON cover_images USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS "Service role full access social_links" ON social_links USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS "Service role full access site_settings" ON site_settings USING (true) WITH CHECK (true);
CREATE POLICY IF NOT EXISTS "Service role full access notification_tokens" ON notification_tokens USING (true) WITH CHECK (true);
`

export async function POST() {
    if (!(await isAdminAuthed())) {
    return NextResponse.json({ success: false, message: 'No autorizado' }, { status: 401 })
  }
  const accessToken = process.env.SUPABASE_ACCESS_TOKEN

  if (!accessToken) {
    return NextResponse.json({
      success: false,
      message: 'Falta SUPABASE_ACCESS_TOKEN en .env.local. Añade tu Personal Access Token de https://supabase.com/dashboard/account/tokens',
      sql: MIGRATION_SQL,
    }, { status: 400 })
  }

  try {
    const response = await fetch(
      `https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: MIGRATION_SQL }),
      }
    )

    if (!response.ok) {
      const error = await response.text()
      return NextResponse.json({
        success: false,
        message: `Error de Supabase Management API: ${error}`,
        sql: MIGRATION_SQL,
      }, { status: 500 })
    }

    return NextResponse.json({ success: true, message: 'Tablas creadas exitosamente' })
  } catch (err) {
    return NextResponse.json({
      success: false,
      message: `Error: ${err instanceof Error ? err.message : String(err)}`,
      sql: MIGRATION_SQL,
    }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ sql: MIGRATION_SQL })
}
