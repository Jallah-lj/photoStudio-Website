import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';

let pool: Pool | null = null;
let migrationRan = false;
let customDatabaseUrl: string | null = null;

export function setCustomDatabaseUrl(url: string | null): void {
  customDatabaseUrl = url;
  if (pool) {
    pool.end().catch(() => {});
    pool = null;
    migrationRan = false;
  }
}

export function getPostgresPool(): Pool | null {
  const databaseUrl = customDatabaseUrl || process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!databaseUrl) {
    return null;
  }

  if (!pool) {
    const isLocal = databaseUrl.includes('localhost') || databaseUrl.includes('127.0.0.1');
    pool = new Pool({
      connectionString: databaseUrl,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });
  }

  return pool;
}

export async function ensurePostgresTables(): Promise<void> {
  const p = getPostgresPool();
  if (!p || migrationRan) return;

  try {
    const schemaPath = path.join(process.cwd(), 'src', 'lib', 'postgres-schema.sql');
    if (fs.existsSync(schemaPath)) {
      const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
      const client = await p.connect();
      await client.query(schemaSql);
      client.release();
      migrationRan = true;
    }
  } catch (err) {
    console.error('PostgreSQL Auto-Migration Warning:', err);
  }
}

export async function checkPostgresConnection(): Promise<{
  connected: boolean;
  engine: string;
  host?: string;
  database?: string;
  error?: string;
}> {
  const p = getPostgresPool();
  if (!p) {
    return {
      connected: false,
      engine: 'Local Persistent Storage Engine (No DATABASE_URL configured)',
    };
  }

  try {
    const client = await p.connect();
    const res = await client.query('SELECT current_database(), inet_server_addr(), version()');
    client.release();

    const dbName = res.rows[0]?.current_database || 'postgres';
    const serverAddr = res.rows[0]?.inet_server_addr || 'cloud-pool';

    await ensurePostgresTables();

    return {
      connected: true,
      engine: 'PostgreSQL Active (Connected via pg.Pool)',
      host: serverAddr,
      database: dbName,
    };
  } catch (err: any) {
    return {
      connected: false,
      engine: 'PostgreSQL Connection Error',
      error: err.message,
    };
  }
}

export async function runPostgresMigrations(): Promise<{ success: boolean; message: string }> {
  const p = getPostgresPool();
  if (!p) {
    return { success: false, message: 'DATABASE_URL is not set. Cannot run PostgreSQL migrations.' };
  }

  try {
    const schemaPath = path.join(process.cwd(), 'src', 'lib', 'postgres-schema.sql');
    if (!fs.existsSync(schemaPath)) {
      return { success: false, message: 'Schema SQL file not found.' };
    }

    const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
    const client = await p.connect();
    await client.query(schemaSql);
    client.release();
    migrationRan = true;

    return { success: true, message: 'PostgreSQL schema verified and all 8 tables & indexes created successfully.' };
  } catch (err: any) {
    return { success: false, message: `PostgreSQL Migration failed: ${err.message}` };
  }
}

// -------------------------------------------------------------
// POSTGRESQL CRUD METHODS
// -------------------------------------------------------------

// Orders
export async function postgresGetOrders(): Promise<any[]> {
  const p = getPostgresPool();
  if (!p) return [];
  await ensurePostgresTables();
  const res = await p.query('SELECT * FROM orders ORDER BY created_at DESC');
  return res.rows.map((r) => ({
    id: r.id,
    orderNumber: r.order_number,
    customerName: r.customer_name,
    email: r.email,
    phone: r.phone,
    total: parseFloat(r.total),
    currency: r.currency,
    paymentMethod: r.payment_method,
    paymentProvider: r.payment_provider,
    status: r.status,
    trackingNumber: r.tracking_number,
    items: typeof r.items_json === 'string' ? r.items_json : JSON.stringify(r.items_json),
    shippingAddress: r.shipping_address,
    deliveryMethod: r.delivery_method,
    date: new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
  }));
}

export async function postgresCreateOrder(order: any): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  const query = `
    INSERT INTO orders (
      id, order_number, customer_name, email, phone, total, currency,
      payment_method, payment_provider, status, tracking_number, items_json, shipping_address, delivery_method
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
  `;
  const itemsJson = typeof order.items === 'string' ? order.items : JSON.stringify(order.items || []);
  await p.query(query, [
    order.id || `ord-${Date.now()}`,
    order.orderNumber,
    order.customerName,
    order.email,
    order.phone,
    order.total,
    order.currency || 'USD',
    order.paymentMethod,
    order.paymentProvider,
    order.status || 'processing',
    order.trackingNumber || 'Pending Darkroom Dispatch',
    itemsJson,
    order.shippingAddress,
    order.deliveryMethod || 'standard',
  ]);
}

export async function postgresUpdateOrder(orderId: string, status?: string, trackingNumber?: string): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  if (status) {
    await p.query('UPDATE orders SET status = $1 WHERE id = $2 OR order_number = $2', [status, orderId]);
  }
  if (trackingNumber !== undefined) {
    await p.query('UPDATE orders SET tracking_number = $1 WHERE id = $2 OR order_number = $2', [trackingNumber, orderId]);
  }
}

// Bookings
export async function postgresGetBookings(): Promise<any[]> {
  const p = getPostgresPool();
  if (!p) return [];
  await ensurePostgresTables();
  const res = await p.query('SELECT * FROM bookings ORDER BY created_at DESC');
  return res.rows.map((r) => ({
    id: r.id,
    bookingRef: r.booking_ref,
    client: r.client_name,
    email: r.email,
    phone: r.phone,
    service: r.service_title,
    package: r.package_title,
    date: r.booking_date,
    slot: r.time_slot,
    location: r.location,
    total: parseFloat(r.total_estimated),
    depositPaid: parseFloat(r.deposit_paid),
    depositStatus: r.deposit_status,
    status: r.status,
    notes: r.notes,
    assignedStaff: r.assigned_staff,
  }));
}

export async function postgresCreateBooking(booking: any): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  const query = `
    INSERT INTO bookings (
      id, booking_ref, client_name, email, phone, service_title, package_title,
      booking_date, time_slot, location, total_estimated, deposit_paid, deposit_status, status, notes, assigned_staff
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
  `;
  await p.query(query, [
    booking.id || `bk-${Date.now()}`,
    booking.bookingRef,
    booking.client || booking.clientName,
    booking.email,
    booking.phone,
    booking.service || booking.serviceTitle,
    booking.package || booking.packageTitle,
    booking.date,
    booking.slot || booking.timeSlot,
    booking.location,
    booking.total || booking.totalEstimated,
    booking.depositPaid,
    booking.depositStatus || 'paid',
    booking.status || 'confirmed',
    booking.notes || '',
    booking.assignedStaff || 'Tamba Warner (Principal)',
  ]);
}

export async function postgresUpdateBooking(bookingId: string, status?: string, assignedStaff?: string): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  if (status) {
    await p.query('UPDATE bookings SET status = $1 WHERE id = $2 OR booking_ref = $2', [status, bookingId]);
  }
  if (assignedStaff) {
    await p.query('UPDATE bookings SET assigned_staff = $1 WHERE id = $2 OR booking_ref = $2', [assignedStaff, bookingId]);
  }
}

// Products
export async function postgresGetProducts(): Promise<any[]> {
  const p = getPostgresPool();
  if (!p) return [];
  await ensurePostgresTables();
  const res = await p.query('SELECT * FROM products ORDER BY created_at DESC');
  return res.rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    subtitle: r.subtitle,
    category: r.category,
    categoryLabel: r.category_label,
    orientation: r.orientation,
    basePrice: parseFloat(r.base_price),
    stock: r.stock,
    edition: r.edition,
    inStock: r.in_stock,
    featured: r.featured,
    bestseller: r.bestseller,
    images: typeof r.images_json === 'string' ? JSON.parse(r.images_json) : r.images_json,
    story: typeof r.story_json === 'string' ? JSON.parse(r.story_json) : r.story_json,
    specs: typeof r.specs_json === 'string' ? JSON.parse(r.specs_json) : r.specs_json,
    tags: typeof r.tags_json === 'string' ? JSON.parse(r.tags_json) : r.tags_json,
  }));
}

export async function postgresCreateProduct(prod: any): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  const query = `
    INSERT INTO products (
      id, slug, title, subtitle, category, category_label, orientation,
      base_price, stock, edition, in_stock, featured, bestseller,
      images_json, story_json, specs_json, tags_json
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
  `;
  await p.query(query, [
    prod.id,
    prod.slug,
    prod.title,
    prod.subtitle,
    prod.category,
    prod.categoryLabel,
    prod.orientation,
    prod.basePrice,
    prod.stock,
    prod.edition,
    prod.inStock ? true : false,
    prod.featured ? true : false,
    prod.bestseller ? true : false,
    JSON.stringify(prod.images || {}),
    JSON.stringify(prod.story || {}),
    JSON.stringify(prod.specs || {}),
    JSON.stringify(prod.tags || []),
  ]);
}

export async function postgresUpdateProduct(id: string, stock?: number, basePrice?: number): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  if (stock !== undefined) {
    await p.query('UPDATE products SET stock = $1 WHERE id = $2', [stock, id]);
  }
  if (basePrice !== undefined) {
    await p.query('UPDATE products SET base_price = $1 WHERE id = $2', [basePrice, id]);
  }
}

// Team Members
export async function postgresGetTeam(): Promise<any[]> {
  const p = getPostgresPool();
  if (!p) return [];
  await ensurePostgresTables();
  const res = await p.query('SELECT * FROM team_members ORDER BY created_at ASC');
  return res.rows.map((r) => ({
    id: r.id,
    name: r.name,
    role: r.role,
    email: r.email,
    phone: r.phone,
    status: r.status,
    assignedGear: r.assigned_gear,
    permissions: typeof r.permissions_json === 'string' ? JSON.parse(r.permissions_json) : r.permissions_json || [],
    avatar: r.avatar,
    temporaryPassword: r.temporary_password,
    hasCustomPassword: true,
  }));
}

export async function postgresCreateTeamMember(member: any): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  const query = `
    INSERT INTO team_members (
      id, name, role, email, phone, status, assigned_gear, permissions_json, avatar, temporary_password
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
  `;
  await p.query(query, [
    member.id,
    member.name,
    member.role,
    member.email,
    member.phone,
    member.status || 'active',
    member.assignedGear,
    JSON.stringify(member.permissions || []),
    member.avatar,
    member.temporaryPassword || 'HM-SEC-84920',
  ]);
}

export async function postgresUpdateTeamMember(id: string, password?: string, role?: string, status?: string): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  if (password) {
    await p.query('UPDATE team_members SET temporary_password = $1 WHERE id = $2', [password, id]);
  }
  if (role) {
    await p.query('UPDATE team_members SET role = $1 WHERE id = $2', [role, id]);
  }
  if (status) {
    await p.query('UPDATE team_members SET status = $1 WHERE id = $2', [status, id]);
  }
}

export async function postgresDeleteTeamMember(id: string): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  await p.query('DELETE FROM team_members WHERE id = $1', [id]);
}

// Media Assets
export async function postgresGetMedia(): Promise<any[]> {
  const p = getPostgresPool();
  if (!p) return [];
  await ensurePostgresTables();
  const res = await p.query('SELECT * FROM media_assets ORDER BY uploaded_at DESC');
  return res.rows.map((r) => ({
    id: r.id,
    filename: r.filename,
    folder: r.folder,
    url: r.url,
    fileSize: r.file_size,
    resolution: r.resolution,
    camera: r.camera,
    lens: r.lens,
    uploadedAt: new Date(r.uploaded_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
  }));
}

export async function postgresCreateMedia(asset: any): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  const query = `
    INSERT INTO media_assets (id, filename, folder, url, file_size, resolution, camera, lens)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
  `;
  await p.query(query, [
    asset.id,
    asset.filename,
    asset.folder,
    asset.url,
    asset.fileSize,
    asset.resolution,
    asset.camera,
    asset.lens,
  ]);
}

export async function postgresDeleteMedia(idOrIds: string | string[]): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  if (Array.isArray(idOrIds)) {
    await p.query('DELETE FROM media_assets WHERE id = ANY($1)', [idOrIds]);
  } else {
    await p.query('DELETE FROM media_assets WHERE id = $1', [idOrIds]);
  }
}

// Inquiries
export async function postgresGetInquiries(): Promise<any[]> {
  const p = getPostgresPool();
  if (!p) return [];
  await ensurePostgresTables();
  const res = await p.query('SELECT * FROM inquiries ORDER BY created_at DESC');
  return res.rows.map((r) => ({
    id: r.id,
    clientName: r.client_name,
    email: r.email,
    phone: r.phone,
    category: r.category,
    datePreference: r.date_preference,
    location: r.location,
    budget: r.budget,
    message: r.message,
    status: r.status,
    createdAt: new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }));
}

export async function postgresCreateInquiry(inquiry: any): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  const query = `
    INSERT INTO inquiries (id, client_name, email, phone, category, date_preference, location, budget, message, status)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
  `;
  await p.query(query, [
    inquiry.id,
    inquiry.clientName,
    inquiry.email,
    inquiry.phone,
    inquiry.category,
    inquiry.datePreference,
    inquiry.location,
    inquiry.budget,
    inquiry.message,
    inquiry.status || 'new',
  ]);
}

// Settings
export async function postgresGetSettings(): Promise<Record<string, string>> {
  const p = getPostgresPool();
  if (!p) return {};
  await ensurePostgresTables();
  const res = await p.query('SELECT key, value FROM system_settings');
  const map: Record<string, string> = {};
  res.rows.forEach((r) => {
    map[r.key] = r.value;
  });
  return map;
}

export async function postgresUpdateSettings(settings: Record<string, any>): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;
  await ensurePostgresTables();
  for (const [key, val] of Object.entries(settings)) {
    await p.query(
      'INSERT INTO system_settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = CURRENT_TIMESTAMP',
      [key, String(val)]
    );
  }
}
