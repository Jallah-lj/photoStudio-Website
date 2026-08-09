export type CurrencyCode = 'USD' | 'LRD' | 'EUR' | 'GBP' | 'CAD';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  rate: number; // multiplier against USD
  name: string;
}

export type Category = 
  | 'All'
  | 'Portrait'
  | 'Wedding'
  | 'Couples'
  | 'Family'
  | 'Fashion'
  | 'Events'
  | 'Commercial'
  | 'Video';

export type ProductOrientation = 'portrait' | 'landscape' | 'square' | 'panoramic' | 'cinematic';

export interface ProductSize {
  id: string;
  label: string; // e.g. '8×10"'
  dimensions: string; // '20.3 × 25.4 cm'
  priceModifier: number; // added to base price
  popular?: boolean;
}

export interface ProductMaterial {
  id: string;
  name: string;
  description: string;
  priceModifier: number;
}

export interface FrameOption {
  id: string;
  name: string;
  colorHex: string;
  description: string;
  priceModifier: number;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  sizePurchased: string;
  helpfulCount: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'fine-art-prints' | 'framed-photography' | 'canvas-editions' | 'photo-packages' | 'video-services' | 'digital-collections';
  categoryLabel: string;
  orientation: ProductOrientation;
  basePrice: number;
  images: {
    primary: string;
    roomMockup: string;
    detail: string;
    framing: string;
    additional?: string[];
  };
  rating: number;
  reviewCount: number;
  sizes: ProductSize[];
  materials: ProductMaterial[];
  frames: FrameOption[];
  edition: string; // e.g. 'Limited Edition of 50'
  editionTotal?: number;
  editionRemaining?: number;
  stock: number;
  inStock: boolean;
  featured: boolean;
  bestseller?: boolean;
  isNewRelease?: boolean;
  story: {
    location: string;
    year: string;
    camera: string;
    lens: string;
    filmOrSensor: string;
    narrative: string;
    lightingNotes: string;
  };
  specs: {
    paper: string;
    ink: string;
    longevity: string;
    certificate: string;
    shipping: string;
  };
  tags: string[];
  reviews: ProductReview[];
}

export interface CartItem {
  id: string; // generated unique id (e.g. productId-sizeId-materialId-frameId)
  productId: string;
  slug: string;
  title: string;
  categoryLabel: string;
  image: string;
  size: ProductSize;
  material: ProductMaterial;
  frame: FrameOption;
  unitPrice: number;
  quantity: number;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: Category;
  year: string;
  location: string;
  client?: string;
  camera: string;
  lens: string;
  filmStock: string;
  aspect: 'portrait' | 'landscape' | 'square' | 'cinematic';
  image: string;
  secondaryImages?: string[];
  description: string;
  story: string;
  tags: string[];
  award?: string;
  colorPalette: string[];
  printProductId?: string; // links to shop product if available as print
}

export interface ServicePackage {
  id: string;
  name: string;
  tagline: string;
  price: number;
  deposit: number;
  duration: string;
  deliverables: string;
  highlights: string[];
  popular?: boolean;
  idealFor: string;
}

export interface ServiceAddOn {
  id: string;
  name: string;
  price: number;
  description: string;
  durationExtension?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  heroQuote: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  startingPrice: number;
  packages: ServicePackage[];
  addOns: ServiceAddOn[];
  processSteps: {
    step: string;
    title: string;
    description: string;
    timing: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  testimonials: {
    client: string;
    role: string;
    location: string;
    quote: string;
    image: string;
    rating: number;
  }[];
}

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  category: string;
  coverImage: string;
  gallery: string[];
  content: {
    lead: string;
    sections: {
      heading: string;
      body: string;
      quote?: string;
      image?: string;
      imageCaption?: string;
    }[];
    conclusion: string;
  };
  tags: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  client: string;
  partner?: string;
  sessionType: string;
  date: string;
  rating: number;
  quote: string;
  image: string;
  location: string;
  photographerNote: string;
}

export interface BookingRequest {
  serviceId: string;
  serviceName: string;
  packageId: string;
  packageName: string;
  date: string;
  timeSlot: string;
  locationType: 'studio' | 'on-location' | 'destination' | 'private-estate';
  customLocation: string;
  selectedAddOns: string[];
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  guestsCount: number;
  creativeVision: string;
  budgetExpectation?: string;
  referenceCode: string;
  totalEstimatedPrice: number;
  depositAmount: number;
  createdAt: string;
}

export interface OrderCustomer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  customer: OrderCustomer;
  deliveryMethod: 'standard' | 'white-glove';
  shippingCost: number;
  subtotal: number;
  discountAmount: number;
  discountCode?: string;
  tax: number;
  total: number;
  currency: CurrencyCode;
  paymentMethod: 'card' | 'apple_pay' | 'klarna' | 'bank_wire';
  status: 'processing' | 'printing' | 'framed' | 'shipped' | 'delivered';
  trackingNumber: string;
  createdAt: string;
  certificateId: string;
}
