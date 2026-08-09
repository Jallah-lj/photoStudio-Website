import path from 'path';
import fs from 'fs';
import { PRODUCTS } from '@/data/products';
import { SERVICES } from '@/data/services';
import {
  getPostgresPool,
  checkPostgresConnection,
  ensurePostgresTables,
  postgresGetProducts,
  postgresCreateProduct,
  postgresUpdateProduct,
  postgresGetOrders,
  postgresCreateOrder,
  postgresUpdateOrder,
  postgresGetBookings,
  postgresCreateBooking,
  postgresUpdateBooking,
  postgresGetTeam,
  postgresCreateTeamMember,
  postgresUpdateTeamMember,
  postgresDeleteTeamMember,
  postgresGetMedia,
  postgresCreateMedia,
  postgresDeleteMedia,
  postgresGetInquiries,
  postgresCreateInquiry,
  postgresGetSettings,
  postgresUpdateSettings,
} from './postgres';

const DATA_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_FILE = path.join(DATA_DIR, 'homie_studio_store.json');

export interface DbSchema {
  products: any[];
  orders: any[];
  bookings: any[];
  teamMembers: any[];
  mediaAssets: any[];
  inquiries: any[];
  proofingVaults: any[];
  systemSettings: Record<string, string>;
}

function getDefaultData(): DbSchema {
  return {
    products: PRODUCTS,
    orders: [
      {
        id: 'ord-1',
        orderNumber: 'HOMIE-ORD-93821',
        customerName: 'Eleanor Vance',
        email: 'collector@vance.com',
        phone: '+1 (917) 555-0194',
        date: 'August 06, 2026',
        total: 255,
        currency: 'USD',
        paymentMethod: 'card',
        paymentProvider: 'Credit Card (Stripe SSL)',
        status: 'delivered',
        trackingNumber: 'HM-EXP-99201-US',
        items: 'The Atlantic Golden Hour (16×20 in, Handcrafted European Oak)',
        shippingAddress: '742 Evergreen Terrace, Brooklyn, NY 11201, United States',
        deliveryMethod: 'standard',
        createdAt: '2026-08-06T14:30:00Z',
      },
      {
        id: 'ord-2',
        orderNumber: 'HOMIE-ORD-84910',
        customerName: 'Julian M. Delacroix',
        email: 'julian@delacroix.ch',
        phone: '+41 22 555 8392',
        date: 'August 04, 2026',
        total: 345,
        currency: 'USD',
        paymentMethod: 'momo',
        paymentProvider: 'Lonestar Cell MTN MoMo (*156#)',
        status: 'framed',
        trackingNumber: 'HM-EXP-99411-CH',
        items: 'Endless Coast (24×36 in Canvas Edition, Natural Oak)',
        shippingAddress: '14 Rue du Rhône, Geneva 1204, Switzerland',
        deliveryMethod: 'white-glove',
        createdAt: '2026-08-04T11:15:00Z',
      },
      {
        id: 'ord-3',
        orderNumber: 'HOMIE-ORD-84920',
        customerName: 'Hon. Charlesetta Cooper-Morris',
        email: 'charlesetta@monrovia.gov.lr',
        phone: '+231 77 000 8492',
        date: 'August 02, 2026',
        total: 165,
        currency: 'USD',
        paymentMethod: 'momo',
        paymentProvider: 'Orange Money Liberia (*144#)',
        status: 'printing',
        trackingNumber: 'Pending Studio Dispatch',
        items: 'City After Dark (12×16 in, Ultra-Smooth Matte, Black Wood)',
        shippingAddress: '14th Street & Tubman Blvd, Sinkor, Monrovia, Liberia',
        deliveryMethod: 'standard',
        createdAt: '2026-08-02T09:45:00Z',
      },
      {
        id: 'ord-4',
        orderNumber: 'HOMIE-ORD-84933',
        customerName: 'Varney Sherman',
        email: 'varney@robertsport.lr',
        phone: '+231 88 600 8492',
        date: 'July 29, 2026',
        total: 480,
        currency: 'USD',
        paymentMethod: 'momo',
        paymentProvider: 'Lonestar MTN MoMo',
        status: 'delivered',
        trackingNumber: 'HM-LR-88201-LR',
        items: 'Robertsport Oceanfront Vows (24×36 in Framed Oak Master)',
        shippingAddress: 'Atlantic Surf Point, Robertsport, Grand Cape Mount, Liberia',
        deliveryMethod: 'standard',
        createdAt: '2026-07-29T16:20:00Z',
      },
    ],
    bookings: [
      {
        id: 'bk-1',
        bookingRef: 'HOMIE-BK-492019',
        clientName: 'Dr. Alain K. Habimana',
        email: 'alain@habimana.rw',
        phone: '+250 788 340 912',
        serviceTitle: 'Portrait Photography',
        packageTitle: 'The Signature Editorial (120 Mins)',
        date: 'September 18, 2026',
        timeSlot: 'Golden Hour (16:30 — 18:30)',
        location: 'The Homie Daylight Loft, Sinkor, Monrovia',
        totalEstimated: 380,
        depositPaid: 150,
        depositStatus: 'paid',
        status: 'confirmed',
        notes: 'Aesthetic: Dark charcoal suit, linen shirt, low-angle chiaroscuro northern window light.',
        assignedStaff: 'Tamba Warner (Principal)',
        createdAt: '2026-08-01T10:00:00Z',
      },
      {
        id: 'bk-2',
        bookingRef: 'HOMIE-BK-882014',
        clientName: 'Varney & Sando Sherman',
        email: 'sherman.vows@gmail.com',
        phone: '+231 77 555 0192',
        serviceTitle: 'Wedding & Destination Photography',
        packageTitle: 'The Grand Weekend (3 Days)',
        date: 'October 12–14, 2026',
        timeSlot: 'Full 3-Day Celebration',
        location: 'Robertsport Atlantic Point, Grand Cape Mount, Liberia',
        totalEstimated: 4950,
        depositPaid: 1500,
        depositStatus: 'paid',
        status: 'confirmed',
        notes: 'Traditional Ceremony + White Wedding Vows + Atlantic Ocean Sunset Reception.',
        assignedStaff: 'Tamba Warner & Satta Kpadeh',
        createdAt: '2026-08-03T15:30:00Z',
      },
      {
        id: 'bk-3',
        bookingRef: 'HOMIE-BK-391024',
        clientName: 'Nadine & Cedric',
        email: 'nadine@marshall.lr',
        phone: '+231 88 123 4567',
        serviceTitle: 'Couples & Intimate Romance',
        packageTitle: 'The Editorial Romance (Half-Day + Film)',
        date: 'November 05, 2026',
        timeSlot: 'Morning Light (08:30 — 12:00)',
        location: 'Marshall Coastal Sanctuary, Margibi County',
        totalEstimated: 480,
        depositPaid: 180,
        depositStatus: 'paid',
        status: 'confirmed',
        notes: 'Includes 1 roll of 35mm Kodak Portra 400 analog film.',
        assignedStaff: 'Marc Laurent (Film Lead)',
        createdAt: '2026-08-05T12:00:00Z',
      },
    ],
    teamMembers: [
      {
        id: 'team-1',
        name: 'Tamba Warner',
        role: 'Studio Director',
        email: 'tamba@homieimagestudio.com',
        phone: '+231 77 000 8492',
        status: 'active',
        assignedGear: 'Hasselblad H6D-100c & Leica M11',
        permissions: ['all_access', 'financials', 'orders', 'calendar', 'settings'],
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        temporaryPassword: 'HM-SEC-84920',
        hasCustomPassword: true,
      },
      {
        id: 'team-2',
        name: 'Satta Kpadeh',
        role: 'Principal Cinematographer',
        email: 'satta@homieimagestudio.com',
        phone: '+231 88 444 9120',
        status: 'on_shoot',
        assignedGear: 'ARRI Alexa 35 & Cooke Anamorphics',
        permissions: ['media_vault', 'calendar', 'client_vaults'],
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        temporaryPassword: 'HM-SEC-91201',
        hasCustomPassword: true,
      },
      {
        id: 'team-3',
        name: 'Marc Laurent',
        role: 'Master Colorist & Printmaker',
        email: 'marc@homieimagestudio.com',
        phone: '+231 77 333 1188',
        status: 'darkroom_shift',
        assignedGear: 'Epson Stylus PRO 9900 & DaVinci Advanced',
        permissions: ['darkroom_orders', 'media_vault', 'catalog'],
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        temporaryPassword: 'HM-SEC-33118',
        hasCustomPassword: true,
      },
      {
        id: 'team-4',
        name: 'Claire Dupont',
        role: 'Client Concierge & Styling',
        email: 'claire@homieimagestudio.com',
        phone: '+231 88 555 3322',
        status: 'active',
        assignedGear: 'Studio Reception & Proofing Vault Terminal',
        permissions: ['inquiries', 'calendar', 'client_vaults'],
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
        temporaryPassword: 'HM-SEC-55332',
        hasCustomPassword: true,
      },
    ],
    mediaAssets: [
      {
        id: 'med-1',
        filename: 'Golden_Hour_Sinkor_Master_100MP.tif',
        folder: 'Fine Art Prints',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85',
        fileSize: '48.6 MB',
        resolution: '11600 × 8700 px (100MP)',
        camera: 'Hasselblad H6D-100c',
        lens: 'HC 100mm f/2.2',
        uploadedAt: 'Aug 05, 2026',
      },
      {
        id: 'med-2',
        filename: 'Robertsport_Atlantic_Vows_Portra400.tif',
        folder: 'Destination Weddings',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85',
        fileSize: '32.1 MB',
        resolution: '7200 × 4800 px (35mm Scan)',
        camera: 'Contax 645',
        lens: 'Carl Zeiss Planar 80mm f/2.0',
        uploadedAt: 'Aug 04, 2026',
      },
      {
        id: 'med-3',
        filename: 'Ducor_Monochrome_Haute_Couture.tif',
        folder: 'Portraits',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1800&q=85',
        fileSize: '29.4 MB',
        resolution: '9504 × 6336 px',
        camera: 'Leica M10 Monochrom',
        lens: 'APO-Summicron-M 50mm f/2',
        uploadedAt: 'Aug 02, 2026',
      },
      {
        id: 'med-4',
        filename: 'Marshall_Beach_Palm_Linen_Morning.tif',
        folder: 'Retouched Masters',
        url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1800&q=85',
        fileSize: '41.2 MB',
        resolution: '8256 × 5504 px',
        camera: 'Hasselblad 503CW 6x6',
        lens: 'Carl Zeiss 80mm f/2.8',
        uploadedAt: 'Jul 28, 2026',
      },
    ],
    inquiries: [
      {
        id: 'inq-1',
        clientName: 'Ambassador Marcus K. Doe',
        email: 'm.doe@diplomacy.gov.lr',
        phone: '+231 77 444 8899',
        category: 'Events & Diplomatic Galas',
        datePreference: 'November 2026',
        location: 'Mamba Point Grand Ballroom, Monrovia',
        budget: '$2,000 — $5,000',
        message: 'Seeking discreet black-tie coverage for annual international summit with 150 VIP delegates.',
        status: 'new',
        createdAt: 'Today at 09:14 AM',
      },
      {
        id: 'inq-2',
        clientName: 'Satta Gbessagee',
        email: 'satta.g@gmail.com',
        phone: '+1 (202) 555-0143',
        category: 'Liberian Wedding',
        datePreference: 'December 2026 (Dry Season)',
        location: 'Robertsport Beachfront & Ducor Promenade',
        budget: '$5,000+',
        message: 'We are flying in from Washington DC for our 3-day Liberian wedding celebration.',
        status: 'contacted',
        createdAt: 'Yesterday',
      },
    ],
    proofingVaults: [
      {
        code: 'HABIMANA-2026',
        client: 'Dr. Alain K. Habimana',
        email: 'alain@habimana.rw',
        title: 'Natural Skylight Editorial Portraiture',
        date: 'July 2026',
        itemsCount: 28,
        active: true,
        pin: '8492',
        allowDownload: true,
      },
      {
        code: 'TUSCANY-VOWS',
        client: 'Elena & Matteo Rossi',
        email: 'elena@rossi.it',
        title: '3-Day Val d’Orcia Destination Wedding on 35mm',
        date: 'June 2026',
        itemsCount: 750,
        active: true,
        pin: '1940',
        allowDownload: true,
      },
      {
        code: 'GASANA-HERITAGE',
        client: 'The Gasana Dynasty',
        email: 'gasana@family.rw',
        title: 'Three Generations of Grace Studio Archive',
        date: 'May 2026',
        itemsCount: 65,
        active: true,
        pin: '7721',
        allowDownload: true,
      },
    ],
    systemSettings: {
      studio_name: 'HOMIE IMAGE STUDIO',
      studio_tagline: 'Stories, Framed Forever.',
      flagship_address: '14th Street & Tubman Blvd, Sinkor, Monrovia, Liberia',
      coastal_address: 'Robertsport Atlantic Point, Grand Cape Mount, Liberia',
      concierge_email: 'studio@homieimagestudio.com',
      studio_phone: '+231 77 000 8492 / +231 88 600 8492',
      free_shipping_threshold: '200',
      lrd_exchange_rate: '195.0',
      mtn_merchant_code: '84920',
      orange_merchant_code: '84920',
      tin_number: 'LR-TIN-84920-MONROVIA',
    },
  };
}

export function readDb(): DbSchema {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const initial = getDefaultData();
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return getDefaultData();
  }
}

export function writeDb(data: DbSchema): void {
  try {
    const tempFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempFile, DB_FILE);
  } catch (error) {
    console.error('Failed to write database file:', error);
  }
}
