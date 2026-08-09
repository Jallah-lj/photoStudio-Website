-- =========================================================
-- HOMIE IMAGE STUDIO • PostgreSQL Production Schema
-- Designed for Supabase, Neon, AWS RDS, Railway & Local Postgres
-- =========================================================

-- 1. Products & Fine Art Editions Table
CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(128) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  subtitle VARCHAR(255),
  category VARCHAR(64) NOT NULL,
  category_label VARCHAR(64),
  orientation VARCHAR(32) DEFAULT 'portrait',
  base_price NUMERIC(10, 2) NOT NULL,
  stock INTEGER DEFAULT 25,
  edition VARCHAR(64) DEFAULT 'Limited Edition of 50',
  in_stock BOOLEAN DEFAULT TRUE,
  featured BOOLEAN DEFAULT TRUE,
  bestseller BOOLEAN DEFAULT FALSE,
  images_json JSONB,
  story_json JSONB,
  specs_json JSONB,
  tags_json JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_products_slug ON products (slug);
CREATE INDEX IF NOT EXISTS idx_products_category ON products (category);

-- 2. Orders & Print Fulfillment Table
CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(64) PRIMARY KEY,
  order_number VARCHAR(64) UNIQUE NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(64),
  total NUMERIC(10, 2) NOT NULL,
  currency VARCHAR(16) DEFAULT 'USD',
  payment_method VARCHAR(32) NOT NULL, -- 'momo', 'card', 'apple_pay', 'klarna'
  payment_provider VARCHAR(128),      -- 'Lonestar Cell MTN MoMo', 'Orange Money', 'Stripe'
  status VARCHAR(32) DEFAULT 'processing', -- 'processing', 'printing', 'framed', 'shipped', 'delivered'
  tracking_number VARCHAR(128),
  items_json JSONB NOT NULL,
  shipping_address TEXT,
  delivery_method VARCHAR(32) DEFAULT 'standard',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_orders_number ON orders (order_number);
CREATE INDEX IF NOT EXISTS idx_orders_email ON orders (email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);

-- 3. Session Bookings & Calendar Table
CREATE TABLE IF NOT EXISTS bookings (
  id VARCHAR(64) PRIMARY KEY,
  booking_ref VARCHAR(64) UNIQUE NOT NULL,
  client_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(64),
  service_title VARCHAR(255) NOT NULL,
  package_title VARCHAR(255) NOT NULL,
  booking_date VARCHAR(64) NOT NULL,
  time_slot VARCHAR(64) NOT NULL,
  location VARCHAR(255) NOT NULL,
  total_estimated NUMERIC(10, 2) NOT NULL,
  deposit_paid NUMERIC(10, 2) NOT NULL,
  deposit_status VARCHAR(32) DEFAULT 'paid',
  status VARCHAR(32) DEFAULT 'confirmed', -- 'confirmed', 'in_progress', 'completed', 'vault_ready'
  notes TEXT,
  assigned_staff VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_bookings_ref ON bookings (booking_ref);
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings (booking_date);

-- 4. Team Members & Staff Directory Table
CREATE TABLE IF NOT EXISTS team_members (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(128) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(64),
  status VARCHAR(32) DEFAULT 'active', -- 'active', 'on_shoot', 'darkroom_shift', 'off_duty'
  assigned_gear VARCHAR(255),
  permissions_json JSONB,
  avatar VARCHAR(512),
  temporary_password VARCHAR(64),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_team_email ON team_members (email);

-- 5. Media Assets & Darkroom Library Table
CREATE TABLE IF NOT EXISTS media_assets (
  id VARCHAR(64) PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  folder VARCHAR(64) NOT NULL,
  url TEXT NOT NULL,
  file_size VARCHAR(32),
  resolution VARCHAR(64),
  camera VARCHAR(128),
  lens VARCHAR(128),
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_media_folder ON media_assets (folder);

-- 6. Inquiries & CRM Table
CREATE TABLE IF NOT EXISTS inquiries (
  id VARCHAR(64) PRIMARY KEY,
  client_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(64),
  category VARCHAR(64) NOT NULL,
  date_preference VARCHAR(64),
  location VARCHAR(255),
  budget VARCHAR(64),
  message TEXT NOT NULL,
  status VARCHAR(32) DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Proofing Vaults Table
CREATE TABLE IF NOT EXISTS proofing_vaults (
  code VARCHAR(64) PRIMARY KEY,
  client_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  session_date VARCHAR(64),
  items_count INTEGER DEFAULT 20,
  active BOOLEAN DEFAULT TRUE,
  pin VARCHAR(32) DEFAULT '8492',
  allow_download BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. System Settings Table
CREATE TABLE IF NOT EXISTS system_settings (
  key VARCHAR(64) PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
