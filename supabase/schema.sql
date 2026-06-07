-- ============================================================
-- SamiRemen — Supabase Database Setup Script
-- Run this entire file in your Supabase SQL Editor
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- 1. EXTENSIONS
-- ────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- ────────────────────────────────────────────────────────────
-- 2. MENUS TABLE
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.menus (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name         TEXT        NOT NULL,
  price        NUMERIC     NOT NULL CHECK (price >= 0),
  category     TEXT        NOT NULL,
  description  TEXT,
  image_url    TEXT,
  is_available BOOLEAN     NOT NULL DEFAULT true,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.menus ENABLE ROW LEVEL SECURITY;

-- Policy: anyone can read menus
CREATE POLICY "menus_public_select"
  ON public.menus
  FOR SELECT
  USING (true);

-- Policy: only authenticated users can insert
CREATE POLICY "menus_auth_insert"
  ON public.menus
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: only authenticated users can update
CREATE POLICY "menus_auth_update"
  ON public.menus
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: only authenticated users can delete
CREATE POLICY "menus_auth_delete"
  ON public.menus
  FOR DELETE
  TO authenticated
  USING (true);


-- ────────────────────────────────────────────────────────────
-- 3. ORDERS TABLE
-- ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.orders (
  id             UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name  TEXT        NOT NULL,
  total_price    NUMERIC     NOT NULL CHECK (total_price >= 0),
  order_details  JSONB       NOT NULL DEFAULT '[]',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Policy: anyone can insert orders (guest checkout)
CREATE POLICY "orders_public_insert"
  ON public.orders
  FOR INSERT
  WITH CHECK (true);

-- Policy: only authenticated users can view orders
CREATE POLICY "orders_auth_select"
  ON public.orders
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: only authenticated users can update orders
CREATE POLICY "orders_auth_update"
  ON public.orders
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: only authenticated users can delete orders
CREATE POLICY "orders_auth_delete"
  ON public.orders
  FOR DELETE
  TO authenticated
  USING (true);


-- ────────────────────────────────────────────────────────────
-- 4. STORAGE — menu-images bucket
-- ────────────────────────────────────────────────────────────
-- Create the bucket (public = true means files are publicly readable by URL)
INSERT INTO storage.buckets (id, name, public)
VALUES ('menu-images', 'menu-images', true)
ON CONFLICT (id) DO NOTHING;

-- Policy: public can read (view) any image in menu-images
CREATE POLICY "menu_images_public_select"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'menu-images');

-- Policy: authenticated users can upload images
CREATE POLICY "menu_images_auth_insert"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'menu-images');

-- Policy: authenticated users can update images
CREATE POLICY "menu_images_auth_update"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'menu-images');

-- Policy: authenticated users can delete images
CREATE POLICY "menu_images_auth_delete"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'menu-images');


-- ────────────────────────────────────────────────────────────
-- 5. SEED — Sample menu data
-- ────────────────────────────────────────────────────────────
INSERT INTO public.menus (name, price, category, description, is_available) VALUES
  ('Nasi Remen Ayam',    15000, 'Makanan',  'Nasi putih dengan ayam goreng bumbu remen, sambal, dan lalapan segar.',   true),
  ('Nasi Remen Telur',   12000, 'Makanan',  'Nasi putih dengan telur dadar bumbu remen, sambal, dan lalapan segar.',   true),
  ('Nasi Remen Tempe',   10000, 'Makanan',  'Nasi putih dengan tempe bacem bumbu remen, sambal, dan lalapan segar.',   true),
  ('Mie Goreng Spesial', 13000, 'Makanan',  'Mie goreng dengan telur, sayuran, dan bumbu spesial SamiRemen.',          true),
  ('Es Teh Manis',        4000, 'Minuman',  'Teh manis dingin yang menyegarkan.',                                       true),
  ('Es Jeruk',            5000, 'Minuman',  'Jeruk peras segar dengan es batu.',                                        true),
  ('Teh Hangat',          3000, 'Minuman',  'Teh tubruk hangat yang nikmat.',                                           true),
  ('Air Mineral',         3000, 'Minuman',  'Air mineral kemasan 600ml.',                                               true),
  ('Gorengan Mix',        5000, 'Snack',    'Campuran tempe, tahu, dan pisang goreng renyah.',                          true),
  ('Kerupuk',             2000, 'Snack',    'Kerupuk udang renyah sebagai pelengkap makan.',                            true)
ON CONFLICT DO NOTHING;


-- ────────────────────────────────────────────────────────────
-- 6. ADMIN USER
-- ────────────────────────────────────────────────────────────
-- NOTE: Supabase does NOT allow creating auth users via raw SQL in hosted projects.
-- Please create the admin user manually via one of these methods:
--
-- OPTION A (Recommended): Supabase Dashboard
--   1. Go to Authentication > Users > "Add user"
--   2. Email: admin@samiremen.com
--   3. Password: semiREMENadmin111
--   4. Check "Auto Confirm User"
--
-- OPTION B: Using supabase-js in browser console (on your deployed app):
--   const { data, error } = await supabase.auth.signUp({
--     email: 'admin@samiremen.com',
--     password: 'semiREMENadmin111'
--   })
--
-- ============================================================
-- END OF SCRIPT
-- ============================================================
