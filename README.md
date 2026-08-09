# HOMIE IMAGE STUDIO
### Photography • Portraits • Prints • Video • Creative Visuals
**“Stories, Framed Forever.”**

> *“We don’t just take pictures. We preserve personalities, relationships, celebrations and stories.”*

An editorial, cinematic, production-ready website and e-commerce storefront for **HOMIE IMAGE STUDIO**, situated in **Monrovia & Robertsport, Liberia**. Designed to evoke the experience of stepping into a contemporary art gallery and leafing through a high-contrast luxury editorial publication (*Kinfolk, Vogue Living, Cereal, Saint Laurent, Hasselblad Master*), balancing artistic emotion with conversion-focused e-commerce, **direct 4K video and photo device uploader with multi-selection**, **team password management & staff removal**, **real-time service notification bar with actions in the upper right corner**, **PostgreSQL database readiness with DDL schema**, and full **Mobile Money (Lonestar Cell MTN MoMo & Orange Money Liberia)** support.

---

## 🎥 Device 4K Video & Photo Upload Suite ([`/admin/dashboard`](http://localhost:3000/admin/dashboard))

Located inside the **Media & Darkroom Atelier** tab of the Admin Console:

1. **Direct Device Ingestion:**
   - **Upload Photos Button:** Pick multiple master RAW, TIFF, JPEG, and WebP files from your computer.
   - **Upload 4K Video Button:** Pick real video files (`.mp4`, `.mov`, `.webm`, `.mkv`, `.m4v`) directly from your device.
2. **Real-Time Video Metadata & Local Stream Generation:**
   - Ingests files via `URL.createObjectURL` and reads metadata dynamically (*Duration MM:SS, 4K DCI Resolution, File Size in MB/GB, and Apple ProRes / H.265 Codec Profile*).
3. **Interactive 4K Cinema Inspection Modal:**
   - Click **“Play in 4K Player”** on any uploaded video card to launch the fullscreen master cinema inspector with playback controls, duration counter, and a direct button to **“Set as Homepage Showreel”**.
4. **Multi-Selection & Batch Delete:**
   - Multi-select checkboxes allow administrators to select multiple photos and videos simultaneously to **batch delete** or copy CDN stream links.

---

## 🔐 Team Management, Staff Passwords & Roles

- **Assign / Reset Password Modal:** Studio directors can set custom passwords or generate secure random credentials (`HM-SEC-XXXXX`) for any staff member with one-click copy.
- **Staff Removal & Deletion:** Revoke staff access and delete team members with confirmation prompts.
- **Role-Based Access Control (RBAC):** Grant granular permissions (*orders, calendar, financials, media_vault, client_vaults, settings*) for *Studio Directors, Principal Cinematographers, Master Colorists & Printmakers, Lead Lighting Specialists,* and *Client Concierges*.

---

## 🔔 Real-Time Service Notification Bar & Actions

Located in the **upper right corner of the Admin Header**, the interactive **Studio Activity & Services Notification Bell** keeps administrators updated on incoming client commissions:

- **Live Activity Badge:** Displays unread alerts with an animated gold/amber pulse dot.
- **Service & Inquiries Alerts:**
  - *“New Destination Wedding Confirmed: Varney & Sando Sherman ($4,950 Grand Weekend in Robertsport Atlantic Point)”*
  - *“Portrait Session: Sinkor Daylight Loft for Dr. Alain Habimana (Sept 18, Golden Hour)”*
  - *“Diplomatic Summit 4K Film Request from Ambassador Marcus Doe (Mamba Point Ballroom)”*
  - *“Mobile Money payment of L$ 49,725 LRD received via Lonestar MTN MoMo”*
- **Interactive Actions:** Direct shortcuts to *Review Shoot Calendar, Inspect Session Brief, View Order Details, or Open CRM Inbox*, plus a **“Simulate Incoming Booking Alert”** button to test live notifications in real time.

---

## 🐘 Database & Storage Suite ([`/admin/dashboard`](http://localhost:3000/admin/dashboard) • `Database & Storage` Tab)

The platform features a **hardened, dual-engine PostgreSQL & relational storage architecture**:

1. **Active Storage Engine Banner:**
   - Real-time diagnostic reporting on active database engine, connection latency, host address (`localhost` / `127.0.0.1` / cloud pool), and active file storage path (`data/homie_studio_store.json`).
2. **PostgreSQL & Localhost Connection Manager:**
   - Configure and test any connection URI directly from the UI:
     - `postgres://postgres:postgres@localhost:5432/homie_studio` (Localhost Postgres)
     - `postgresql://postgres:password@127.0.0.1:5432/postgres` (Localhost Root)
     - `postgresql://user:pass@ep-cool-cloud.neon.tech/homiestudio?sslmode=require` (Neon / Supabase Cloud Pool)
3. **Automated DDL Migrations (`src/lib/postgres-schema.sql`):**
   - Click **“Run DDL Migrations (8 Tables)”** to execute and verify `CREATE TABLE IF NOT EXISTS` across all 8 relational tables and indexes:
     - `products` (Fine art catalog & print editions)
     - `orders` (Darkroom fulfillment & customer transactions)
     - `bookings` (Shoot reservations & shoot calendar)
     - `team_members` (Staff credentials & role permissions)
     - `media_assets` (4K video reels & master RAW photo library)
     - `inquiries` (CRM client inquiries & lead pipeline)
     - `proofing_vaults` (Client proofing galleries)
     - `system_settings` (Studio configuration & payment keys)
4. **Relational Table Explorer & Record Inspector:**
   - Real-time table record inspector allowing administrators to switch between all 8 database tables and view live rows, prices, staff assignments, and customer records.
5. **Seed & Backup Management:**
   - One-click **“Seed Demo Data”** to populate collections and orders.
   - **“Export JSON Backup”** to download complete database snapshots to disk.
   - **Fail-Safe Dual Mode:** Operates seamlessly on local atomic storage when PostgreSQL is not configured, guaranteeing **zero crashes or downtime**.

---

## 📱 Mobile Money & Payment Methods

- **Lonestar Cell MTN MoMo:** Dial `*156#` / Merchant Code `84920` with instant USSD push simulation.
- **Orange Money Liberia:** Dial `*144#` / Merchant Code `84920` with real-time LRD / USD conversion.
- **Real-Time Currency Engine:** Displays prices in both **USD ($)** and **Liberian Dollars (L$ @ 195:1 rate)**, plus **EUR (€)**, **GBP (£)**, and **CAD ($)** for international diaspora clients.
- **Card & Installments:** Credit/Debit Cards, Apple Pay, Google Pay, and 4x Klarna installments.

---

## 🌐 Complete Page Directory (36 Routes)

```
homie-studio/
├── /                               # Cinematic Home Page (10 editorial sections)
├── /portfolio                      # Immersive Portfolio & 3 Layout Switchers
├── /shop                           # E-Commerce Storefront with Faceted Filters
├── /shop/[slug]                    # Product Page with Interactive In-Room Wall Color Simulator
├── /wall-visualizer                # Standalone Interactive Wall Art Visualizer & Room Designer
├── /services                       # Photography & Video Services Overview
├── /services/[slug]                # Dedicated Service Page with 3-Tiered Packages & FAQs
├── /book                           # 8-Step Interactive Booking Engine & .ics Generator
├── /portal                         # Private Client Proofing & Download Vault
├── /craft                          # Analog & Digital Darkroom with Before/After Split Slider
├── /gift-cards                     # Luxury Fine Art Gift Vouchers & Session Cards
├── /reviews                        # Verified Collector & Client Reviews
├── /privacy                        # Privacy Policy & Photographic Vault Security
├── /terms                          # Terms of Commission & Usage Licensing Rights
├── /shipping                       # Archival Shipping, Crating & 30-Day Gallery Returns
├── /account                        # Customer Account Dashboard & Order History
├── /account/login                  # Customer Login & Account Registration
├── /admin                          # Studio Staff & Director Login Console
├── /admin/dashboard                # Full Enterprise Studio OS Control Room & Settings Suite
├── /checkout                       # Multi-Step Checkout with Mobile Money & Card
├── /checkout/success               # Order Receipt & Official Certificate of Authenticity Preview
├── /about                          # Studio Story, Spaces Tour & Heritage Timeline
├── /journal                        # The Studio Gazette & Editorial Essays
├── /journal/[slug]                 # Full-Bleed Article Layout with Camera Metadata
├── /contact                        # Multi-Category Inquiry Form, Map & Visiting Guide
├── /wishlist                       # Saved Collector Artworks Drawer & Page
├── /sitemap.xml                    # Dynamic Search Engine Sitemap (36 indexed routes)
└── /robots.txt                     # Crawler Access Rules
```

---

## 🚀 Running the Application

1. **Live Preview:**
   The production server is active on `http://0.0.0.0:3000`.

2. **Local Development:**
   ```bash
   cd homie-studio
   npm install
   npm run dev    # Starts development server at http://localhost:3000
   npm run build  # Builds optimized production bundle (36 static & dynamic routes)
   npm run start  # Starts production server
   ```
