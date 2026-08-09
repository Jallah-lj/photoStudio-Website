import { ServiceItem } from '@/types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-portrait',
    slug: 'portrait',
    title: 'Portrait Photography',
    subtitle: 'Editorial • Creative • Personal Branding • Fine Art',
    tag: 'Sinkor Studio & Coastal',
    heroQuote: '“A portrait is not how you smile for a camera; it is who you are when you let your guard down.”',
    description: 'We approach portraiture with the sensitivity of fine art painters. Combining soft natural northern daylight in our Sinkor loft with ultra-high-resolution medium format optics to create images of profound presence.',
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85'
    ],
    startingPrice: 250,
    packages: [
      {
        id: 'port-p-essential',
        name: 'The Essential Session',
        tagline: 'Ideal for artists, founders, and concise creative updates',
        price: 250,
        deposit: 100,
        duration: '60 Minutes',
        deliverables: '12 Master Retouched High-Res Images',
        highlights: [
          '1 Curated Studio Setup or Monrovia Outdoor Location',
          '2 Outfit Variations',
          'Private Online Viewing Gallery within 5 Days',
          'Full Personal & Editorial Licensing',
          'Color-Calibrated Digital Download'
        ],
        idealFor: 'Artists, Executive Profiles, Authors, Brand Founders'
      },
      {
        id: 'port-p-signature',
        name: 'The Signature Editorial',
        tagline: 'Our most sought-after creative portrait experience',
        price: 380,
        deposit: 150,
        duration: '120 Minutes',
        deliverables: '28 Master Retouched High-Res Images + 1 Archival Print',
        highlights: [
          '2 Studio Setups + Sinkor Loft Natural Light',
          'Up to 4 Outfit Changes & Styling Direction',
          'Includes 12×16 Handcrafted Museum Fine Art Print',
          'Expedited 3-Day Turnaround in Private Digital Vault',
          'Pre-Session Moodboard & Wardrobe Consultation',
          'Commercial & Press Release Rights'
        ],
        popular: true,
        idealFor: 'Creative Directors, Leaders, Cultural Figures'
      },
      {
        id: 'port-p-master',
        name: 'The Master Heirloom',
        tagline: 'A half-day immersive studio & coastal masterwork',
        price: 650,
        deposit: 250,
        duration: 'Half Day (4 Hours)',
        deliverables: '60+ Master Retouched Images + 20x30 Framed Oak Print',
        highlights: [
          'Full Access to Sinkor Loft & Marshall Beach Grounds',
          'Dedicated Wardrobe Stylist & Hair/Makeup Touchups Included',
          'Includes Large 20×30 Solid White Oak Framed Masterpiece',
          'Both Medium Format Digital + Authentic 35mm Film Rolls',
          'Hospitality Bar & Cold Press Refreshments',
          '48-Hour Express Preview Release'
        ],
        idealFor: 'Gallery Exhibitions, Legacy Portfolios, Milestone Celebrations'
      }
    ],
    addOns: [
      { id: 'add-hm', name: 'Professional Hair & Makeup Artist on Set', price: 120, description: 'Dedicated artist for natural camera-ready skin and hair throughout the session.' },
      { id: 'add-film', name: 'Authentic 35mm / 120 Film Roll Addition', price: 90, description: 'One full roll of Kodak Portra 400 developed and scanned at 6000px.' },
      { id: 'add-rush', name: '24-Hour Rush Turnaround', price: 150, description: 'Priority color-grading and delivery to your digital vault within 24 hours.' },
      { id: 'add-frame', name: 'Upgrade to 24×36 Handcrafted Framed Print', price: 210, description: 'Delivered directly to your home with museum anti-reflective glass.' }
    ],
    processSteps: [
      { step: '01', title: 'Creative Discovery', description: 'We start with a consultation to understand your aesthetic vision, color palette, and personal story.', timing: 'Week Prior' },
      { step: '02', title: 'The Shoot Day', description: 'Step into our music-filled Sinkor loft. Gentle direction replaces rigid poses so your natural poise unfolds effortlessly.', timing: 'Shoot Day (60–180 min)' },
      { step: '03', title: 'Master Color Grading', description: 'Every image is individually graded by hand for organic skin tones, deep blacks, and painterly highlights.', timing: '3–5 Days Post' },
      { step: '04', title: 'Vault Delivery & Archival Prints', description: 'Access your private password-protected online gallery and receive your physical hand-signed prints.', timing: 'Final Delivery' }
    ],
    faqs: [
      { question: 'What should I wear for my portrait session in Monrovia?', answer: 'We recommend timeless, structured fabrics such as linen, raw silk, cotton, and cashmere in neutral earth tones (creams, charcoal, warm beige, terracotta, olive, black). We provide a detailed wardrobe styling PDF upon booking.' },
      { question: 'I feel uncomfortable in front of cameras. How do you help?', answer: 'Our studio atmosphere is relaxed and unhurried; we play curated vinyl, converse naturally, and avoid rigid poses so your natural presence shines effortlessly.' }
    ],
    testimonials: [
      { client: 'Hon. Charlesetta Cooper-Morris', role: 'Cultural Director', location: 'Monrovia, Liberia', quote: 'Homie Studio captured a side of me I didn’t know was visible. The print hangs in my library in Sinkor and commands the entire room.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', rating: 5 }
    ]
  },
  {
    id: 'srv-wedding',
    slug: 'wedding',
    title: 'Wedding & Destination Photography',
    subtitle: 'Cinematic • Emotional • Documentary • Fine Art',
    tag: 'Liberia & Global Coverage',
    heroQuote: '“We preserve your vows not as staged poses, but as an enduring cinematic poem you will relive for fifty years.”',
    description: 'We travel across Liberia (Monrovia, Robertsport, Marshall, Buchanan) and worldwide to document luxury, traditional, and destination weddings. Combining discreet documentary photojournalism with breathtaking editorial portraiture.',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85'
    ],
    startingPrice: 1850,
    packages: [
      {
        id: 'wed-p-essential',
        name: 'The Intimate Celebration (8 Hours)',
        tagline: 'Ideal for single-venue boutique weddings & elopements',
        price: 1850,
        deposit: 500,
        duration: '8 Continuous Hours',
        deliverables: '450+ Master Color-Graded High-Res Files',
        highlights: [
          '1 Principal Master Photographer',
          'Full Ceremony, Family Portraits & Reception Coverage',
          'Private Online 4K Vault with Unrestricted Print Rights',
          '48-Hour Sneak Peek (30 Highlight Images)',
          'Pre-Wedding Timeline & Lighting Masterplan'
        ],
        idealFor: 'Intimate gatherings up to 100 guests'
      },
      {
        id: 'wed-p-signature',
        name: 'The Signature Story (Full Day + 35mm Film)',
        tagline: 'Our premier wedding documentation collection',
        price: 2800,
        deposit: 800,
        duration: '11 Continuous Hours',
        deliverables: '750+ Master Images + 35mm Analog Film Rolls + Linen Album',
        highlights: [
          '2 Master Photographers (Principal + Second Angle Lead)',
          'Getting Ready through Late Night Reception Dancing',
          '3 Rolls of Authentic Kodak Portra Film Hand-Developed',
          'Includes 12×12 Hand-Bound Italian Linen Heirloom Album',
          'Online 4K Gallery Vault with Lifetime Backup',
          'Complimentary 90-Minute Engagement Session'
        ],
        popular: true,
        idealFor: 'Full day celebrations with 100–350 guests'
      },
      {
        id: 'wed-p-destination',
        name: 'The Grand Weekend (3 Days)',
        tagline: 'Complete weekend documentation (Traditional + Church + Ocean Reception)',
        price: 4950,
        deposit: 1500,
        duration: '3 Days (Traditional Wedding, White Wedding, Farewell Beach Brunch)',
        deliverables: '1,200+ Master Images + 4K Highlight Reel + Master Leather Box',
        highlights: [
          '2 Principal Photographers + Dedicated Drone Specialist',
          'Covers Traditional Liberian Ceremony, Church Vows, and Ocean Reception',
          'Includes 3-5 Minute 4K Cinematic Highlight Film with Audio Vows',
          'Custom Hand-Crafted Tuscan Leather 40-Page Album Box',
          'All Global & Coastal Logistics Handled'
        ],
        idealFor: 'Grand destination weddings in Robertsport, Monrovia, Paris, New York'
      }
    ],
    addOns: [
      { id: 'add-drone', name: '4K Drone Aerial Coastal Photography', price: 280, description: 'Capturing sweeping oceanfront, venue, and landscape establishing views.' },
      { id: 'add-parent-albums', name: 'Set of 2 Duplicate Parent Linen Albums', price: 420, description: 'Two 8×8 matching copies of the main wedding album for parents.' }
    ],
    processSteps: [
      { step: '01', title: 'Consultation & Chemistry Call', description: 'We discuss your wedding vision, venue aesthetics, and family traditions.', timing: 'Initial Contact' },
      { step: '02', title: 'Timeline & Light Coordination', description: 'We ensure sunset golden hour light is maximized for couple portraits.', timing: '30 Days Prior' },
      { step: '03', title: 'The Wedding Day', description: 'Discreet, poised, and ever-observant. We capture both the grand spectacle and quiet glances.', timing: 'Wedding Day' },
      { step: '04', title: 'Curation, Grading & Album Design', description: '48-hour preview release followed by complete curated story delivery.', timing: '3–4 Weeks Post' }
    ],
    faqs: [
      { question: 'Do you cover weddings outside Monrovia?', answer: 'Yes! We travel regularly to Robertsport, Marshall, Buchanan, and internationally across West Africa, Europe, and the Americas.' }
    ],
    testimonials: [
      { client: 'Varney & Sando Sherman', role: 'Robertsport Coastal Wedding', location: 'Grand Cape Mount, Liberia', quote: 'Looking through our wedding gallery felt like watching an ocean cinema masterpiece. The 35mm film grain and Atlantic light feel so authentically Liberian.', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80', rating: 5 }
    ]
  },
  {
    id: 'srv-couples',
    slug: 'couples',
    title: 'Couples & Intimate Engagements',
    subtitle: 'Romance • Analog Film • Candid • Cinematic',
    tag: 'Coastal & Studio',
    heroQuote: '“Real romance is found in unposed gestures—the quiet ocean breeze, an inside joke, the warmth of shared silence.”',
    description: 'We ditch stiff, cliché poses in favor of cinematic coastal micro-adventures. Along the Robertsport surf line, Marshall beach palm trails, or inside our Sinkor daylight loft.',
    coverImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85'
    ],
    startingPrice: 320,
    packages: [
      {
        id: 'coup-p-sunset',
        name: 'The Golden Hour Romance (90 Mins)',
        tagline: 'A seamless sunset story at a scenic coastal or loft location',
        price: 320,
        deposit: 120,
        duration: '90 Minutes',
        deliverables: '35 Master High-Res Color Graded Files',
        highlights: [
          '1 Scenic Location (Marshall Beach, Robertsport, or Loft)',
          '2 Outfit Variations',
          'Private Online 4K Gallery within 4 Days',
          'High Resolution Files with Full Print Rights'
        ],
        idealFor: 'Engagements, Anniversaries, Save-the-Date'
      },
      {
        id: 'coup-p-cinema',
        name: 'The Editorial Romance (Half-Day + Film)',
        tagline: 'Our signature date story with 35mm analog film rolls',
        price: 480,
        deposit: 180,
        duration: '3.5 Hours',
        deliverables: '70 Master Files + 1 Roll 35mm Film + 12x16 Print',
        highlights: [
          '2 Distinct Locations (e.g. Architecture + Coastal Sunset)',
          'Includes 1 Roll of Kodak Portra 400 Analog Film',
          'Includes 12×16 Fine Art Archival Cotton Rag Print',
          'Complimentary Wine / Beverage Styling Refreshment'
        ],
        popular: true,
        idealFor: 'Save-the-Date campaigns, high-fashion couples'
      }
    ],
    addOns: [],
    processSteps: [
      { step: '01', title: 'Location Selection', description: 'Choosing between Atlantic surf lines, lush palm groves, or architectural lofts.', timing: 'Week Before' },
      { step: '02', title: 'The Date Shoot', description: 'An unhurried date experience with organic guidance and genuine laughter.', timing: 'Shoot Day' },
      { step: '03', title: 'Gallery Delivery', description: 'Master graded files ready in your private vault.', timing: '3–5 Days' }
    ],
    faqs: [],
    testimonials: [
      { client: 'Nadine & Cedric', role: 'Marshall Beach Engagement', location: 'Margibi County, Liberia', quote: 'We forgot the cameras were even there. The photos look like stills from a romantic European film set on the Atlantic coast.', image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=400&q=80', rating: 5 }
    ]
  },
  {
    id: 'srv-family',
    slug: 'family',
    title: 'Family & Generational Heritage',
    subtitle: 'Heirloom • Multi-Generational • Natural • Warmth',
    tag: 'Sinkor Studio & Private Estates',
    heroQuote: '“Children grow in the blink of an eye. We craft the physical anchor that holds their innocence forever.”',
    description: 'Celebrating maternal warmth, fraternal laughter, and the majestic presence of elders. We build family portraits worthy of museum walls.',
    coverImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85'
    ],
    startingPrice: 380,
    packages: [
      {
        id: 'fam-p-core',
        name: 'The Immediate Family Session',
        tagline: 'Up to 6 family members in studio or garden',
        price: 380,
        deposit: 150,
        duration: '90 Minutes',
        deliverables: '35 Master Files + 12x16 Print',
        highlights: [
          'Group Compositions + Individual Child Portraits',
          'Soft Natural Lighting Loft Access',
          'Private Online Gallery with Print Store'
        ],
        idealFor: 'Parents with young children or teens'
      },
      {
        id: 'fam-p-legacy',
        name: 'The Multi-Generational Dynasty',
        tagline: 'Grandparents, children, and grandchildren united',
        price: 620,
        deposit: 200,
        duration: '3 Hours',
        deliverables: '80 Master Files + 20x30 Framed Oak Masterpiece',
        highlights: [
          'Up to 18 Family Members',
          'Sub-grouping combinations (Grandparents & kids, siblings, couples)',
          'Includes Handcrafted 20×30 Solid White Oak Framed Centerpiece',
          'On-Location at your family residence or our Sinkor Loft'
        ],
        popular: true,
        idealFor: 'Milestone anniversaries and matriarch tributes'
      }
    ],
    addOns: [],
    processSteps: [
      { step: '01', title: 'Wardrobe Harmony', description: 'Guidance on traditional Liberian textiles, linen, and earth tones.', timing: 'Pre-Shoot' },
      { step: '02', title: 'The Session', description: 'Fun, zero-pressure atmosphere for kids and grandparents alike.', timing: 'Shoot Day' },
      { step: '03', title: 'Heirloom Delivery', description: 'Museum-grade framed prints delivered ready to hang.', timing: '1–2 Weeks' }
    ],
    faqs: [],
    testimonials: [
      { client: 'The Tamba & Gbessagee Family', role: '3 Generations Heritage', location: 'Sinkor, Monrovia', quote: 'Having our 92-year-old matriarch photographed with her great-grandchildren in this gallery quality is priceless for our family history.', image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=400&q=80', rating: 5 }
    ]
  },
  {
    id: 'srv-events',
    slug: 'events',
    title: 'Events, Galas & Diplomatic Summits',
    subtitle: 'Black Tie • VIP Summits • Concerts • Exhibitions',
    tag: 'Discreet Event Coverage',
    heroQuote: '“High society demands high aesthetics. We bring red-carpet poise and razor-sharp documentary speed.”',
    description: 'From diplomatic summits at Mamba Point to cultural galas and private banquets. We capture VIP guests, ambiance, and keynote speeches with silent cameras.',
    coverImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85'
    ],
    startingPrice: 650,
    packages: [
      {
        id: 'evt-p-gala',
        name: 'The Soirée Coverage (4 Hours)',
        tagline: 'Perfect for galas, award nights, and private banquets',
        price: 650,
        deposit: 200,
        duration: '4 Hours',
        deliverables: '200+ Master Files + Curated Press Highlights',
        highlights: [
          '1 Lead Event Photographer in Black-Tie Attire',
          'Same-Night Press Selection (15 Images for Social / PR)',
          'Full Color Graded Gallery delivered in 48 Hours',
          'Full Press and Corporate Usage License'
        ],
        idealFor: 'Corporate galas, art openings, brand activations'
      }
    ],
    addOns: [],
    processSteps: [],
    faqs: [],
    testimonials: [
      { client: 'West African Diplomatic Council', role: 'Event Director', location: 'Mamba Point, Monrovia', quote: 'Homie Studio’s photographers dress with sophistication, blend into VIP rooms effortlessly, and deliver press photos with lightning speed.', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=400&q=80', rating: 5 }
    ]
  },
  {
    id: 'srv-commercial',
    slug: 'commercial',
    title: 'Commercial & Editorial Campaigns',
    subtitle: 'Fashion • Architecture • Lookbooks • Luxury Brands',
    tag: 'Agency & Brand Productions',
    heroQuote: '“We elevate brand imagery from generic stock into culturally resonant visual prestige.”',
    description: 'We collaborate with luxury fashion ateliers, architectural design firms, hotels, and lifestyle brands across West Africa to execute high-impact commercial campaigns.',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85'
    ],
    startingPrice: 1200,
    packages: [
      {
        id: 'com-p-lookbook',
        name: 'Fashion Lookbook & Campaign (Full Day)',
        tagline: 'Up to 15 styled looks with studio or on-location lighting',
        price: 1500,
        deposit: 500,
        duration: 'Full Day (8 Hours)',
        deliverables: '40 Master High-End Retouched Editorial Campaign Files',
        highlights: [
          'Medium Format 100MP Camera Systems (Phase One & Hasselblad)',
          'Tethered 4K Monitor Station for Creative Directors',
          'High-End Skin, Fabric & Color Retouching included',
          'Full Global Commercial Advertising Rights (Digital + Print)'
        ],
        popular: true,
        idealFor: 'Apparel brands, jewelry, luxury cosmetics'
      }
    ],
    addOns: [],
    processSteps: [],
    faqs: [],
    testimonials: [
      { client: 'West Coast Architectural Atelier', role: 'Lead Architect', location: 'Monrovia', quote: 'Homie Studio understands the poetry of ocean light and tropical hardwoods better than anyone in the industry.', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80', rating: 5 }
    ]
  },
  {
    id: 'srv-video',
    slug: 'video',
    title: 'Cinematic Films & Video Production',
    subtitle: 'Brand Films • Wedding Cinema • 4K Anamorphic • Sound Design',
    tag: 'ARRI Cinema Systems',
    heroQuote: '“Every frame has a heartbeat. We craft motion pictures with intentional acoustic layers and cinema optics.”',
    description: 'We produce short films, cinematic wedding films, brand manifestos, and music visuals using ARRI Alexa and RED cinema camera systems with anamorphic lenses.',
    coverImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1800&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1200&q=85'
    ],
    startingPrice: 950,
    packages: [
      {
        id: 'vid-p-short',
        name: 'The Brand / Wedding Cinematic Trailer (3–4 Mins)',
        tagline: 'High-impact 4K short with custom music scoring',
        price: 950,
        deposit: 300,
        duration: '1 Full Production Day',
        deliverables: '3–4 Minute 4K Master Film + 60s Social Cut',
        highlights: [
          'Shot on ARRI Alexa / RED Cinema Rig with Prime Glass',
          'Professional Spatial Sound Recording & Audio Design',
          'DaVinci Resolve Film Color Grading with Film Grain Emulation',
          'Licensed Cinematic Soundtrack Included'
        ],
        popular: true,
        idealFor: 'Brand launches, wedding highlights, music teasers'
      }
    ],
    addOns: [],
    processSteps: [],
    faqs: [],
    testimonials: [
      { client: 'National Heritage & Fine Cinema', role: 'Executive Producer', location: 'Kpatawee Canopy', quote: 'The film captures the ancient soul of the rainforest with acoustic depth that gave our audience chills.', image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80', rating: 5 }
    ]
  }
];
