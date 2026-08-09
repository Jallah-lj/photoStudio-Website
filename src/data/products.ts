import { Product, ProductOrientation } from '@/types';

export const SIZES = [
  { id: 'size-8x10', label: '8 × 10 in', dimensions: '20.3 × 25.4 cm', priceModifier: 0 },
  { id: 'size-12x16', label: '12 × 16 in', dimensions: '30.5 × 40.6 cm', priceModifier: 40, popular: true },
  { id: 'size-16x20', label: '16 × 20 in', dimensions: '40.6 × 50.8 cm', priceModifier: 80 },
  { id: 'size-20x30', label: '20 × 30 in', dimensions: '50.8 × 76.2 cm', priceModifier: 160 },
  { id: 'size-24x36', label: '24 × 36 in', dimensions: '61.0 × 91.4 cm', priceModifier: 260 }
];

export const MATERIALS = [
  {
    id: 'mat-rag',
    name: 'Museum Cotton Rag (308gsm)',
    description: '100% Cotton Hahnemühle paper with a delicate velvety texture and archival permanence of 100+ years.',
    priceModifier: 0
  },
  {
    id: 'mat-matte',
    name: 'Ultra-Smooth Archival Matte',
    description: 'Smooth matte finish with zero glare, rich deep blacks (D-Max), and crisp edge definition.',
    priceModifier: 20
  },
  {
    id: 'mat-canvas',
    name: 'Fine Art Stretched Canvas',
    description: 'Heavyweight archival poly-cotton canvas stretched over kiln-dried solid pine bars with hand-varnished protective seal.',
    priceModifier: 65
  },
  {
    id: 'mat-framed-master',
    name: 'Handcrafted Master Framed & Mounted',
    description: 'Complete bespoke framing with acid-free 4-ply museum matboard and crystal clear anti-reflective UV glass.',
    priceModifier: 110
  }
];

export const FRAMES = [
  {
    id: 'frame-none',
    name: 'Print Only (Unframed)',
    colorHex: '#EDE8DF',
    description: 'Shipped rolled in archival glassine paper inside a heavy-duty crush-proof protective tube.',
    priceModifier: 0
  },
  {
    id: 'frame-oak',
    name: 'Natural White Oak',
    colorHex: '#CBB292',
    description: 'Sustainably sourced European solid oak with a smooth satin wax finish.',
    priceModifier: 85
  },
  {
    id: 'frame-black',
    name: 'Deep Matte Black Wood',
    colorHex: '#141414',
    description: 'Solid ash hardwood coated in ultra-matte jet black lacquer with razor-sharp 45° mitered corners.',
    priceModifier: 85
  },
  {
    id: 'frame-white',
    name: 'Gallery Alabaster White',
    colorHex: '#F3EFE9',
    description: 'Clean architectural profile in soft gallery white, blending seamlessly into modern bright interiors.',
    priceModifier: 85
  },
  {
    id: 'frame-brass',
    name: 'Raw Brushed Brass Trim',
    colorHex: '#C6A66B',
    description: 'Solid metallic profile with hand-brushed warm gold sheen for an opulent gallery presence.',
    priceModifier: 135
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-golden-hour',
    slug: 'golden-hour',
    title: 'The Atlantic Golden Hour',
    subtitle: 'Limited Edition Fine Art Print',
    category: 'fine-art-prints',
    categoryLabel: 'Fine Art Print',
    orientation: 'portrait',
    basePrice: 85,
    images: {
      primary: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85',
      roomMockup: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      detail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=85',
      framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85',
      additional: [
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    rating: 4.98,
    reviewCount: 48,
    sizes: SIZES,
    materials: MATERIALS,
    frames: FRAMES,
    edition: 'Limited Edition of 75',
    editionTotal: 75,
    editionRemaining: 14,
    stock: 14,
    inStock: true,
    featured: true,
    bestseller: true,
    story: {
      location: 'Sinkor Atlantic Daylight Loft, Monrovia',
      year: '2025',
      camera: 'Hasselblad H6D-100c Medium Format',
      lens: 'HC 100mm f/2.2 Prime',
      filmOrSensor: '100-Megapixel Medium Format Sensor',
      narrative: 'Captured in our Sinkor atelier during the golden twilight when the Atlantic ocean breeze illuminates the natural facial curvature with sculptural calm.',
      lightingNotes: '100% natural grazing northern daylight, zero artificial strobe fill.'
    },
    specs: {
      paper: 'Hahnemühle Photo Rag 308gsm 100% Cotton Paper',
      ink: '12-Color Epson UltraChrome PRO Pigment Inks',
      longevity: 'Rated 100+ years lightfastness without discoloration',
      certificate: 'Hand-signed & numbered certificate with embossed studio seal',
      shipping: 'Insured worldwide shipping inside crush-proof packaging'
    },
    tags: ['Portrait', 'Monrovia', 'Atlantic Light', 'Editorial', 'Limited Edition'],
    reviews: [
      {
        id: 'rev-1',
        author: 'Hon. Charlesetta Cooper-Morris',
        location: 'Monrovia, Liberia',
        rating: 5,
        date: 'July 14, 2026',
        title: 'Breathtaking tonal depth in person',
        comment: 'Photos on screen do not do justice to the subtle velvet texture of the Hahnemühle cotton rag. We mounted the 20x30 in natural oak above our living room in Sinkor; the ocean light plays on the paper in the most organic way.',
        verifiedBuyer: true,
        sizePurchased: '20 × 30 in (Handcrafted Natural Oak)',
        helpfulCount: 22
      },
      {
        id: 'rev-2',
        author: 'Dr. Kpadeh Warner',
        location: 'New York & Monrovia',
        rating: 5,
        date: 'June 28, 2026',
        title: 'A true masterwork of Liberian light',
        comment: 'The warmth captured here is timeless. The certificate of authenticity was beautifully presented in an embossed wax-sealed envelope.',
        verifiedBuyer: true,
        sizePurchased: '16 × 20 in (Fine Art Cotton Rag)',
        helpfulCount: 17
      }
    ]
  },
  {
    id: 'prod-quiet-morning',
    slug: 'quiet-morning',
    title: 'Quiet Morning (Marshall Coast)',
    subtitle: 'Archival Framed Fine Art Print',
    category: 'framed-photography',
    categoryLabel: 'Framed Print',
    orientation: 'portrait',
    basePrice: 145,
    images: {
      primary: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1600&q=85',
      roomMockup: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
      detail: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85',
      framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85'
    },
    rating: 4.95,
    reviewCount: 34,
    sizes: SIZES,
    materials: MATERIALS,
    frames: FRAMES,
    edition: 'Edition of 100',
    editionTotal: 100,
    editionRemaining: 28,
    stock: 28,
    inStock: true,
    featured: true,
    story: {
      location: 'Marshall Coastal Pavilion, Margibi County, Liberia',
      year: '2025',
      camera: 'Hasselblad 503CW 6x6 Film Camera',
      lens: 'Carl Zeiss Planar 80mm f/2.8',
      filmOrSensor: 'Fuji Pro 400H 120 Medium Format Film',
      narrative: 'A quiet, unhurried morning documented with authentic analog grain. Two hands resting on rumpled raw linen, capturing the sanctuary of stillness along the Liberian palm shore.',
      lightingNotes: 'Diffused morning coastal mist filtering through floor-to-ceiling glass.'
    },
    specs: {
      paper: 'Canson Infinity Rag Photographique 310gsm',
      ink: 'Archival K3 Mineral Inks',
      longevity: 'Gallery archive standard 120+ years',
      certificate: 'Numbered edition certificate with foil hologram',
      shipping: 'Custom wood-crated delivery for framed orders'
    },
    tags: ['Couples', 'Analog Film', 'Marshall Beach', 'Peaceful'],
    reviews: []
  },
  {
    id: 'prod-city-after-dark',
    slug: 'city-after-dark',
    title: 'City After Dark (Ducor Nocturne)',
    subtitle: 'Monochrome High-Contrast Print',
    category: 'fine-art-prints',
    categoryLabel: 'Fine Art Print',
    orientation: 'portrait',
    basePrice: 95,
    images: {
      primary: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=85',
      roomMockup: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      detail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=85',
      framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85'
    },
    rating: 4.91,
    reviewCount: 31,
    sizes: SIZES,
    materials: MATERIALS,
    frames: FRAMES,
    edition: 'Edition of 50',
    editionTotal: 50,
    editionRemaining: 9,
    stock: 9,
    inStock: true,
    featured: true,
    story: {
      location: 'Ducor Historic Promenade, Monrovia',
      year: '2025',
      camera: 'Leica M10 Monochrom Dedicated Sensor',
      lens: 'Leica APO-Summicron-M 50mm f/2 ASPH',
      filmOrSensor: 'Pure Monochrome True Silver Sensor',
      narrative: 'High fashion meets historical mid-century architecture overlooking the Mesurado River and Atlantic shoreline.',
      lightingNotes: 'Wet ambient reflections and distant lampposts.'
    },
    specs: {
      paper: 'Ilford Galerie Prestige Gold Silk 310gsm',
      ink: 'Piezography Carbon Pigment Black Monochrome Inks',
      longevity: '200+ years archival carbon stability',
      certificate: 'Signed & embossed silver foil certificate',
      shipping: 'Flat-packed between triple-wall corrugated timber boards'
    },
    tags: ['Monochrome', 'Monrovia', 'Ducor', 'Haute Couture', 'Limited Edition'],
    reviews: []
  },
  {
    id: 'prod-endless-coast',
    slug: 'endless-coast',
    title: 'Endless Coast (The Basalt Verge at Robertsport)',
    subtitle: 'Textured Archival Canvas Print',
    category: 'canvas-editions',
    categoryLabel: 'Canvas Print',
    orientation: 'landscape',
    basePrice: 165,
    images: {
      primary: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85',
      roomMockup: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
      detail: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=85',
      framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85'
    },
    rating: 4.98,
    reviewCount: 42,
    sizes: SIZES,
    materials: MATERIALS,
    frames: FRAMES,
    edition: 'Edition of 60',
    editionTotal: 60,
    editionRemaining: 18,
    stock: 18,
    inStock: true,
    featured: true,
    story: {
      location: 'Robertsport Cape Mount Basalt Cliffs, Liberia',
      year: '2025',
      camera: 'Phase One IQ4 150MP',
      lens: 'Schneider Kreuznach 35mm LS f/3.5',
      filmOrSensor: '150-Megapixel Medium Format Sensor',
      narrative: 'Where the Atlantic mist crashes against the ancient Cape Mount rocks. The subtle emerald tones in the wave crests contrast with dark volcanic basalt.',
      lightingNotes: 'Late twilight overcast diffused ambient.'
    },
    specs: {
      paper: 'Hahnemühle Daguerre Canvas 400gsm',
      ink: 'Archival Latex Pigment with UV Satin Topcoat',
      longevity: '100+ years lightfastness',
      certificate: 'Signed & numbered certificate',
      shipping: 'Fully assembled & ready-to-hang with brass wire'
    },
    tags: ['Landscape', 'Robertsport', 'Ocean', 'Cape Mount'],
    reviews: []
  },
  {
    id: 'prod-portrait-session',
    slug: 'portrait-session',
    title: 'The Editorial Portrait Experience (Sinkor Studio)',
    subtitle: 'Full Studio or On-Location Shoot Package',
    category: 'photo-packages',
    categoryLabel: 'Studio Package',
    orientation: 'portrait',
    basePrice: 250,
    images: {
      primary: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1600&q=85',
      roomMockup: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      detail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85',
      framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85'
    },
    rating: 5.0,
    reviewCount: 64,
    sizes: [
      { id: 'pack-essential', label: 'Essential Solo Session', dimensions: '60 Mins • 1 Look • 10 Edits', priceModifier: 0 },
      { id: 'pack-editorial', label: 'Signature Editorial (Most Popular)', dimensions: '120 Mins • 3 Looks • 25 Edits + 1 Print', priceModifier: 130, popular: true },
      { id: 'pack-heirloom', label: 'Master Legacy Session', dimensions: '180 Mins • Unlimited Looks • 50 Edits + Framed 16x20', priceModifier: 320 }
    ],
    materials: [
      { id: 'mat-studio', name: 'Flagship Sinkor Daylight Loft, Monrovia', description: 'Shot in our 1,400 sq ft minimalist daylight loft with continuous soft natural lighting.', priceModifier: 0 },
      { id: 'mat-location', name: 'Private Residence or Mamba Point Venue', description: 'We bring our mobile medium format gear to your private residence or architectural venue.', priceModifier: 75 }
    ],
    frames: [
      { id: 'frame-digital', name: 'Digital Gallery Vault Only', colorHex: '#FAF9F6', description: 'Private password-protected high-res digital gallery with full commercial licensing.', priceModifier: 0 },
      { id: 'frame-include-print', name: 'Includes Hand-Crafted 12×16 Framed Print', colorHex: '#C6A66B', description: 'Receive your hero portrait printed on museum rag and framed in solid oak.', priceModifier: 120 }
    ],
    edition: 'Limited Studio Slots per Month',
    stock: 8,
    inStock: true,
    featured: true,
    bestseller: true,
    story: {
      location: 'Homie Flagship Studio, Sinkor, Monrovia',
      year: '2026',
      camera: 'Hasselblad H6D-100c & Leica SL2',
      lens: 'Prime Portrait Master Glass',
      filmOrSensor: 'Custom Studio Color Calibration',
      narrative: 'A transformative portrait session designed to draw out your authentic aura, vulnerability, and poise without stiff corporate posturing.',
      lightingNotes: 'Organic skylights paired with diffused softboxes.'
    },
    specs: {
      paper: 'Includes online 4K gallery + optional archival museum prints',
      ink: 'Master retouched by our principal colorist',
      longevity: 'Delivered within 7 business days via digital vault',
      certificate: 'Personalized creative consultation included',
      shipping: 'Digital delivery + insured print courier'
    },
    tags: ['Portrait', 'Editorial', 'Monrovia', 'Studio Session'],
    reviews: []
  },
  {
    id: 'prod-wedding-story-collection',
    slug: 'wedding-story-collection',
    title: 'Liberian & Destination Wedding Story Collection',
    subtitle: 'Comprehensive Multi-Day Wedding Photography',
    category: 'photo-packages',
    categoryLabel: 'Wedding Collection',
    orientation: 'landscape',
    basePrice: 1850,
    images: {
      primary: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85',
      roomMockup: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
      detail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85',
      framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85',
      additional: [
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=85'
      ]
    },
    rating: 5.0,
    reviewCount: 78,
    sizes: [
      { id: 'w-essential', label: 'The Intimate Vows (8 Hours)', dimensions: '1 Master Photographer • 400+ Curated Edits • Online Vault', priceModifier: 0 },
      { id: 'w-signature', label: 'The Signature Wedding (Full Day)', dimensions: '2 Photographers • 10 Hours • 700+ Edits • 35mm Film + Album', priceModifier: 950, popular: true },
      { id: 'w-grand', label: 'The Grand Weekend (3 Days)', dimensions: 'Traditional Day + Church Vows + Beach Reception', priceModifier: 2400 }
    ],
    materials: [
      { id: 'mat-w-standard', name: 'Master Wedding Package Suite', description: 'Complete high-resolution digital suite with unrestricted print release.', priceModifier: 0 }
    ],
    frames: [
      { id: 'w-album-none', name: 'Digital Suite Only', colorHex: '#FAF9F6', description: 'Immediate cloud access with downloadable gallery.', priceModifier: 0 },
      { id: 'w-album-master', name: 'Includes 12×12 Italian Leather Master Album', colorHex: '#C6A66B', description: 'Handmade in Florence, 40 archival thick-board pages in Tuscan leather box.', priceModifier: 450 }
    ],
    edition: 'Strictly limited to 18 weddings per calendar year',
    stock: 5,
    inStock: true,
    featured: true,
    story: {
      location: 'Available Across Liberia (Monrovia, Robertsport, Marshall, Buchanan) & Worldwide',
      year: '2026/2027',
      camera: 'Leica M11, Contax 645, Hasselblad X2D',
      lens: 'Zeiss & Leica Prime Glass',
      filmOrSensor: 'Analog Film & Ultra-High Res Digital',
      narrative: 'Documenting the richness of Liberian cultural celebrations, traditional attire, and emotional vows with magazine elegance.',
      lightingNotes: 'Mastery of coastal sunset light and ballroom ambiance.'
    },
    specs: {
      paper: 'Online 4K vault + archival album options',
      ink: 'Signature editorial color science',
      longevity: 'Sneak peek within 48 hours, full gallery in 3 weeks',
      certificate: 'Includes pre-wedding timeline consultation',
      shipping: 'Worldwide coverage included in bespoke quotes'
    },
    tags: ['Wedding', 'Liberian Wedding', 'Robertsport', 'Monrovia', '35mm Film'],
    reviews: []
  },
  {
    id: 'prod-cinematic-highlight',
    slug: 'cinematic-highlight',
    title: 'Cinematic Highlight Film (4K Anamorphic)',
    subtitle: 'Editorial Video Production & Sound Design',
    category: 'video-services',
    categoryLabel: 'Video Production',
    orientation: 'cinematic',
    basePrice: 950,
    images: {
      primary: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1800&q=85',
      roomMockup: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      detail: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1600&q=85',
      framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85'
    },
    rating: 4.99,
    reviewCount: 36,
    sizes: [
      { id: 'v-short', label: '3-4 Minute Cinematic Trailer', dimensions: '4K Ultra HD • Custom Music Score • Color Graded', priceModifier: 0 },
      { id: 'v-full', label: '8-10 Minute Extended Film', dimensions: '4K Anamorphic • Dialogue & Vows Audio • Teaser Cut', priceModifier: 600, popular: true },
      { id: 'v-doc', label: 'Full Documentary Feature (25+ Mins)', dimensions: 'Complete Speeches & Multicam Ceremony + Trailer', priceModifier: 1300 }
    ],
    materials: [
      { id: 'v-standard', name: 'Master 4K Video Master File (Apple ProRes + H.265)', description: 'Delivered on engraved luxury brass USB drive in presentation box + 4K streaming link.', priceModifier: 0 }
    ],
    frames: [
      { id: 'v-drive', name: 'Includes Luxury Brass USB Presentation Vault', colorHex: '#C6A66B', description: 'Solid machined brass USB drive in raw linen box.', priceModifier: 0 }
    ],
    edition: 'Limited Production Slots',
    stock: 7,
    inStock: true,
    featured: true,
    story: {
      location: 'Monrovia & On-Location Worldwide',
      year: '2026',
      camera: 'ARRI Alexa 35 & RED V-Raptor',
      lens: 'Cooke Anamorphic /i Master Primes',
      filmOrSensor: 'ARRIRAW 4.6K LogC4 Cinema Profile',
      narrative: 'Every frame has a heartbeat. We craft motion pictures with organic texture, intentional audio layers, and bespoke orchestral pacing.',
      lightingNotes: 'Cinema lighting package + ambient sensitivity.'
    },
    specs: {
      paper: '4K DCI master files with professional spatial audio mixing',
      ink: 'Color graded in DaVinci Resolve Studio',
      longevity: 'Delivered in pristine 10-bit color depth',
      certificate: 'Broadcast & personal exhibition licensing included',
      shipping: 'Global express courier for presentation box'
    },
    tags: ['Cinema', 'ARRI Alexa', '4K Anamorphic', 'Sound Design'],
    reviews: []
  },
  {
    id: 'prod-signature-family',
    slug: 'signature-family',
    title: 'Signature Family & Generational Heritage',
    subtitle: 'Timeless Heirloom Documentation',
    category: 'photo-packages',
    categoryLabel: 'Photo Session',
    orientation: 'landscape',
    basePrice: 380,
    images: {
      primary: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1800&q=85',
      roomMockup: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      detail: 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=1600&q=85',
      framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85'
    },
    rating: 4.95,
    reviewCount: 48,
    sizes: [
      { id: 'pack-f-studio', label: 'Studio Heritage Session', dimensions: '90 Mins • Up to 6 People • 30 Edits', priceModifier: 0 },
      { id: 'pack-f-multi', label: 'Multi-Generational Legacy', dimensions: '3 Hours • Up to 15 People • 70 Edits + 20x30 Print', priceModifier: 220, popular: true }
    ],
    materials: MATERIALS,
    frames: FRAMES,
    edition: 'Monthly Heritage Openings',
    stock: 6,
    inStock: true,
    featured: true,
    story: {
      location: 'Sinkor Flagship Studio or Family Residence, Monrovia',
      year: '2026',
      camera: 'Hasselblad H6D-100c',
      lens: 'HC 120mm Macro & HC 50mm',
      filmOrSensor: 'Medium Format High Resolution',
      narrative: 'Creating timeless museum-grade family imagery that your grandchildren will cherish. Preserving expressions, laughter, and heritage.',
      lightingNotes: 'Soft multi-layered studio daylight.'
    },
    specs: {
      paper: 'Includes archival proofs + online gallery',
      ink: 'Hand-retouched natural skin tones',
      longevity: 'High resolution digital files included',
      certificate: 'Studio heritage certificate',
      shipping: 'Complimentary shipping on print orders'
    },
    tags: ['Family', 'Generational', 'Monrovia', 'Heirloom'],
    reviews: []
  }
];
