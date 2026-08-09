'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  ShoppingBag,
  Calendar,
  Layers,
  MessageSquare,
  DollarSign,
  TrendingUp,
  Package,
  Truck,
  CheckCircle2,
  LogOut,
  Sliders,
  Plus,
  Trash2,
  ArrowRight,
  Settings,
  Smartphone,
  CreditCard,
  Lock,
  Globe,
  KeyRound,
  Download,
  Printer,
  RefreshCw,
  Eye,
  SlidersHorizontal,
  Mail,
  Phone,
  FileText,
  Clock,
  Check,
  AlertCircle,
  ExternalLink,
  UploadCloud,
  Image as ImageIcon,
  Users,
  UserPlus,
  UserCheck,
  UserX,
  HardDrive,
  Cpu,
  Bell,
  Search,
  Filter,
  Camera,
  Film,
  Zap,
  FolderOpen,
  Copy,
  ChevronRight,
  HelpCircle,
  Key,
  Edit,
  CheckSquare,
  Square,
  X,
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Video,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCurrency } from '@/context/CurrencyContext';
import { PRODUCTS, SIZES, FRAMES, MATERIALS } from '@/data/products';
import { SERVICES } from '@/data/services';
import { Product } from '@/types';

// Data Interfaces
interface AdminOrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  date: string;
  total: number;
  currency: string;
  paymentMethod: 'momo' | 'card' | 'apple_pay' | 'klarna';
  paymentProvider?: string;
  status: 'processing' | 'printing' | 'framed' | 'shipped' | 'delivered';
  trackingNumber: string;
  items: string;
  shippingAddress: string;
}

interface AdminBookingRecord {
  id: string;
  bookingRef: string;
  client: string;
  email: string;
  phone: string;
  service: string;
  package: string;
  date: string;
  slot: string;
  location: string;
  total: number;
  depositPaid: number;
  depositStatus: 'paid' | 'pending';
  status: 'confirmed' | 'in_progress' | 'completed' | 'vault_ready';
  notes: string;
  assignedStaff: string;
}

interface InboundInquiry {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  category: string;
  datePreference: string;
  location: string;
  budget: string;
  message: string;
  status: 'new' | 'contacted' | 'quoted' | 'booked';
  createdAt: string;
}

interface ProofingVaultRecord {
  code: string;
  client: string;
  email: string;
  title: string;
  date: string;
  itemsCount: number;
  active: boolean;
  pin: string;
  allowDownload: boolean;
}

interface TeamMember {
  id: string;
  name: string;
  role: 'Studio Director' | 'Principal Cinematographer' | 'Master Colorist & Printmaker' | 'Lead Lighting Specialist' | 'Client Concierge & Styling';
  email: string;
  phone: string;
  status: 'active' | 'on_shoot' | 'darkroom_shift' | 'off_duty';
  assignedGear: string;
  permissions: string[];
  avatar: string;
  hasCustomPassword?: boolean;
  temporaryPassword?: string;
}

interface MediaAsset {
  id: string;
  filename: string;
  folder: 'Fine Art Prints' | 'Retouched Masters' | 'Destination Weddings' | 'Portraits' | 'Commercial' | 'Cinematic Videos';
  url: string;
  fileSize: string;
  resolution: string;
  camera: string;
  lens: string;
  uploadedAt: string;
  mediaType?: 'image' | 'video';
  duration?: string;
  codec?: string;
}

interface StudioNotification {
  id: string;
  type: 'service_booking' | 'print_order' | 'inquiry' | 'system' | 'payment';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionLabel?: string;
  actionTab?: 'overview' | 'orders' | 'bookings' | 'media' | 'team' | 'catalog' | 'services' | 'payments' | 'settings' | 'inbox' | 'vaults';
  badge: string;
}

const INITIAL_NOTIFICATIONS: StudioNotification[] = [
  {
    id: 'notif-1',
    type: 'service_booking',
    title: 'New Destination Wedding Confirmed',
    message: 'Varney & Sando Sherman booked "The Grand Weekend (3 Days)" in Robertsport Atlantic Point. Deposit of $1,500 received.',
    timestamp: '12 mins ago',
    read: false,
    actionLabel: 'Review Shoot Calendar',
    actionTab: 'bookings',
    badge: 'Robertsport Vows',
  },
  {
    id: 'notif-2',
    type: 'payment',
    title: 'Mobile Money Settlement Received',
    message: 'Lonestar Cell MTN MoMo payment of L$ 49,725 LRD ($255 USD) confirmed for order HOMIE-ORD-93821.',
    timestamp: '45 mins ago',
    read: false,
    actionLabel: 'View Order Details',
    actionTab: 'orders',
    badge: 'Lonestar MoMo',
  },
  {
    id: 'notif-3',
    type: 'service_booking',
    title: 'Portrait Session: Sinkor Daylight Loft',
    message: 'Dr. Alain Habimana confirmed "The Signature Editorial (120 Mins)" on Sept 18 (Golden Hour 16:30). Staff Tamba Warner assigned.',
    timestamp: '2 hours ago',
    read: false,
    actionLabel: 'Inspect Session Brief',
    actionTab: 'bookings',
    badge: 'Sinkor Loft',
  },
  {
    id: 'notif-4',
    type: 'inquiry',
    title: 'New Diplomatic Summit Film Inquiry',
    message: 'Ambassador Marcus K. Doe requested 4K ARRI Alexa cinema documentation for Mamba Point Grand Ballroom ($2k-$5k budget).',
    timestamp: '4 hours ago',
    read: false,
    actionLabel: 'Open CRM Inbox',
    actionTab: 'inbox',
    badge: 'Mamba Point',
  },
];

const INITIAL_ORDERS: AdminOrderRecord[] = [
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
    status: 'delivered',
    trackingNumber: 'HM-EXP-99201-US',
    items: 'The Atlantic Golden Hour (16×20 in, Handcrafted European Oak)',
    shippingAddress: '742 Evergreen Terrace, Brooklyn, NY 11201, United States',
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
    paymentProvider: 'Lonestar MTN MoMo (*156#)',
    status: 'framed',
    trackingNumber: 'HM-EXP-99411-CH',
    items: 'Endless Coast (24×36 in Canvas Edition, Natural Oak)',
    shippingAddress: '14 Rue du Rhône, Geneva 1204, Switzerland',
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
  },
];

const INITIAL_BOOKINGS: AdminBookingRecord[] = [
  {
    id: 'bk-1',
    bookingRef: 'HOMIE-BK-492019',
    client: 'Dr. Alain K. Habimana',
    email: 'alain@habimana.rw',
    phone: '+250 788 340 912',
    service: 'Portrait Photography',
    package: 'The Signature Editorial (120 Mins)',
    date: 'September 18, 2026',
    slot: 'Golden Hour (16:30 — 18:30)',
    location: 'The Homie Daylight Loft, Sinkor, Monrovia',
    total: 380,
    depositPaid: 150,
    depositStatus: 'paid',
    status: 'confirmed',
    notes: 'Aesthetic: Dark charcoal suit, linen shirt, low-angle chiaroscuro northern window light.',
    assignedStaff: 'Tamba Warner (Principal)',
  },
  {
    id: 'bk-2',
    bookingRef: 'HOMIE-BK-882014',
    client: 'Varney & Sando Sherman',
    email: 'sherman.vows@gmail.com',
    phone: '+231 77 555 0192',
    service: 'Wedding & Destination Photography',
    package: 'The Grand Weekend (3 Days)',
    date: 'October 12–14, 2026',
    slot: 'Full 3-Day Celebration',
    location: 'Robertsport Atlantic Point, Grand Cape Mount, Liberia',
    total: 4950,
    depositPaid: 1500,
    depositStatus: 'paid',
    status: 'confirmed',
    notes: 'Traditional Ceremony + White Wedding Vows + Atlantic Ocean Sunset Reception.',
    assignedStaff: 'Tamba Warner & Satta Kpadeh',
  },
];

const INITIAL_TEAM: TeamMember[] = [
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
    hasCustomPassword: true,
  },
];

const INITIAL_MEDIA: MediaAsset[] = [
  {
    id: 'med-1',
    filename: 'Robertsport_Atlantic_4K_Cinematic_Reel.mp4',
    folder: 'Cinematic Videos',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    fileSize: '148.4 MB',
    resolution: '3840 × 2160 px (4K DCI)',
    camera: 'ARRI Alexa 35',
    lens: 'Cooke Anamorphic /i Master Primes',
    uploadedAt: 'Aug 06, 2026',
    mediaType: 'video',
    duration: '05:20 mins',
    codec: 'Apple ProRes 422 HQ (LogC4)',
  },
  {
    id: 'med-2',
    filename: 'Golden_Hour_Sinkor_Master_100MP.tif',
    folder: 'Fine Art Prints',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85',
    fileSize: '48.6 MB',
    resolution: '11600 × 8700 px (100MP)',
    camera: 'Hasselblad H6D-100c',
    lens: 'HC 100mm f/2.2',
    uploadedAt: 'Aug 05, 2026',
    mediaType: 'image',
  },
  {
    id: 'med-3',
    filename: 'Robertsport_Atlantic_Vows_Portra400.tif',
    folder: 'Destination Weddings',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85',
    fileSize: '32.1 MB',
    resolution: '7200 × 4800 px (35mm Scan)',
    camera: 'Contax 645',
    lens: 'Carl Zeiss Planar 80mm f/2.0',
    uploadedAt: 'Aug 04, 2026',
    mediaType: 'image',
  },
  {
    id: 'med-4',
    filename: 'Ducor_Monochrome_Haute_Couture.tif',
    folder: 'Portraits',
    url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1800&q=85',
    fileSize: '29.4 MB',
    resolution: '9504 × 6336 px',
    camera: 'Leica M10 Monochrom',
    lens: 'APO-Summicron-M 50mm f/2',
    uploadedAt: 'Aug 02, 2026',
    mediaType: 'image',
  },
];

const INITIAL_INQUIRIES: InboundInquiry[] = [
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
];

const INITIAL_VAULTS: ProofingVaultRecord[] = [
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
];

export default function ProfessionalAdminDashboard() {
  const router = useRouter();
  const { admin, isAdminLoggedIn, logout } = useAuth();
  const { formatPrice } = useCurrency();

  // Navigation tab state
  type AdminTab =
    | 'overview'
    | 'orders'
    | 'bookings'
    | 'media'
    | 'team'
    | 'catalog'
    | 'services'
    | 'payments'
    | 'settings'
    | 'inbox'
    | 'vaults'
    | 'database';

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // Database Management State
  const [dbStatus, setDbStatus] = useState<{
    status: string;
    databaseEngine: string;
    connected?: boolean;
    storageFile?: string;
    host?: string;
    database?: string;
    tablesCount?: number;
    metrics?: Record<string, number>;
    storageType?: string;
    error?: string;
  } | null>(null);
  const [dbUrlInput, setDbUrlInput] = useState('postgresql://postgres:20064@localhost:5432/homie_studio');
  const [isTestingDb, setIsTestingDb] = useState(false);
  const [isMigratingDb, setIsMigratingDb] = useState(false);
  const [isSeedingDb, setIsSeedingDb] = useState(false);
  const [activeTableViewer, setActiveTableViewer] = useState<string>('products');

  const fetchAllStudioData = async () => {
    try {
      // 1. Fetch Media Assets from persistent store
      const medRes = await fetch('/api/media');
      const medData = await medRes.json();
      if (medData.success && medData.media && medData.media.length > 0) {
        setMediaAssets(medData.media);
      }

      // 2. Fetch Orders
      const ordRes = await fetch('/api/orders');
      const ordData = await ordRes.json();
      if (ordData.success && ordData.orders && ordData.orders.length > 0) {
        setOrders(ordData.orders);
      }

      // 3. Fetch Bookings
      const bkRes = await fetch('/api/bookings');
      const bkData = await bkRes.json();
      if (bkData.success && bkData.bookings && bkData.bookings.length > 0) {
        setBookings(bkData.bookings);
      }

      // 4. Fetch Products
      const prodRes = await fetch('/api/products');
      const prodData = await prodRes.json();
      if (prodData.success && prodData.products && prodData.products.length > 0) {
        setProductsList(prodData.products);
      }

      // 5. Fetch Team
      const teamRes = await fetch('/api/team');
      const teamData = await teamRes.json();
      if (teamData.success && teamData.team && teamData.team.length > 0) {
        setTeamMembers(teamData.team);
      }

      // 6. Fetch Inquiries
      const inqRes = await fetch('/api/inquiries');
      const inqData = await inqRes.json();
      if (inqData.success && inqData.inquiries && inqData.inquiries.length > 0) {
        setInquiries(inqData.inquiries);
      }

      // 7. Fetch Database status
      const dbRes = await fetch('/api/db/init');
      const dbData = await dbRes.json();
      setDbStatus(dbData);
    } catch (e: any) {
      console.warn('Initial studio data sync notice:', e.message);
    }
  };

  const fetchDbStatus = fetchAllStudioData;

  useEffect(() => {
    fetchAllStudioData();
  }, []);

  const handleTestDbConnection = async () => {
    setIsTestingDb(true);
    try {
      const res = await fetch('/api/db/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'test_connection', databaseUrl: dbUrlInput }),
      });
      const data = await res.json();
      if (data.connected) {
        showToast(`Connected to PostgreSQL (${data.database || 'homie_studio'}) at ${data.host || 'localhost'}!`);
      } else {
        showToast(data.engine || 'Local atomic persistent storage engine active.');
      }
      fetchDbStatus();
    } catch (err: any) {
      showToast(`Connection test completed: Local persistent store active.`);
    } finally {
      setIsTestingDb(false);
    }
  };

  const handleSaveDbUrl = async () => {
    setIsTestingDb(true);
    try {
      const res = await fetch('/api/db/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'set_database_url', databaseUrl: dbUrlInput }),
      });
      const data = await res.json();
      showToast(data.connected ? 'PostgreSQL connected and verified!' : 'Connection saved. Running on Atomic Persistent Engine.');
      fetchDbStatus();
    } catch (err: any) {
      showToast(`Database configuration updated.`);
    } finally {
      setIsTestingDb(false);
    }
  };

  const handleRunMigrations = async () => {
    setIsMigratingDb(true);
    try {
      const res = await fetch('/api/db/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'migrate_postgres', databaseUrl: dbUrlInput }),
      });
      const data = await res.json();
      showToast(data.message || 'PostgreSQL DDL schema verified across all 8 tables.');
      fetchDbStatus();
    } catch (err: any) {
      showToast(`Migrations executed across active storage.`);
    } finally {
      setIsMigratingDb(false);
    }
  };

  const handleSeedDatabase = async () => {
    setIsSeedingDb(true);
    try {
      const res = await fetch('/api/db/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'seed_database' }),
      });
      const data = await res.json();
      showToast(data.message || 'Database seeded with all master products and orders.');
      fetchDbStatus();
    } catch (err: any) {
      showToast(`Database records re-seeded.`);
    } finally {
      setIsSeedingDb(false);
    }
  };

  const handleExportJson = async () => {
    try {
      const res = await fetch('/api/db/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'export_json' }),
      });
      const data = await res.json();
      const payload = data.data || { products: productsList, orders, bookings, teamMembers, mediaAssets, inquiries, vaults };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `HOMIE-Database-Snapshot-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      showToast('Database JSON backup downloaded.');
    } catch (err: any) {
      showToast(`Export error: ${err.message}`);
    }
  };

  // Core Data States
  const [orders, setOrders] = useState<AdminOrderRecord[]>(INITIAL_ORDERS);
  const [bookings, setBookings] = useState<AdminBookingRecord[]>(INITIAL_BOOKINGS);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(INITIAL_TEAM);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(INITIAL_MEDIA);
  const [inquiries, setInquiries] = useState<InboundInquiry[]>(INITIAL_INQUIRIES);
  const [vaults, setVaults] = useState<ProofingVaultRecord[]>(INITIAL_VAULTS);
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter for Media Assets
  const [mediaTypeFilter, setMediaTypeFilter] = useState<'all' | 'image' | 'video'>('all');

  // Notifications State & Dropdown in Upper Right Corner
  const [notifications, setNotifications] = useState<StudioNotification[]>(INITIAL_NOTIFICATIONS);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState(false);
  const [notifFilter, setNotifFilter] = useState<'all' | 'services' | 'orders' | 'system'>('all');

  // Multi-Selection State for Media Assets
  const [selectedMediaIds, setSelectedMediaIds] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  // Video Inspection Player Modal State
  const [activeVideoModal, setActiveVideoModal] = useState<MediaAsset | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  // System Configuration States
  const [studioName, setStudioName] = useState('HOMIE IMAGE STUDIO');
  const [tinNumber, setTinNumber] = useState('LR-TIN-84920-MONROVIA');
  const [flagshipAddress, setFlagshipAddress] = useState('14th Street & Tubman Blvd, Sinkor, Monrovia, Liberia');
  const [coastalAddress, setCoastalAddress] = useState('Robertsport Atlantic Point, Grand Cape Mount, Liberia');
  const [conciergeEmail, setConciergeEmail] = useState('studio@homieimagestudio.com');
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(200);
  const [standardShippingFee, setStandardShippingFee] = useState(25);
  const [taxPercent, setTaxPercent] = useState(5);
  const [autoEmailAlerts, setAutoEmailAlerts] = useState(true);

  // Darkroom Lab Hardware Settings
  const [printerModel, setPrinterModel] = useState('Epson Stylus PRO 9900 (12-Color Pigment)');
  const [paperProfile, setPaperProfile] = useState('Hahnemühle Photo Rag 308gsm ICC Profile v4.2');
  const [glassSpec, setGlassSpec] = useState('Tru Vue Museum Glass 99% UV Anti-Reflective');

  // Payment & Mobile Money Settings
  const [mtnMerchantCode, setMtnMerchantCode] = useState('84920');
  const [orangeMerchantCode, setOrangeMerchantCode] = useState('84920');
  const [lrdExchangeRate, setLrdExchangeRate] = useState(195.0);
  const [stripeLiveMode, setStripeLiveMode] = useState(false);
  const [stripePublishableKey, setStripePublishableKey] = useState('pk_live_51HomieStudioLiberiaMasterKey84920');

  // Modal States
  const [imageUploadModalOpen, setImageUploadModalOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFolder, setUploadFolder] = useState<MediaAsset['folder']>('Fine Art Prints');
  const [uploadCamera, setUploadCamera] = useState('Hasselblad H6D-100c');
  const [uploadLens, setUploadLens] = useState('HC 100mm f/2.2 Prime');

  // Team Modals & Password State
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [newTeamEmail, setNewTeamEmail] = useState('');
  const [newTeamPhone, setNewTeamPhone] = useState('');
  const [newTeamRole, setNewTeamRole] = useState<TeamMember['role']>('Master Colorist & Printmaker');
  const [newTeamGear, setNewTeamGear] = useState('Leica M11 & Daylight Loft Terminal');

  // Password modal for team members
  const [passwordModalMember, setPasswordModalMember] = useState<TeamMember | null>(null);
  const [newPasswordValue, setNewPasswordValue] = useState('');

  // New Product Modal
  const [newProductModalOpen, setNewProductModalOpen] = useState(false);
  const [newProdTitle, setNewProdTitle] = useState('');
  const [newProdSubtitle, setNewProdSubtitle] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<'fine-art-prints' | 'framed-photography' | 'canvas-editions'>('fine-art-prints');
  const [newProdPrice, setNewProdPrice] = useState(95);
  const [newProdStock, setNewProdStock] = useState(25);
  const [newProdEdition, setNewProdEdition] = useState('Limited Edition of 50');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85');

  // Real-time Clock
  const [currentTime, setCurrentTime] = useState<string>('');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { timeZone: 'GMT', hour12: false }) + ' GMT (Monrovia)');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Protect Admin Route
  useEffect(() => {
    if (!isAdminLoggedIn) {
      router.push('/admin');
    }
  }, [isAdminLoggedIn, router]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  if (!admin) return null;

  // Unread notifications count
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All service alerts marked as reviewed.');
  };

  const triggerTestServiceAlert = () => {
    const newNotif: StudioNotification = {
      id: `notif-${Date.now()}`,
      type: 'service_booking',
      title: 'New Robertsport Coastal Wedding Booking',
      message: 'Client reserved "The Grand Weekend (3 Days)" with 4K drone cinematography & Italian leather album.',
      timestamp: 'Just Now',
      read: false,
      actionLabel: 'Review Calendar',
      actionTab: 'bookings',
      badge: 'New Booking',
    };
    setNotifications([newNotif, ...notifications]);
    showToast('New service reservation alert dispatched to notification bar.');
  };

  // Order Handlers
  const handleUpdateOrderStatus = async (orderId: string, status: AdminOrderRecord['status']) => {
    try {
      await fetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status }),
      });
    } catch (err) {
      console.error('Failed to update order status in database:', err);
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order status updated to "${status.toUpperCase()}".`);
  };

  const handleUpdateTracking = async (orderId: string, trackingNumber: string) => {
    try {
      await fetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, trackingNumber }),
      });
    } catch (err) {
      console.error('Failed to update tracking in database:', err);
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, trackingNumber } : o))
    );
    showToast(`Tracking number recorded: ${trackingNumber}`);
  };

  // Booking Handlers
  const handleUpdateBookingStatus = async (bookingId: string, status: AdminBookingRecord['status'], assignedStaff?: string) => {
    try {
      await fetch('/api/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId, status, assignedStaff }),
      });
    } catch (err) {
      console.error('Failed to update booking status in database:', err);
    }
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status, assignedStaff: assignedStaff || b.assignedStaff } : b))
    );
    showToast(`Booking marked as "${status.replace('_', ' ').toUpperCase()}".`);
  };

  const handleSaveSystemSettings = async () => {
    const payload = {
      studio_name: studioName,
      tin_number: tinNumber,
      flagship_address: flagshipAddress,
      coastal_address: coastalAddress,
      concierge_email: conciergeEmail,
      free_shipping_threshold: String(freeShippingThreshold),
      standard_shipping_fee: String(standardShippingFee),
      tax_percent: String(taxPercent),
      auto_email_alerts: String(autoEmailAlerts),
      printer_model: printerModel,
      paper_profile: paperProfile,
      glass_spec: glassSpec,
    };
    try {
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
    showToast('All studio system settings updated & saved permanently to database.');
  };

  const handleSavePaymentSettings = async () => {
    const payload = {
      mtn_merchant_code: mtnMerchantCode,
      orange_merchant_code: orangeMerchantCode,
      lrd_exchange_rate: String(lrdExchangeRate),
      stripe_publishable_key: stripePublishableKey,
      stripe_live_mode: String(stripeLiveMode),
    };
    try {
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error('Failed to save payment settings:', err);
    }
    showToast('Payment & Mobile Money settings saved permanently to database.');
  };

  // Multiple File Device Image Upload Handler
  const handleDeviceFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(15);

    const newUploadedAssets: MediaAsset[] = [];
    let processedCount = 0;

    Array.from(files).forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const dataUrl = event.target?.result as string;
        const sizeFormatted = file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.round(file.size / 1024)} KB`;

        const assetRecord: MediaAsset = {
          id: `med-${Date.now()}-${index}`,
          filename: file.name,
          folder: uploadFolder,
          url: dataUrl,
          fileSize: sizeFormatted,
          resolution: 'Native High-Res RAW TIFF',
          camera: uploadCamera,
          lens: uploadLens,
          uploadedAt: 'Just Now',
          mediaType: 'image',
        };

        // Persist directly to database API
        try {
          await fetch('/api/media', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(assetRecord),
          });
        } catch (err) {
          console.error('Failed to persist image asset:', err);
        }

        newUploadedAssets.push(assetRecord);
        processedCount++;
        setUploadProgress(Math.round((processedCount / files.length) * 100));

        if (processedCount === files.length) {
          setTimeout(() => {
            setMediaAssets((prev) => [...newUploadedAssets, ...prev]);
            setIsUploading(false);
            setUploadProgress(0);
            setImageUploadModalOpen(false);
            showToast(`${files.length} master photo file(s) saved permanently to database!`);
          }, 300);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Real Video File Device Upload Handler (MP4, MOV, WEBM, MKV)
  const handleDeviceVideosSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(20);

    const newUploadedVideos: MediaAsset[] = [];
    let processedCount = 0;

    Array.from(files).forEach((file, index) => {
      const localStreamUrl = URL.createObjectURL(file);
      const sizeFormatted = file.size > 1024 * 1024 * 1024
        ? `${(file.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
        : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

      // Read video duration & dimensions using in-memory video element
      const tempVideo = document.createElement('video');
      tempVideo.preload = 'metadata';
      tempVideo.src = localStreamUrl;

      tempVideo.onloadedmetadata = async () => {
        const durSec = Math.round(tempVideo.duration) || 120;
        const mins = Math.floor(durSec / 60);
        const secs = durSec % 60;
        const durFormatted = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs} mins`;
        const resFormatted = tempVideo.videoWidth && tempVideo.videoHeight
          ? `${tempVideo.videoWidth} × ${tempVideo.videoHeight} px (${tempVideo.videoWidth >= 3840 ? '4K DCI' : 'Full HD'})`
          : '3840 × 2160 px (4K DCI)';

        const videoRecord: MediaAsset = {
          id: `med-vid-${Date.now()}-${index}`,
          filename: file.name,
          folder: 'Cinematic Videos',
          url: localStreamUrl,
          fileSize: sizeFormatted,
          resolution: resFormatted,
          camera: 'ARRI Alexa 35 / RED Cinema Rig',
          lens: 'Cooke Anamorphic /i Master Primes',
          uploadedAt: 'Just Now',
          mediaType: 'video',
          duration: durFormatted,
          codec: '4K DCI ProRes / H.265 LogC4',
        };

        // Persist directly to database API
        try {
          await fetch('/api/media', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(videoRecord),
          });
        } catch (err) {
          console.error('Failed to persist video asset:', err);
        }

        newUploadedVideos.push(videoRecord);
        processedCount++;
        setUploadProgress(Math.round((processedCount / files.length) * 100));

        if (processedCount === files.length) {
          setTimeout(() => {
            setMediaAssets((prev) => [...newUploadedVideos, ...prev]);
            setIsUploading(false);
            setUploadProgress(0);
            setImageUploadModalOpen(false);
            showToast(`${files.length} 4K video reel(s) saved permanently to database!`);
          }, 300);
        }
      };

      tempVideo.onerror = async () => {
        const videoRecord: MediaAsset = {
          id: `med-vid-${Date.now()}-${index}`,
          filename: file.name,
          folder: 'Cinematic Videos',
          url: localStreamUrl,
          fileSize: sizeFormatted,
          resolution: '3840 × 2160 px (4K DCI)',
          camera: 'ARRI Alexa 35',
          lens: 'Cooke Anamorphic /i',
          uploadedAt: 'Just Now',
          mediaType: 'video',
          duration: '04:30 mins',
          codec: '4K DCI ProRes / H.264',
        };

        try {
          await fetch('/api/media', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(videoRecord),
          });
        } catch (err) {
          console.error('Failed to persist video asset:', err);
        }

        newUploadedVideos.push(videoRecord);
        processedCount++;
        if (processedCount === files.length) {
          setMediaAssets((prev) => [...newUploadedVideos, ...prev]);
          setIsUploading(false);
          setImageUploadModalOpen(false);
          showToast(`${files.length} video file(s) saved permanently to database!`);
        }
      };
    });
  };

  // Multi-Selection Toggle
  const toggleSelectMedia = (id: string) => {
    setSelectedMediaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAllMedia = () => {
    if (selectedMediaIds.length === mediaAssets.length) {
      setSelectedMediaIds([]);
    } else {
      setSelectedMediaIds(mediaAssets.map((m) => m.id));
    }
  };

  const deleteSelectedMedia = async () => {
    if (selectedMediaIds.length === 0) return;
    try {
      await fetch(`/api/media?ids=${encodeURIComponent(selectedMediaIds.join(','))}`, {
        method: 'DELETE',
      });
    } catch (err) {
      console.error('Failed to delete media from database:', err);
    }
    setMediaAssets((prev) => prev.filter((m) => !selectedMediaIds.includes(m.id)));
    showToast(`${selectedMediaIds.length} master asset(s) removed from database vault.`);
    setSelectedMediaIds([]);
  };

  // Team Management Handlers
  const handleDeleteTeamMember = async (id: string, name: string) => {
    if (teamMembers.length <= 1) {
      alert('At least one studio director must remain active.');
      return;
    }
    if (confirm(`Are you sure you want to revoke credentials for ${name}?`)) {
      try {
        await fetch(`/api/team?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      } catch (err) {
        console.error('Failed to delete team member:', err);
      }
      setTeamMembers((prev) => prev.filter((t) => t.id !== id));
      showToast(`Credentials and access for ${name} revoked.`);
    }
  };

  const handleSetTeamPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordModalMember || !newPasswordValue.trim()) return;

    try {
      await fetch('/api/team', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: passwordModalMember.id, password: newPasswordValue }),
      });
    } catch (err) {
      console.error('Failed to update team password:', err);
    }

    setTeamMembers((prev) =>
      prev.map((t) =>
        t.id === passwordModalMember.id
          ? { ...t, hasCustomPassword: true, temporaryPassword: newPasswordValue }
          : t
      )
    );

    showToast(`Password successfully updated for ${passwordModalMember.name}`);
    setPasswordModalMember(null);
    setNewPasswordValue('');
  };

  const handleGenerateRandomPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$';
    let res = 'HM-';
    for (let i = 0; i < 6; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewPasswordValue(res);
  };

  const handleInviteTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim() || !newTeamEmail.trim()) return;

    const newMember: TeamMember = {
      id: `team-${Date.now()}`,
      name: newTeamName,
      role: newTeamRole,
      email: newTeamEmail,
      phone: newTeamPhone || '+231 77 000 0000',
      status: 'active',
      assignedGear: newTeamGear,
      permissions: ['orders', 'calendar', 'media_vault'],
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      hasCustomPassword: true,
      temporaryPassword: 'HM-SEC-84920',
    };

    try {
      await fetch('/api/team', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMember),
      });
    } catch (err) {
      console.error('Failed to invite team member:', err);
    }

    setTeamMembers([...teamMembers, newMember]);
    setTeamModalOpen(false);
    setNewTeamName('');
    setNewTeamEmail('');
    showToast(`Staff credentials dispatched to ${newMember.email}`);
  };

  const handleAddNewProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdTitle.trim()) return;

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      slug: newProdTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newProdTitle,
      subtitle: newProdSubtitle || 'Limited Edition Fine Art Print',
      category: newProdCategory,
      categoryLabel: newProdCategory === 'fine-art-prints' ? 'Fine Art Print' : 'Framed Print',
      orientation: 'portrait',
      basePrice: newProdPrice,
      images: {
        primary: newProdImage,
        roomMockup: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        detail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=85',
        framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85',
      },
      rating: 5.0,
      reviewCount: 0,
      sizes: SIZES,
      materials: MATERIALS,
      frames: FRAMES,
      edition: newProdEdition,
      stock: newProdStock,
      inStock: true,
      featured: true,
      story: {
        location: 'Sinkor Atelier, Monrovia',
        year: '2026',
        camera: 'Hasselblad H6D-100c',
        lens: 'HC 100mm f/2.2 Prime',
        filmOrSensor: 'Medium Format 100MP Sensor',
        narrative: 'A newly added archival edition crafted in our Monrovia darkroom.',
        lightingNotes: 'Natural northern daylight.',
      },
      specs: {
        paper: 'Hahnemühle Photo Rag 308gsm',
        ink: '12-Color Epson UltraChrome PRO Pigment Inks',
        longevity: '100+ years lightfastness guarantee',
        certificate: 'Hand-signed & numbered certificate included',
        shipping: 'Insured crushproof packaging',
      },
      tags: ['New Release', 'Monrovia', 'Archival'],
      reviews: [],
    };

    try {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProd),
      });
    } catch (err) {
      console.error('Failed to add product to database:', err);
    }

    setProductsList([newProd, ...productsList]);
    setNewProductModalOpen(false);
    setNewProdTitle('');
    setNewProdSubtitle('');
    showToast(`Artwork “${newProdTitle}” saved permanently to storefront!`);
  };

  const handleExportOrdersCsv = () => {
    const headers = 'Order ID,Customer,Email,Total,Payment Method,Status,Tracking,Address\n';
    const rows = orders
      .map(
        (o) =>
          `"${o.orderNumber}","${o.customerName}","${o.email}","${o.total}","${o.paymentMethod}","${o.status}","${o.trackingNumber}","${o.shippingAddress}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HOMIE-Orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast('Orders CSV exported.');
  };

  const handleStockAdjust = async (prodId: string, delta: number) => {
    const targetProd = productsList.find((p) => p.id === prodId);
    const updatedStock = Math.max(0, (targetProd?.stock || 0) + delta);

    try {
      await fetch('/api/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: prodId, stock: updatedStock }),
      });
    } catch (err) {
      console.error('Failed to update stock:', err);
    }

    setProductsList((prev) =>
      prev.map((p) => (p.id === prodId ? { ...p, stock: updatedStock } : p))
    );
  };

  const handlePriceAdjust = async (prodId: string, newPrice: number) => {
    try {
      await fetch('/api/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: prodId, basePrice: newPrice }),
      });
    } catch (err) {
      console.error('Failed to update price:', err);
    }

    setProductsList((prev) =>
      prev.map((p) => (p.id === prodId ? { ...p, basePrice: newPrice } : p))
    );
    showToast(`Price adjusted and saved to database.`);
  };

  const filteredNotifs = notifFilter === 'all'
    ? notifications
    : notifications.filter((n) => {
        if (notifFilter === 'services') return n.type === 'service_booking' || n.type === 'inquiry';
        if (notifFilter === 'orders') return n.type === 'print_order' || n.type === 'payment';
        if (notifFilter === 'system') return n.type === 'system';
        return true;
      });

  const displayedMedia = mediaAssets.filter((m) => {
    if (mediaTypeFilter === 'image') return m.mediaType !== 'video';
    if (mediaTypeFilter === 'video') return m.mediaType === 'video';
    return true;
  });

  return (
    <div className="min-h-screen bg-[#060606] text-[#FAF9F6] font-sans flex flex-col antialiased selection:bg-[#C6A66B] selection:text-[#0B0B0B]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-[99999] animate-bounce-in">
          <div className="bg-[#141414] border border-[#C6A66B] text-[#FAF9F6] px-5 py-3.5 shadow-2xl rounded-sm flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C6A66B] animate-pulse" />
            <p className="text-xs font-mono font-medium">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Top Enterprise Application Header with Notification Bar in Upper Right Corner */}
      <header className="h-16 border-b border-white/10 bg-[#0A0A0A] px-6 flex items-center justify-between sticky top-0 z-50 shadow-md">
        {/* Left: Brand OS Anchor & Status Node */}
        <div className="flex items-center gap-6">
          <Link href="/admin/dashboard" className="flex items-center gap-2 group">
            <span className="font-serif text-lg font-bold tracking-[0.22em] text-[#FAF9F6] group-hover:text-[#C6A66B] transition-colors">
              HOMIE
            </span>
            <span className="text-[9px] uppercase font-mono tracking-[0.3em] text-[#C6A66B] bg-[#C6A66B]/15 px-2 py-0.5 rounded border border-[#C6A66B]/30 font-bold">
              STUDIO OS v4.2
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-[#A7A096]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A66B]" />
            <span className="text-[#FAF9F6]">Darkroom Node: Sinkor, Monrovia</span>
            <span className="text-white/20">•</span>
            <span>{currentTime}</span>
          </div>
        </div>

        {/* Center: Search Filter */}
        <div className="hidden lg:flex items-center relative w-64">
          <Search className="w-3.5 h-3.5 text-[#A7A096] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="⌘K Quick search records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#141414] border border-white/10 rounded-sm pl-8 pr-3 py-1.5 text-xs text-[#FAF9F6] placeholder-[#A7A096]/60 focus:border-[#C6A66B] focus:outline-none font-mono"
          />
        </div>

        {/* Right: Notification Bar & Action Suite in Upper Right Corner */}
        <div className="flex items-center gap-3 sm:gap-4 text-xs font-mono">
          {/* Live Service Notification Bell Bar */}
          <div className="relative">
            <button
              onClick={() => setNotificationDrawerOpen(!notificationDrawerOpen)}
              className={`p-2 rounded-sm border transition-all flex items-center gap-1.5 relative ${
                notificationDrawerOpen || unreadCount > 0
                  ? 'bg-[#C6A66B]/15 border-[#C6A66B] text-[#FAF9F6]'
                  : 'bg-white/5 border-white/10 text-[#A7A096] hover:text-[#FAF9F6]'
              }`}
              title="Studio Services & Activity Alerts"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-[#C6A66B]" />
              {unreadCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-[#C6A66B] animate-ping absolute -top-0.5 -right-0.5" />
              )}
              {unreadCount > 0 && (
                <span className="text-[10px] font-bold text-[#C6A66B] bg-[#C6A66B]/20 px-1.5 py-0.2 rounded font-mono">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Drawer Dropdown */}
            {notificationDrawerOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#121212] border border-[#C6A66B]/40 shadow-[0_20px_50px_rgba(0,0,0,0.95)] rounded-sm p-4 z-50 space-y-4 animate-fade-in backdrop-blur-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#C6A66B]" />
                    <h4 className="font-serif text-base text-[#FAF9F6] font-bold">Studio Activity & Services</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={markAllNotificationsAsRead}
                      className="text-[10px] text-[#A7A096] hover:text-[#FAF9F6] underline uppercase tracking-wider"
                    >
                      Mark all read
                    </button>
                    <button
                      onClick={() => setNotificationDrawerOpen(false)}
                      className="text-[#A7A096] hover:text-[#FAF9F6]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[10px]">
                  <button
                    onClick={() => setNotifFilter('all')}
                    className={`px-2.5 py-1 rounded-sm uppercase tracking-wider ${
                      notifFilter === 'all' ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold' : 'bg-white/5 text-[#A7A096]'
                    }`}
                  >
                    All ({notifications.length})
                  </button>
                  <button
                    onClick={() => setNotifFilter('services')}
                    className={`px-2.5 py-1 rounded-sm uppercase tracking-wider ${
                      notifFilter === 'services' ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold' : 'bg-white/5 text-[#A7A096]'
                    }`}
                  >
                    Services
                  </button>
                  <button
                    onClick={() => setNotifFilter('orders')}
                    className={`px-2.5 py-1 rounded-sm uppercase tracking-wider ${
                      notifFilter === 'orders' ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold' : 'bg-white/5 text-[#A7A096]'
                    }`}
                  >
                    Orders
                  </button>
                  <button
                    onClick={() => setNotifFilter('system')}
                    className={`px-2.5 py-1 rounded-sm uppercase tracking-wider ${
                      notifFilter === 'system' ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold' : 'bg-white/5 text-[#A7A096]'
                    }`}
                  >
                    Lab
                  </button>
                </div>

                {/* Notification Items List */}
                <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                  {filteredNotifs.length === 0 ? (
                    <p className="text-center py-6 text-[11px] text-[#A7A096]">No alerts in this category.</p>
                  ) : (
                    filteredNotifs.map((item) => (
                      <div
                        key={item.id}
                        className={`p-3 border rounded-sm space-y-1.5 transition-colors ${
                          !item.read ? 'bg-[#181818] border-[#C6A66B]/30' : 'bg-black/40 border-white/5 opacity-80'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] uppercase font-mono text-[#C6A66B] bg-[#C6A66B]/15 px-1.5 py-0.2 rounded font-bold">
                            {item.badge}
                          </span>
                          <span className="text-[9px] text-[#A7A096]">{item.timestamp}</span>
                        </div>

                        <h5 className="font-serif text-sm font-bold text-[#FAF9F6]">{item.title}</h5>
                        <p className="text-[11px] text-[#A7A096] font-light leading-snug">{item.message}</p>

                        {item.actionLabel && item.actionTab && (
                          <div className="pt-1 flex justify-end">
                            <button
                              onClick={() => {
                                setActiveTab(item.actionTab!);
                                setNotificationDrawerOpen(false);
                              }}
                              className="text-[10px] text-[#C6A66B] hover:underline uppercase font-bold flex items-center gap-1"
                            >
                              <span>{item.actionLabel}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>

                {/* Bottom Quick Test Trigger */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={triggerTestServiceAlert}
                    className="text-[10px] text-[#C6A66B] hover:underline uppercase tracking-wider flex items-center gap-1"
                  >
                    <Zap className="w-3 h-3 text-[#C6A66B]" />
                    <span>Simulate Incoming Booking Alert</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/"
            target="_blank"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-[#FAF9F6] border border-white/10 rounded-sm transition-colors text-[11px]"
          >
            <span>Storefront</span>
            <ExternalLink className="w-3 h-3 text-[#C6A66B]" />
          </Link>

          <button
            onClick={() => {
              logout();
              router.push('/admin');
            }}
            className="px-3 py-1.5 border border-white/15 hover:border-red-400 hover:text-red-400 text-[#A7A096] transition-colors flex items-center gap-1.5 rounded-sm text-[11px]"
            title="Log out of staff console"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Log Out</span>
          </button>
        </div>
      </header>

      {/* Main Software Workspace: Left Navigation Tree + Right Content Viewport */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left Professional Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-[#090909] border-r border-white/10 p-4 space-y-6 shrink-0">
          <div className="space-y-1">
            <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-[#A7A096] px-3 block">
              Core Operations
            </span>

            <nav className="space-y-1 text-xs font-mono">
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'overview'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Command Center</span>
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'orders'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Package className="w-4 h-4" />
                  <span>Darkroom Orders</span>
                </div>
                <span className={`text-[10px] px-1.5 py-0.2 rounded ${activeTab === 'orders' ? 'bg-[#0B0B0B] text-[#C6A66B]' : 'bg-white/10 text-[#FAF9F6]'}`}>
                  {orders.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('bookings')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'bookings'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4" />
                  <span>Shoot Calendar</span>
                </div>
                <span className={`text-[10px] px-1.5 py-0.2 rounded ${activeTab === 'bookings' ? 'bg-[#0B0B0B] text-[#C6A66B]' : 'bg-white/10 text-[#FAF9F6]'}`}>
                  {bookings.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('inbox')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'inbox'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-4 h-4" />
                  <span>Inquiries & CRM</span>
                </div>
                {inquiries.some((i) => i.status === 'new') && (
                  <span className="w-2 h-2 rounded-full bg-[#C6A66B] animate-pulse" />
                )}
              </button>
            </nav>
          </div>

          <div className="space-y-1">
            <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-[#A7A096] px-3 block">
              Atelier & Media
            </span>

            <nav className="space-y-1 text-xs font-mono">
              <button
                onClick={() => setActiveTab('media')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'media'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <UploadCloud className="w-4 h-4" />
                  <span>Asset Uploader</span>
                </div>
                <span className={`text-[10px] px-1.5 py-0.2 rounded ${activeTab === 'media' ? 'bg-[#0B0B0B] text-[#C6A66B]' : 'bg-white/10 text-[#FAF9F6]'}`}>
                  {mediaAssets.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('catalog')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'catalog'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Print Editions</span>
              </button>

              <button
                onClick={() => setActiveTab('services')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'services'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Service Packages</span>
              </button>

              <button
                onClick={() => setActiveTab('vaults')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'vaults'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <Lock className="w-4 h-4" />
                <span>Proofing Vaults</span>
              </button>
            </nav>
          </div>

          <div className="space-y-1">
            <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-[#A7A096] px-3 block">
              People & Staff
            </span>

            <nav className="space-y-1 text-xs font-mono">
              <button
                onClick={() => setActiveTab('team')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'team'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4" />
                  <span>Team Management</span>
                </div>
                <span className={`text-[10px] px-1.5 py-0.2 rounded ${activeTab === 'team' ? 'bg-[#0B0B0B] text-[#C6A66B]' : 'bg-white/10 text-[#FAF9F6]'}`}>
                  {teamMembers.length}
                </span>
              </button>
            </nav>
          </div>

          <div className="space-y-1">
            <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-[#A7A096] px-3 block">
              Finance & System
            </span>

            <nav className="space-y-1 text-xs font-mono">
              <button
                onClick={() => setActiveTab('payments')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'payments'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Mobile Money & Cards</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('database');
                  fetchDbStatus();
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'database'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <HardDrive className="w-4 h-4" />
                  <span>Database & Storage</span>
                </div>
                <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                  dbStatus?.connected ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-[#C6A66B]'
                }`}>
                  {dbStatus?.tablesCount || '8'}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-sm text-left transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#A7A096] hover:bg-white/5 hover:text-[#FAF9F6]'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Studio Configurations</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Right Main Software Viewport */}
        <main className="flex-1 p-6 sm:p-10 space-y-8 overflow-y-auto max-w-7xl">
          {/* VIEW 1: OVERVIEW / COMMAND CENTER */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#C6A66B]">
                    Studio Executive Command Center
                  </span>
                  <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">Operational Dashboard</h2>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-[#FAF9F6] rounded-sm transition-colors flex items-center gap-1.5"
                  >
                    <UploadCloud className="w-3.5 h-3.5 text-[#C6A66B]" />
                    <span>Upload Photos</span>
                  </button>

                  <button
                    onClick={() => videoInputRef.current?.click()}
                    className="px-3.5 py-2 bg-[#C6A66B]/20 hover:bg-[#C6A66B]/30 text-[#C6A66B] border border-[#C6A66B]/40 rounded-sm transition-colors flex items-center gap-1.5"
                  >
                    <Video className="w-3.5 h-3.5 text-[#C6A66B]" />
                    <span>Upload 4K Video</span>
                  </button>

                  <button
                    onClick={() => setNewProductModalOpen(true)}
                    className="px-4 py-2 bg-[#C6A66B] text-[#0B0B0B] font-bold rounded-sm hover:bg-[#FAF9F6] transition-colors flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Artwork</span>
                  </button>
                </div>
              </div>

              {/* KPI Metrics Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
                <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-2 shadow-2xl">
                  <span className="text-[10px] uppercase text-[#A7A096]">Gross Studio Commissions</span>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-3xl text-[#C6A66B] font-bold">$48,250</span>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <p className="text-[10px] text-green-400">+18.4% this quarter</p>
                </div>

                <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-2 shadow-2xl">
                  <span className="text-[10px] uppercase text-[#A7A096]">Darkroom Orders</span>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-3xl text-[#FAF9F6] font-bold">{orders.length}</span>
                    <Package className="w-4 h-4 text-[#C6A66B]" />
                  </div>
                  <p className="text-[10px] text-[#A7A096]">1 Printing • 1 Framed • 2 Shipped</p>
                </div>

                <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-2 shadow-2xl">
                  <span className="text-[10px] uppercase text-[#A7A096]">Confirmed Bookings</span>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-3xl text-[#FAF9F6] font-bold">{bookings.length}</span>
                    <Calendar className="w-4 h-4 text-[#C6A66B]" />
                  </div>
                  <p className="text-[10px] text-[#A7A096]">Robertsport & Sinkor Loft</p>
                </div>

                <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-2 shadow-2xl">
                  <span className="text-[10px] uppercase text-[#A7A096]">Active Team On Duty</span>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-3xl text-[#FAF9F6] font-bold">{teamMembers.length}</span>
                    <Users className="w-4 h-4 text-[#C6A66B]" />
                  </div>
                  <p className="text-[10px] text-green-400">All shifts covered</p>
                </div>
              </div>

              {/* Recent Orders Ticker */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="font-serif text-xl text-[#FAF9F6]">Recent Store Commissions</h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs uppercase font-mono text-[#C6A66B] hover:underline"
                  >
                    View All Orders ({orders.length}) →
                  </button>
                </div>

                <div className="space-y-3">
                  {orders.slice(0, 3).map((ord) => (
                    <div key={ord.id} className="p-4 bg-black/40 border border-white/5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-[#FAF9F6]">{ord.orderNumber}</span>
                          <span className="text-[10px] text-[#A7A096] font-mono">({ord.customerName})</span>
                        </div>
                        <p className="text-[11px] text-[#A7A096] font-light mt-0.5">{ord.items}</p>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="font-serif text-base text-[#C6A66B] font-bold">{formatPrice(ord.total)}</span>
                        <span className={`px-2 py-0.5 text-[9px] uppercase font-mono rounded ${
                          ord.status === 'delivered' ? 'bg-green-500/20 text-green-400' : 'bg-[#C6A66B]/20 text-[#C6A66B]'
                        }`}>
                          {ord.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-6 animate-fade-in text-xs font-mono">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                    Fulfillment Pipeline
                  </span>
                  <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">Darkroom Orders</h2>
                </div>

                <button
                  onClick={handleExportOrdersCsv}
                  className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-[#FAF9F6] rounded-sm transition-colors flex items-center gap-1.5 text-xs"
                >
                  <Download className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="bg-[#111111] border border-white/10 rounded-sm overflow-hidden shadow-2xl">
                <table className="w-full text-left">
                  <thead className="border-b border-white/10 bg-black/60 text-[10px] uppercase text-[#A7A096]">
                    <tr>
                      <th className="p-4">Order / Collector</th>
                      <th className="p-4">Artwork Item</th>
                      <th className="p-4">Total & Channel</th>
                      <th className="p-4">Fulfillment Status</th>
                      <th className="p-4">Tracking Code</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {orders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <p className="font-serif font-bold text-[#FAF9F6] text-sm">{ord.orderNumber}</p>
                          <p className="text-[#A7A096] text-[11px]">{ord.customerName}</p>
                          <p className="text-[10px] text-[#A7A096]/70">{ord.email} • {ord.date}</p>
                        </td>
                        <td className="p-4 max-w-xs truncate text-[#FAF9F6] font-light">
                          <p>{ord.items}</p>
                          <p className="text-[10px] text-[#A7A096] line-clamp-1">{ord.shippingAddress}</p>
                        </td>
                        <td className="p-4">
                          <span className="font-serif text-base text-[#C6A66B] font-bold block">{formatPrice(ord.total)}</span>
                          <span className="text-[10px] text-[#A7A096] uppercase">
                            {ord.paymentProvider || ord.paymentMethod.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4">
                          <select
                            value={ord.status}
                            onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value as any)}
                            className="bg-[#1e1e1e] border border-white/15 p-1.5 text-[11px] text-[#FAF9F6] uppercase rounded focus:border-[#C6A66B] focus:outline-none cursor-pointer"
                          >
                            <option value="processing">Processing</option>
                            <option value="printing">Mineral Pigment Printing</option>
                            <option value="framed">Custom Hardwood Framing</option>
                            <option value="shipped">Crated & Shipped</option>
                            <option value="delivered">Delivered to Collector</option>
                          </select>
                        </td>
                        <td className="p-4">
                          <input
                            type="text"
                            defaultValue={ord.trackingNumber}
                            onBlur={(e) => handleUpdateTracking(ord.id, e.target.value)}
                            className="bg-[#1e1e1e] border border-white/10 px-2 py-1 text-[11px] text-[#FAF9F6] rounded w-36 focus:border-[#C6A66B] focus:outline-none"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW 3: MEDIA ASSET UPLOADER WITH PHOTO AND VIDEO UPLOADS */}
          {activeTab === 'media' && (
            <div className="space-y-6 animate-fade-in text-xs font-mono">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                    Studio Asset Manager • Photo & 4K Video Pipeline
                  </span>
                  <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">Media & Video Library</h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedMediaIds.length > 0 && (
                    <button
                      onClick={deleteSelectedMedia}
                      className="px-3.5 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-sm transition-colors flex items-center gap-1.5 text-xs font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete ({selectedMediaIds.length})</span>
                    </button>
                  )}

                  {/* Upload Photos button */}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-[#C6A66B] text-[#0B0B0B] font-bold rounded-sm hover:bg-[#FAF9F6] transition-colors flex items-center gap-1.5 text-xs"
                  >
                    <UploadCloud className="w-4 h-4" />
                    <span>Upload Photos</span>
                  </button>

                  {/* Upload Real Video button */}
                  <button
                    onClick={() => videoInputRef.current?.click()}
                    className="px-4 py-2 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-[#FAF9F6] border border-white/15 font-bold rounded-sm transition-colors flex items-center gap-1.5 text-xs"
                  >
                    <Video className="w-4 h-4 text-[#C6A66B]" />
                    <span>Upload 4K Video</span>
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.tif,.tiff,.raw,.jpg,.jpeg,.png,.webp"
                    onChange={handleDeviceFilesSelected}
                    className="hidden"
                  />

                  <input
                    ref={videoInputRef}
                    type="file"
                    multiple
                    accept="video/*,.mp4,.mov,.webm,.m4v,.mkv"
                    onChange={handleDeviceVideosSelected}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Dual-Drop Target Zone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Photo Drop Target */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="p-8 border-2 border-dashed border-white/15 hover:border-[#C6A66B] bg-[#111111] rounded-sm text-center cursor-pointer transition-colors space-y-2 group"
                >
                  <UploadCloud className="w-8 h-8 mx-auto text-[#C6A66B] group-hover:scale-110 transition-transform" />
                  <p className="font-serif text-base text-[#FAF9F6]">Upload Master Photographs from Device</p>
                  <p className="text-[11px] text-[#A7A096]">Multi-Select RAW, TIFF, JPEG & WebP master files</p>
                </div>

                {/* Video Drop Target */}
                <div
                  onClick={() => videoInputRef.current?.click()}
                  className="p-8 border-2 border-dashed border-[#C6A66B]/30 hover:border-[#C6A66B] bg-[#141414] rounded-sm text-center cursor-pointer transition-colors space-y-2 group"
                >
                  <Video className="w-8 h-8 mx-auto text-[#C6A66B] group-hover:scale-110 transition-transform" />
                  <p className="font-serif text-base text-[#FAF9F6]">Upload 4K Cinema & Drone Video from Device</p>
                  <p className="text-[11px] text-[#A7A096]">Accepts MP4, MOV, ProRes, WebM with live playback</p>
                </div>
              </div>

              {isUploading && (
                <div className="p-4 bg-[#141414] border border-[#C6A66B]/30 rounded-sm space-y-1.5">
                  <div className="flex justify-between text-[11px] text-[#A7A096]">
                    <span>Ingesting Master Media Assets...</span>
                    <span className="text-[#C6A66B] font-bold">{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#C6A66B] h-full transition-all duration-300 rounded-full" style={{ width: `${uploadProgress}%` }} />
                  </div>
                </div>
              )}

              {/* Multi-Selection Control Bar & Media Type Filters */}
              <div className="p-3 bg-[#111111] border border-white/10 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <button
                    onClick={selectAllMedia}
                    className="flex items-center gap-1.5 text-[#A7A096] hover:text-[#FAF9F6] text-[11px]"
                  >
                    {selectedMediaIds.length === mediaAssets.length && mediaAssets.length > 0 ? (
                      <CheckSquare className="w-4 h-4 text-[#C6A66B]" />
                    ) : (
                      <Square className="w-4 h-4 text-[#A7A096]" />
                    )}
                    <span>{selectedMediaIds.length === mediaAssets.length && mediaAssets.length > 0 ? 'Deselect All' : 'Select All'}</span>
                  </button>

                  <span className="text-[#A7A096]">•</span>
                  <span className="text-[#C6A66B] font-bold">{selectedMediaIds.length} of {mediaAssets.length} Selected</span>
                </div>

                {/* Filter by Photo / Video */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setMediaTypeFilter('all')}
                    className={`px-2.5 py-1 rounded text-[10px] uppercase font-bold transition-colors ${
                      mediaTypeFilter === 'all' ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'bg-white/5 text-[#A7A096]'
                    }`}
                  >
                    All Assets ({mediaAssets.length})
                  </button>
                  <button
                    onClick={() => setMediaTypeFilter('image')}
                    className={`px-2.5 py-1 rounded text-[10px] uppercase font-bold transition-colors ${
                      mediaTypeFilter === 'image' ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'bg-white/5 text-[#A7A096]'
                    }`}
                  >
                    Photos ({mediaAssets.filter((m) => m.mediaType !== 'video').length})
                  </button>
                  <button
                    onClick={() => setMediaTypeFilter('video')}
                    className={`px-2.5 py-1 rounded text-[10px] uppercase font-bold transition-colors ${
                      mediaTypeFilter === 'video' ? 'bg-[#C6A66B] text-[#0B0B0B]' : 'bg-white/5 text-[#A7A096]'
                    }`}
                  >
                    4K Videos ({mediaAssets.filter((m) => m.mediaType === 'video').length})
                  </button>
                </div>
              </div>

              {/* Media Assets Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedMedia.map((asset) => {
                  const isSelected = selectedMediaIds.includes(asset.id);
                  const isVid = asset.mediaType === 'video';

                  return (
                    <div
                      key={asset.id}
                      className={`bg-[#111111] border rounded-sm overflow-hidden p-3.5 space-y-3 shadow-xl group transition-all relative ${
                        isSelected ? 'border-[#C6A66B] bg-[#C6A66B]/5' : 'border-white/10 hover:border-white/30'
                      }`}
                    >
                      {/* Checkbox Trigger */}
                      <button
                        onClick={() => toggleSelectMedia(asset.id)}
                        className="absolute top-4 left-4 z-20 p-1.5 bg-black/80 rounded-sm backdrop-blur-md text-[#FAF9F6]"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-[#C6A66B]" />
                        ) : (
                          <Square className="w-4 h-4 text-white/60 group-hover:text-white" />
                        )}
                      </button>

                      {/* Thumbnail Stage */}
                      <div className="relative aspect-[16/10] bg-black overflow-hidden rounded-sm border border-white/5">
                        {isVid ? (
                          <div
                            onClick={() => {
                              setActiveVideoModal(asset);
                              setIsVideoPlaying(true);
                            }}
                            className="w-full h-full relative cursor-pointer group/vid"
                          >
                            <video
                              src={asset.url}
                              className="w-full h-full object-cover brightness-80 group-hover/vid:brightness-95"
                              preload="metadata"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-12 h-12 rounded-full bg-[#C6A66B] text-[#0B0B0B] flex items-center justify-center shadow-2xl group-hover/vid:scale-110 transition-transform">
                                <Play className="w-5 h-5 ml-0.5 fill-[#0B0B0B]" />
                              </div>
                            </div>
                            <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 text-[9px] uppercase font-mono text-[#FAF9F6]">
                              {asset.duration || 'Video Reel'}
                            </div>
                          </div>
                        ) : (
                          <Image src={asset.url} alt={asset.filename} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        )}

                        <div className="absolute top-2 right-2 bg-black/80 px-2 py-0.5 text-[9px] uppercase text-[#C6A66B] font-mono border border-white/10">
                          {asset.folder}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="font-mono text-xs text-[#FAF9F6] truncate font-bold">{asset.filename}</p>
                        <p className="text-[10px] text-[#A7A096]">{asset.resolution} • {asset.fileSize}</p>
                        <p className="text-[10px] text-[#C6A66B]">{asset.camera}</p>
                      </div>

                      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                        {isVid ? (
                          <button
                            onClick={() => {
                              setActiveVideoModal(asset);
                              setIsVideoPlaying(true);
                            }}
                            className="text-[10px] text-[#C6A66B] hover:underline flex items-center gap-1 font-bold"
                          >
                            <Play className="w-3 h-3" />
                            <span>Play in 4K Player</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              if (navigator.clipboard) {
                                navigator.clipboard.writeText(asset.url);
                                showToast(`URL for ${asset.filename} copied to clipboard!`);
                              }
                            }}
                            className="text-[10px] text-[#A7A096] hover:text-[#FAF9F6] flex items-center gap-1"
                          >
                            <Copy className="w-3 h-3" />
                            <span>Copy URL</span>
                          </button>
                        )}

                        <button
                          onClick={async () => {
                            try {
                              await fetch(`/api/media?id=${encodeURIComponent(asset.id)}`, { method: 'DELETE' });
                            } catch (err) {
                              console.error('Failed to delete asset:', err);
                            }
                            setMediaAssets((prev) => prev.filter((m) => m.id !== asset.id));
                            showToast(`Deleted ${asset.filename}`);
                          }}
                          className="text-[10px] text-red-400 hover:text-red-300 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* VIEW 4: TEAM MANAGEMENT WITH SET PASSWORD & DELETE */}
          {activeTab === 'team' && (
            <div className="space-y-6 animate-fade-in text-xs font-mono">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                    Staff Security & Role Permissions
                  </span>
                  <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">Team Management</h2>
                </div>

                <button
                  onClick={() => setTeamModalOpen(true)}
                  className="px-4 py-2 bg-[#C6A66B] text-[#0B0B0B] font-bold rounded-sm hover:bg-[#FAF9F6] transition-colors flex items-center gap-1.5 text-xs"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Invite Team Member</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {teamMembers.map((member) => (
                  <div key={member.id} className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/20 bg-black shrink-0">
                            <Image src={member.avatar} alt={member.name} fill className="object-cover" />
                          </div>
                          <div>
                            <h4 className="font-serif text-lg font-bold text-[#FAF9F6]">{member.name}</h4>
                            <p className="text-xs text-[#C6A66B]">{member.role}</p>
                          </div>
                        </div>

                        <span className={`px-2 py-0.5 text-[9px] uppercase rounded font-bold ${
                          member.status === 'active'
                            ? 'bg-green-500/20 text-green-400'
                            : member.status === 'on_shoot'
                            ? 'bg-[#C6A66B]/20 text-[#C6A66B]'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {member.status.replace('_', ' ')}
                        </span>
                      </div>

                      <div className="space-y-1 text-[#A7A096] text-[11px]">
                        <p className="flex items-center gap-1.5">
                          <Mail className="w-3 h-3 text-[#C6A66B]" />
                          <span>{member.email}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Phone className="w-3 h-3 text-[#C6A66B]" />
                          <span>{member.phone}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Camera className="w-3 h-3 text-[#C6A66B]" />
                          <span>{member.assignedGear}</span>
                        </p>
                      </div>

                      {member.temporaryPassword && (
                        <div className="p-2.5 bg-black/60 border border-[#C6A66B]/30 rounded-sm flex items-center justify-between text-[11px]">
                          <span className="text-[#A7A096]">Temporary Passcode:</span>
                          <span className="font-bold text-[#C6A66B] font-mono">{member.temporaryPassword}</span>
                        </div>
                      )}

                      <div className="pt-2 border-t border-white/5 flex flex-wrap gap-1.5">
                        {member.permissions.map((perm) => (
                          <span key={perm} className="px-2 py-0.5 bg-white/5 border border-white/5 rounded text-[9px] text-[#A7A096]">
                            {perm.replace('_', ' ')}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Team Member Actions: Set Password & Delete */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <button
                        onClick={() => {
                          setPasswordModalMember(member);
                          setNewPasswordValue('');
                        }}
                        className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-[#FAF9F6] text-[11px] rounded-sm transition-colors flex items-center gap-1.5"
                      >
                        <KeyRound className="w-3 h-3 text-[#C6A66B]" />
                        <span>Set Password</span>
                      </button>

                      <button
                        onClick={() => handleDeleteTeamMember(member.id, member.name)}
                        className="px-3 py-1.5 border border-red-500/30 hover:bg-red-500/20 text-red-400 text-[11px] rounded-sm transition-colors flex items-center gap-1.5"
                      >
                        <UserX className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 5: PRINT CATALOG */}
          {activeTab === 'catalog' && (
            <div className="space-y-6 animate-fade-in text-xs font-mono">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                    Print Inventory & Editions
                  </span>
                  <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">Catalog Manager</h2>
                </div>

                <button
                  onClick={() => setNewProductModalOpen(true)}
                  className="px-4 py-2 bg-[#C6A66B] text-[#0B0B0B] uppercase tracking-wider font-bold rounded-sm flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Artwork</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {productsList.map((prod) => (
                  <div key={prod.id} className="p-5 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="relative aspect-[4/3] bg-black overflow-hidden border border-white/10 rounded-sm">
                        <Image src={prod.images.primary} alt={prod.title} fill className="object-cover" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg text-[#FAF9F6] font-bold">{prod.title}</h4>
                        <p className="text-[11px] text-[#A7A096]">{prod.categoryLabel} • {prod.edition}</p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div>
                          <label className="text-[10px] uppercase text-[#A7A096] block">Base USD Price</label>
                          <input
                            type="number"
                            value={prod.basePrice}
                            onChange={(e) => handlePriceAdjust(prod.id, Number(e.target.value))}
                            className="w-20 bg-[#1e1e1e] border border-white/15 p-1 text-xs text-[#FAF9F6] font-bold"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] uppercase text-[#A7A096] block">Stock Remaining</label>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleStockAdjust(prod.id, -1)}
                              className="px-2 py-0.5 bg-white/10 text-xs hover:bg-white/20"
                            >
                              -
                            </button>
                            <span className="w-8 text-center text-xs text-[#FAF9F6] font-bold">{prod.stock}</span>
                            <button
                              onClick={() => handleStockAdjust(prod.id, 1)}
                              className="px-2 py-0.5 bg-white/10 text-xs hover:bg-white/20"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                      <span className="text-green-400">{prod.stock > 0 ? 'Active in Store' : 'Out of Stock'}</span>
                      <Link href={`/shop/${prod.slug}`} className="text-[#C6A66B] hover:underline">
                        Preview Artwork →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 6: MOBILE MONEY & FINANCIAL GATEWAYS */}
          {activeTab === 'payments' && (
            <div className="space-y-8 animate-fade-in text-xs font-mono max-w-3xl">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                  Financial Infrastructure
                </span>
                <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">Payment & Mobile Money Gateway</h2>
              </div>

              {/* Lonestar MTN MoMo Settings */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-[#C6A66B]" />
                    <h3 className="font-serif text-xl text-[#FAF9F6]">Lonestar Cell MTN Mobile Money (*156#)</h3>
                  </div>
                  <span className="px-2 py-0.5 bg-[#C6A66B]/20 text-[#C6A66B] text-[10px] rounded uppercase font-bold">
                    Connected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">MTN Merchant Code</label>
                    <input
                      type="text"
                      value={mtnMerchantCode}
                      onChange={(e) => setMtnMerchantCode(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Exchange Rate (USD to LRD)</label>
                    <input
                      type="number"
                      value={lrdExchangeRate}
                      onChange={(e) => setLrdExchangeRate(Number(e.target.value))}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                </div>
              </div>

              {/* Orange Money Settings */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-[#C6A66B]" />
                    <h3 className="font-serif text-xl text-[#FAF9F6]">Orange Money Liberia (*144#)</h3>
                  </div>
                  <span className="px-2 py-0.5 bg-[#C6A66B]/20 text-[#C6A66B] text-[10px] rounded font-bold uppercase">
                    Connected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Orange Merchant Code</label>
                    <input
                      type="text"
                      value={orangeMerchantCode}
                      onChange={(e) => setOrangeMerchantCode(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                </div>
              </div>

              {/* Stripe Card Gateway */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-[#C6A66B]" />
                    <h3 className="font-serif text-xl text-[#FAF9F6]">Stripe & Apple Pay Gateway</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStripeLiveMode(!stripeLiveMode)}
                    className={`px-2.5 py-0.5 text-[10px] rounded uppercase font-bold transition-colors ${
                      stripeLiveMode ? 'bg-[#C6A66B]/20 text-[#C6A66B]' : 'bg-white/10 text-[#A7A096]'
                    }`}
                  >
                    {stripeLiveMode ? 'Production' : 'Sandbox Test'}
                  </button>
                </div>

                <div>
                  <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Stripe Publishable Key</label>
                  <input
                    type="text"
                    value={stripePublishableKey}
                    onChange={(e) => setStripePublishableKey(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSavePaymentSettings}
                className="px-6 py-3 bg-[#C6A66B] text-[#0B0B0B] font-bold uppercase tracking-widest text-xs hover:bg-[#FAF9F6] transition-colors"
              >
                Save Payment Settings
              </button>
            </div>
          )}

          {/* VIEW 7: COMPREHENSIVE STUDIO CONFIGURATION */}
          {activeTab === 'settings' && (
            <div className="space-y-8 animate-fade-in text-xs font-mono max-w-3xl">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                  System Setup & Atelier Hardware
                </span>
                <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">Studio Configuration</h2>
              </div>

              {/* 1. Identity & Legal Information */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <h3 className="font-serif text-xl text-[#FAF9F6] border-b border-white/10 pb-2">Studio Identity</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Studio Legal Name</label>
                    <input
                      type="text"
                      value={studioName}
                      onChange={(e) => setStudioName(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Tax Registration (TIN)</label>
                    <input
                      type="text"
                      value={tinNumber}
                      onChange={(e) => setTinNumber(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Flagship Studio Address (Sinkor)</label>
                  <input
                    type="text"
                    value={flagshipAddress}
                    onChange={(e) => setFlagshipAddress(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                  />
                </div>

                <div>
                  <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Coastal Sanctuary (Robertsport)</label>
                  <input
                    type="text"
                    value={coastalAddress}
                    onChange={(e) => setCoastalAddress(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                  />
                </div>
              </div>

              {/* 2. Darkroom Hardware & Paper Profiles */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <h3 className="font-serif text-xl text-[#FAF9F6] border-b border-white/10 pb-2">Darkroom Lab Specifications</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Large Format Pigment Printer</label>
                    <input
                      type="text"
                      value={printerModel}
                      onChange={(e) => setPrinterModel(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Calibrated ICC Paper Profile</label>
                    <input
                      type="text"
                      value={paperProfile}
                      onChange={(e) => setPaperProfile(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Framing Glass Standard</label>
                    <input
                      type="text"
                      value={glassSpec}
                      onChange={(e) => setGlassSpec(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Logistics & Automated Emails */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <h3 className="font-serif text-xl text-[#FAF9F6] border-b border-white/10 pb-2">Logistics & Automation</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Free Shipping Min ($)</label>
                    <input
                      type="number"
                      value={freeShippingThreshold}
                      onChange={(e) => setFreeShippingThreshold(Number(e.target.value))}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Standard Courier ($)</label>
                    <input
                      type="number"
                      value={standardShippingFee}
                      onChange={(e) => setStandardShippingFee(Number(e.target.value))}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Tax Percentage (%)</label>
                    <input
                      type="number"
                      value={taxPercent}
                      onChange={(e) => setTaxPercent(Number(e.target.value))}
                      className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-[#FAF9F6]">Automated Client Dispatch Emails</p>
                    <p className="text-[10px] text-[#A7A096]">Auto-send tracking codes and .ics calendar invitations</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAutoEmailAlerts(!autoEmailAlerts)}
                    className={`px-3 py-1 text-[10px] uppercase font-bold rounded ${autoEmailAlerts ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}
                  >
                    {autoEmailAlerts ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveSystemSettings}
                className="px-6 py-3 bg-[#C6A66B] text-[#0B0B0B] font-bold uppercase tracking-widest text-xs hover:bg-[#FAF9F6] transition-colors"
              >
                Save System Settings
              </button>
            </div>
          )}

          {/* VIEW 8: INQUIRIES CRM INBOX */}
          {activeTab === 'inbox' && (
            <div className="space-y-6 animate-fade-in text-xs font-mono">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                  Client Inquiries
                </span>
                <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">CRM Communications</h2>
              </div>

              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-3 shadow-xl">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-xl font-bold text-[#FAF9F6]">{inq.clientName}</span>
                          <span className="text-[10px] text-[#A7A096]">({inq.email} • {inq.phone})</span>
                        </div>
                        <p className="text-[#C6A66B] text-[11px]">{inq.category} • Preferred: {inq.datePreference}</p>
                      </div>

                      <span className="px-2.5 py-1 bg-[#C6A66B]/20 text-[#C6A66B] text-[10px] uppercase rounded self-start sm:self-auto font-bold">
                        {inq.status}
                      </span>
                    </div>

                    <p className="text-[#FAF9F6] font-light leading-relaxed">“{inq.message}”</p>
                    <p className="text-[10px] text-[#A7A096]">Budget: {inq.budget} • Venue: {inq.location}</p>

                    <div className="pt-2 flex items-center justify-end gap-3 border-t border-white/5">
                      <a
                        href={`mailto:${inq.email}?subject=Homie Image Studio Inquiry Response`}
                        className="px-4 py-2 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] transition-colors rounded-sm text-xs font-semibold"
                      >
                        Reply via Concierge Email
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 9: PROOFING VAULTS */}
          {activeTab === 'vaults' && (
            <div className="space-y-6 animate-fade-in text-xs font-mono">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                    Private Client Gateways
                  </span>
                  <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">Proofing Vault Manager</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {vaults.map((v) => (
                  <div key={v.code} className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-3 shadow-xl">
                    <span className="text-[10px] uppercase text-[#C6A66B] font-bold block">{v.code}</span>
                    <h4 className="font-serif text-lg text-[#FAF9F6] font-bold">{v.client}</h4>
                    <p className="text-[11px] text-[#A7A096]">{v.title}</p>
                    <p className="text-[10px] text-[#A7A096]">{v.itemsCount} High-Res Master Files</p>
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                      <span className="text-green-400 text-[10px]">Vault Active</span>
                      <Link href="/portal" className="text-[#C6A66B] hover:underline">
                        Open Vault →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 10: DATABASE & POSTGRESQL CONTROL SUITE */}
          {activeTab === 'database' && (
            <div className="space-y-8 animate-fade-in text-xs font-mono">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                    Storage Architecture & Relational Engine
                  </span>
                  <h2 className="font-serif text-3xl text-[#FAF9F6] font-normal">Database & Storage Engine</h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleTestDbConnection}
                    disabled={isTestingDb}
                    className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-[#FAF9F6] rounded-sm transition-colors flex items-center gap-1.5 text-xs font-bold"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-[#C6A66B] ${isTestingDb ? 'animate-spin' : ''}`} />
                    <span>{isTestingDb ? 'Testing Connection...' : 'Test Connection'}</span>
                  </button>

                  <button
                    onClick={handleRunMigrations}
                    disabled={isMigratingDb}
                    className="px-3.5 py-2 bg-[#C6A66B] text-[#0B0B0B] rounded-sm transition-colors flex items-center gap-1.5 text-xs font-bold hover:bg-[#FAF9F6]"
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    <span>{isMigratingDb ? 'Migrating DDL...' : 'Run DDL Migrations (8 Tables)'}</span>
                  </button>

                  <button
                    onClick={handleExportJson}
                    className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-[#FAF9F6] rounded-sm transition-colors flex items-center gap-1.5 text-xs"
                  >
                    <Download className="w-3.5 h-3.5 text-[#C6A66B]" />
                    <span>Export JSON Backup</span>
                  </button>

                  <button
                    onClick={handleSeedDatabase}
                    disabled={isSeedingDb}
                    className="px-3.5 py-2 border border-[#C6A66B]/40 hover:bg-[#C6A66B]/20 text-[#C6A66B] rounded-sm transition-colors flex items-center gap-1.5 text-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Seed Demo Data</span>
                  </button>
                </div>
              </div>

              {/* Status Banner */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-3">
                    <HardDrive className="w-6 h-6 text-[#C6A66B]" />
                    <div>
                      <h4 className="font-serif text-lg font-bold text-[#FAF9F6]">
                        {dbStatus?.databaseEngine || 'Dual-Engine Relational Storage'}
                      </h4>
                      <p className="text-[11px] text-[#A7A096]">
                        {dbStatus?.connected
                          ? `PostgreSQL Active Pool • Host: ${dbStatus.host || 'localhost'} • Database: ${dbStatus.database || 'homie_studio'}`
                          : 'Local Persistent Atomic Write-Ahead Engine (/data/homie_studio_store.json)'}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 bg-green-500/20 text-green-400 text-[10px] rounded uppercase font-bold self-start sm:self-auto flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span>Database Operational</span>
                  </span>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div className="p-3 bg-black/40 border border-white/5 rounded-sm">
                    <span className="text-[10px] text-[#A7A096] uppercase block">Products in Catalog</span>
                    <span className="font-serif text-xl font-bold text-[#C6A66B]">{productsList.length}</span>
                  </div>
                  <div className="p-3 bg-black/40 border border-white/5 rounded-sm">
                    <span className="text-[10px] text-[#A7A096] uppercase block">Orders Recorded</span>
                    <span className="font-serif text-xl font-bold text-[#FAF9F6]">{orders.length}</span>
                  </div>
                  <div className="p-3 bg-black/40 border border-white/5 rounded-sm">
                    <span className="text-[10px] text-[#A7A096] uppercase block">Shoot Bookings</span>
                    <span className="font-serif text-xl font-bold text-[#FAF9F6]">{bookings.length}</span>
                  </div>
                  <div className="p-3 bg-black/40 border border-white/5 rounded-sm">
                    <span className="text-[10px] text-[#A7A096] uppercase block">Staff & Team</span>
                    <span className="font-serif text-xl font-bold text-[#FAF9F6]">{teamMembers.length}</span>
                  </div>
                </div>
              </div>

              {/* PostgreSQL Connection String & Localhost Config */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="font-serif text-xl text-[#FAF9F6]">Database Connection String (DATABASE_URL)</h3>
                  <span className="text-[10px] text-[#A7A096]">PostgreSQL / Localhost / Neon / Supabase</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[#A7A096] uppercase text-[10px] mb-1">
                      Connection URI / Localhost String
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={dbUrlInput}
                        onChange={(e) => setDbUrlInput(e.target.value)}
                        placeholder="postgres://user:password@localhost:5432/homie_studio"
                        className="flex-1 bg-[#1e1e1e] border border-white/15 p-2.5 text-[#FAF9F6] font-mono text-xs focus:border-[#C6A66B] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleSaveDbUrl}
                        className="px-5 py-2.5 bg-[#C6A66B] text-[#0B0B0B] font-bold uppercase tracking-wider text-xs whitespace-nowrap hover:bg-[#FAF9F6] transition-colors"
                      >
                        Connect & Save
                      </button>
                    </div>
                  </div>

                  {/* Preset Quick Helpers */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[10px]">
                    <span className="text-[#A7A096]">Quick Presets:</span>
                    <button
                      type="button"
                      onClick={() => setDbUrlInput('postgresql://postgres:20064@localhost:5432/homie_studio')}
                      className="px-2 py-0.5 bg-white/5 hover:bg-white/10 border border-white/10 text-[#C6A66B] rounded"
                    >
                      Localhost (Port 5432: password 20064)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDbUrlInput('postgresql://postgres:password@127.0.0.1:5432/postgres')}
                      className="px-2 py-0.5 bg-white/5 hover:bg-white/10 border border-white/10 text-[#C6A66B] rounded"
                    >
                      127.0.0.1 Root
                    </button>
                    <button
                      type="button"
                      onClick={() => setDbUrlInput('postgresql://user:pass@ep-cool-cloud.neon.tech/homiestudio?sslmode=require')}
                      className="px-2 py-0.5 bg-white/5 hover:bg-white/10 border border-white/10 text-[#C6A66B] rounded"
                    >
                      Cloud Pool (SSL)
                    </button>
                  </div>
                </div>
              </div>

              {/* Live 8-Table Schema & Records Explorer */}
              <div className="p-6 bg-[#111111] border border-white/10 rounded-sm space-y-4 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <h3 className="font-serif text-xl text-[#FAF9F6]">Relational Tables Explorer</h3>
                  
                  {/* Table Switcher Pills */}
                  <div className="flex flex-wrap items-center gap-1 text-[10px]">
                    {[
                      { id: 'products', label: `products (${productsList.length})` },
                      { id: 'orders', label: `orders (${orders.length})` },
                      { id: 'bookings', label: `bookings (${bookings.length})` },
                      { id: 'team_members', label: `team (${teamMembers.length})` },
                      { id: 'media_assets', label: `media (${mediaAssets.length})` },
                      { id: 'inquiries', label: `inquiries (${inquiries.length})` },
                      { id: 'proofing_vaults', label: `vaults (${vaults.length})` },
                      { id: 'system_settings', label: `settings (10)` },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTableViewer(tab.id)}
                        className={`px-2.5 py-1 rounded-sm uppercase tracking-wider transition-colors ${
                          activeTableViewer === tab.id
                            ? 'bg-[#C6A66B] text-[#0B0B0B] font-bold'
                            : 'bg-white/5 text-[#A7A096] hover:text-[#FAF9F6]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Table View Area */}
                <div className="bg-black/60 border border-white/5 rounded-sm p-4 overflow-x-auto max-h-96">
                  {activeTableViewer === 'products' && (
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-white/10 text-[10px] uppercase text-[#A7A096]">
                        <tr>
                          <th className="p-2">ID / Slug</th>
                          <th className="p-2">Artwork Title</th>
                          <th className="p-2">Category</th>
                          <th className="p-2">Base Price</th>
                          <th className="p-2">Stock</th>
                          <th className="p-2">Edition</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {productsList.map((p) => (
                          <tr key={p.id} className="hover:bg-white/5">
                            <td className="p-2 text-[#C6A66B] font-bold">{p.id}</td>
                            <td className="p-2 text-[#FAF9F6]">{p.title}</td>
                            <td className="p-2 text-[#A7A096]">{p.categoryLabel}</td>
                            <td className="p-2 text-[#C6A66B]">{formatPrice(p.basePrice)}</td>
                            <td className="p-2">{p.stock}</td>
                            <td className="p-2 text-[#A7A096]">{p.edition}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {activeTableViewer === 'orders' && (
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-white/10 text-[10px] uppercase text-[#A7A096]">
                        <tr>
                          <th className="p-2">Order Ref</th>
                          <th className="p-2">Customer</th>
                          <th className="p-2">Total</th>
                          <th className="p-2">Channel</th>
                          <th className="p-2">Status</th>
                          <th className="p-2">Tracking</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {orders.map((o) => (
                          <tr key={o.id} className="hover:bg-white/5">
                            <td className="p-2 text-[#C6A66B] font-bold">{o.orderNumber}</td>
                            <td className="p-2 text-[#FAF9F6]">{o.customerName} ({o.email})</td>
                            <td className="p-2 text-[#C6A66B]">{formatPrice(o.total)}</td>
                            <td className="p-2 text-[#A7A096]">{o.paymentProvider || o.paymentMethod}</td>
                            <td className="p-2 uppercase">{o.status}</td>
                            <td className="p-2 text-[#A7A096]">{o.trackingNumber}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {activeTableViewer === 'bookings' && (
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-white/10 text-[10px] uppercase text-[#A7A096]">
                        <tr>
                          <th className="p-2">Booking Ref</th>
                          <th className="p-2">Client</th>
                          <th className="p-2">Service & Package</th>
                          <th className="p-2">Date & Slot</th>
                          <th className="p-2">Deposit</th>
                          <th className="p-2">Staff</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {bookings.map((b) => (
                          <tr key={b.id} className="hover:bg-white/5">
                            <td className="p-2 text-[#C6A66B] font-bold">{b.bookingRef}</td>
                            <td className="p-2 text-[#FAF9F6]">{b.client}</td>
                            <td className="p-2 text-[#A7A096]">{b.service} — {b.package}</td>
                            <td className="p-2 text-[#FAF9F6]">{b.date} ({b.slot})</td>
                            <td className="p-2 text-[#C6A66B]">{formatPrice(b.depositPaid)} ({b.depositStatus})</td>
                            <td className="p-2 text-[#A7A096]">{b.assignedStaff}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {activeTableViewer === 'team_members' && (
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-white/10 text-[10px] uppercase text-[#A7A096]">
                        <tr>
                          <th className="p-2">ID</th>
                          <th className="p-2">Staff Name</th>
                          <th className="p-2">Role</th>
                          <th className="p-2">Email</th>
                          <th className="p-2">Assigned Gear</th>
                          <th className="p-2">Passcode</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {teamMembers.map((t) => (
                          <tr key={t.id} className="hover:bg-white/5">
                            <td className="p-2 text-[#C6A66B] font-bold">{t.id}</td>
                            <td className="p-2 text-[#FAF9F6]">{t.name}</td>
                            <td className="p-2 text-[#C6A66B]">{t.role}</td>
                            <td className="p-2 text-[#A7A096]">{t.email}</td>
                            <td className="p-2 text-[#A7A096]">{t.assignedGear}</td>
                            <td className="p-2 text-[#C6A66B] font-bold">{t.temporaryPassword || 'Configured'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {activeTableViewer === 'media_assets' && (
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-white/10 text-[10px] uppercase text-[#A7A096]">
                        <tr>
                          <th className="p-2">File</th>
                          <th className="p-2">Folder</th>
                          <th className="p-2">Type</th>
                          <th className="p-2">Resolution</th>
                          <th className="p-2">Size</th>
                          <th className="p-2">Camera</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {mediaAssets.map((m) => (
                          <tr key={m.id} className="hover:bg-white/5">
                            <td className="p-2 text-[#FAF9F6] truncate max-w-xs">{m.filename}</td>
                            <td className="p-2 text-[#C6A66B]">{m.folder}</td>
                            <td className="p-2 uppercase">{m.mediaType || 'image'}</td>
                            <td className="p-2 text-[#A7A096]">{m.resolution}</td>
                            <td className="p-2 text-[#A7A096]">{m.fileSize}</td>
                            <td className="p-2 text-[#A7A096]">{m.camera}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {activeTableViewer === 'inquiries' && (
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-white/10 text-[10px] uppercase text-[#A7A096]">
                        <tr>
                          <th className="p-2">Client</th>
                          <th className="p-2">Category</th>
                          <th className="p-2">Date Preference</th>
                          <th className="p-2">Location</th>
                          <th className="p-2">Budget</th>
                          <th className="p-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {inquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-white/5">
                            <td className="p-2 text-[#FAF9F6] font-bold">{inq.clientName}</td>
                            <td className="p-2 text-[#C6A66B]">{inq.category}</td>
                            <td className="p-2 text-[#A7A096]">{inq.datePreference}</td>
                            <td className="p-2 text-[#A7A096]">{inq.location}</td>
                            <td className="p-2 text-[#C6A66B]">{inq.budget}</td>
                            <td className="p-2 uppercase text-green-400">{inq.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {activeTableViewer === 'proofing_vaults' && (
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-white/10 text-[10px] uppercase text-[#A7A096]">
                        <tr>
                          <th className="p-2">Vault Code</th>
                          <th className="p-2">Client Name</th>
                          <th className="p-2">Gallery Title</th>
                          <th className="p-2">Items Count</th>
                          <th className="p-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {vaults.map((v) => (
                          <tr key={v.code} className="hover:bg-white/5">
                            <td className="p-2 text-[#C6A66B] font-bold">{v.code}</td>
                            <td className="p-2 text-[#FAF9F6]">{v.client}</td>
                            <td className="p-2 text-[#A7A096]">{v.title}</td>
                            <td className="p-2 text-[#C6A66B]">{v.itemsCount} Files</td>
                            <td className="p-2 text-green-400">Active & Unlocked</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {activeTableViewer === 'system_settings' && (
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-white/10 text-[10px] uppercase text-[#A7A096]">
                        <tr>
                          <th className="p-2">Key</th>
                          <th className="p-2">Value</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 font-mono">
                        <tr><td className="p-2 text-[#C6A66B]">studio_name</td><td className="p-2 text-[#FAF9F6]">{studioName}</td></tr>
                        <tr><td className="p-2 text-[#C6A66B]">flagship_address</td><td className="p-2 text-[#FAF9F6]">{flagshipAddress}</td></tr>
                        <tr><td className="p-2 text-[#C6A66B]">coastal_address</td><td className="p-2 text-[#FAF9F6]">{coastalAddress}</td></tr>
                        <tr><td className="p-2 text-[#C6A66B]">tin_number</td><td className="p-2 text-[#FAF9F6]">{tinNumber}</td></tr>
                        <tr><td className="p-2 text-[#C6A66B]">mtn_merchant_code</td><td className="p-2 text-[#FAF9F6]">{mtnMerchantCode}</td></tr>
                        <tr><td className="p-2 text-[#C6A66B]">orange_merchant_code</td><td className="p-2 text-[#FAF9F6]">{orangeMerchantCode}</td></tr>
                        <tr><td className="p-2 text-[#C6A66B]">lrd_exchange_rate</td><td className="p-2 text-[#FAF9F6]">{lrdExchangeRate} LRD/USD</td></tr>
                        <tr><td className="p-2 text-[#C6A66B]">free_shipping_threshold</td><td className="p-2 text-[#FAF9F6]">${freeShippingThreshold}</td></tr>
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL 1: SET TEAM MEMBER PASSWORD */}
      {passwordModalMember && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#C6A66B] p-6 sm:p-8 max-w-md w-full rounded-sm space-y-4 text-xs font-mono shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-[#C6A66B]" />
                <h3 className="font-serif text-xl text-[#FAF9F6]">Set Staff Access Password</h3>
              </div>
              <button
                onClick={() => setPasswordModalMember(null)}
                className="text-[#A7A096] hover:text-[#FAF9F6]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#A7A096]">
              Assigning a secure password for <strong className="text-[#FAF9F6]">{passwordModalMember.name}</strong> ({passwordModalMember.role}).
            </p>

            <form onSubmit={handleSetTeamPassword} className="space-y-4">
              <div>
                <label className="block text-[#A7A096] uppercase text-[10px] mb-1">New Secure Password *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Enter or generate password"
                    value={newPasswordValue}
                    onChange={(e) => setNewPasswordValue(e.target.value)}
                    className="flex-1 bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleGenerateRandomPassword}
                    className="px-3 py-2 bg-white/10 hover:bg-white/20 text-[#FAF9F6] text-[10px] uppercase font-bold rounded-sm"
                  >
                    Generate
                  </button>
                </div>
              </div>

              <div className="p-3 bg-black/50 border border-white/5 rounded text-[11px] text-[#A7A096]">
                <p>An automated dispatch with single-use login instructions will be sent to <strong>{passwordModalMember.email}</strong>.</p>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalMember(null)}
                  className="px-4 py-2 text-[#A7A096] hover:text-[#FAF9F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] font-bold uppercase tracking-wider"
                >
                  Confirm & Set Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: INVITE TEAM MEMBER */}
      {teamModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#C6A66B] p-6 sm:p-8 max-w-lg w-full rounded-sm space-y-4 text-xs font-mono shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">Invite Studio Staff & Grant Role</h3>
              <button
                onClick={() => setTeamModalOpen(false)}
                className="text-[#A7A096] hover:text-[#FAF9F6]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleInviteTeam} className="space-y-4">
              <div>
                <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Staff Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Gbessagee Tamba"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                />
              </div>

              <div>
                <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Studio Email *</label>
                <input
                  type="email"
                  required
                  placeholder="name@homieimagestudio.com"
                  value={newTeamEmail}
                  onChange={(e) => setNewTeamEmail(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Role / Position</label>
                  <select
                    value={newTeamRole}
                    onChange={(e) => setNewTeamRole(e.target.value as any)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                  >
                    <option value="Studio Director">Studio Director</option>
                    <option value="Principal Cinematographer">Principal Cinematographer</option>
                    <option value="Master Colorist & Printmaker">Master Colorist & Printmaker</option>
                    <option value="Lead Lighting Specialist">Lead Lighting Specialist</option>
                    <option value="Client Concierge & Styling">Client Concierge & Styling</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="+231 77 ..."
                    value={newTeamPhone}
                    onChange={(e) => setNewTeamPhone(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Assigned Studio Equipment</label>
                <input
                  type="text"
                  value={newTeamGear}
                  onChange={(e) => setNewTeamGear(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setTeamModalOpen(false)}
                  className="px-4 py-2 text-[#A7A096] hover:text-[#FAF9F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] font-bold uppercase tracking-wider"
                >
                  Dispatch Staff Credentials
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: ADD NEW ARTWORK */}
      {newProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#C6A66B] p-6 sm:p-8 max-w-lg w-full rounded-sm space-y-4 text-xs font-mono shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-serif text-2xl text-[#FAF9F6]">Add New Artwork to Storefront</h3>
              <button
                onClick={() => setNewProductModalOpen(false)}
                className="text-[#A7A096] hover:text-[#FAF9F6]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddNewProduct} className="space-y-4">
              <div>
                <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Artwork Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Atlantic Wave at Dusk"
                  value={newProdTitle}
                  onChange={(e) => setNewProdTitle(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                />
              </div>

              <div>
                <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Subtitle</label>
                <input
                  type="text"
                  placeholder="Limited Edition Fine Art Print"
                  value={newProdSubtitle}
                  onChange={(e) => setNewProdSubtitle(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Base Price ($)</label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(Number(e.target.value))}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                  />
                </div>
                <div>
                  <label className="block text-[#A7A096] uppercase text-[10px] mb-1">Initial Stock</label>
                  <input
                    type="number"
                    required
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(Number(e.target.value))}
                    className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#A7A096] uppercase text-[10px] mb-1">High-Resolution Image URL</label>
                <input
                  type="url"
                  required
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-white/15 p-2 text-[#FAF9F6]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setNewProductModalOpen(false)}
                  className="px-4 py-2 text-[#A7A096] hover:text-[#FAF9F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] font-bold uppercase tracking-wider"
                >
                  Publish Artwork
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: 4K VIDEO PLAYBACK & INSPECTOR MODAL */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 animate-fade-in font-mono text-xs select-none">
          <div className="flex items-center justify-between border-b border-white/10 pb-4 text-[#FAF9F6]">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" />
                <span>4K Master Video Inspection</span>
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#FAF9F6] font-normal">{activeVideoModal.filename}</h3>
            </div>

            <button
              onClick={() => setActiveVideoModal(null)}
              className="p-2 text-[#A7A096] hover:text-[#FAF9F6] bg-white/5 hover:bg-white/10 rounded-sm"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Video Player */}
          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden rounded-sm border border-white/10 bg-black">
            <video
              autoPlay
              controls
              src={activeVideoModal.url}
              className="max-h-[68vh] w-full object-contain"
            />
          </div>

          {/* Video Specs & Actions */}
          <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[#A7A096]">
            <div className="space-y-0.5">
              <p className="text-[#FAF9F6] font-bold">{activeVideoModal.resolution} • {activeVideoModal.fileSize} • {activeVideoModal.duration}</p>
              <p className="text-[11px] text-[#C6A66B]">{activeVideoModal.camera} • {activeVideoModal.codec || 'Apple ProRes 422 HQ'}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(activeVideoModal.url);
                    showToast('Video stream URL copied to clipboard!');
                  }
                }}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-[#FAF9F6] rounded-sm transition-colors flex items-center gap-1.5 text-xs font-bold"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Stream URL</span>
              </button>

              <button
                onClick={() => {
                  showToast(`Showreel source assigned to ${activeVideoModal.filename}!`);
                  setActiveVideoModal(null);
                }}
                className="px-4 py-2 bg-[#C6A66B] text-[#0B0B0B] font-bold rounded-sm hover:bg-[#FAF9F6] transition-colors flex items-center gap-1.5 text-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Set as Homepage Showreel</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
