import { JournalPost } from '@/types';

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'art-natural-light',
    slug: 'art-of-natural-light',
    title: 'The Art of Natural Light: Why We Favor Afternoon Shadows',
    subtitle: 'An exploration of chiaroscuro, low sun angles, and the organic sculpting of human presence.',
    excerpt: 'In an era of hyper-saturated flash strobes, we choose to wait for the exact eleven minutes when the sun dips beneath the limestone ridge.',
    publishedAt: 'July 28, 2026',
    readTime: '6 min read',
    author: {
      name: 'Homie Visual Director',
      role: 'Principal Cinematographer & Founder',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    category: 'Studio Philosophy',
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85'
    ],
    content: {
      lead: 'Light is not merely the medium through which film exposes; it is the silent co-author of every emotional truth.',
      sections: [
        {
          heading: '1. The Velocity of Twilight',
          body: 'There is a profound psychological difference between artificial light beamed from an umbrella and the gentle, wrapping photons of a fading African afternoon. When you place a subject in natural northern daylight, their eyes relax. Their pupils dilate. The tension in the jaw dissipates because there is no sudden burst of blinding xenon flash.',
          quote: 'We do not illuminate faces to reveal perfection; we shade them to reveal depth.'
        },
        {
          heading: '2. The Role of Negative Fill',
          body: 'Many modern photographers obsess over adding more light—reflectors below the chin, rim lights behind the ears, hair lights overhead. At Homie Studio, we often do the exact opposite. We bring in massive black wool flags to absorb excess bounce, sculpting the jawline with natural negative fill. This produces the chiaroscuro look made legendary by Caravaggio and Rembrandt.',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1400&q=85',
          imageCaption: 'Sculpted chiaroscuro portrait using single-source daylight and black wool negative fill.'
        },
        {
          heading: '3. Selecting the Lens to Match the Mood',
          body: 'We pair this lighting approach with medium-format optics (Hasselblad HC 100mm and Leica Summilux primes). The subtle transition from razor-sharp focus on the iris to creamy, painterly falloff on the ears creates an intimate three-dimensional illusion on museum cotton paper.'
        }
      ],
      conclusion: 'Next time you sit for a portrait with us, notice the stillness of the room. We aren’t adjusting dials; we are listening to the sun.'
    },
    tags: ['Natural Light', 'Chiaroscuro', 'Studio Craft', 'Editorial']
  },
  {
    id: 'tuscan-villa-film',
    slug: 'documenting-tuscan-villa-wedding',
    title: 'Documenting a 3-Day Tuscan Villa Celebration on 35mm & 120 Film',
    subtitle: 'Behind the scenes in Val d’Orcia with two Contax 645s and twenty rolls of Kodak Portra.',
    excerpt: 'How we approached Elena and Matteo’s destination wedding with the discipline of documentary filmmakers rather than formal wedding stagers.',
    publishedAt: 'June 18, 2026',
    readTime: '8 min read',
    author: {
      name: 'Claire Dupont',
      role: 'Lead Destination Photographer',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80'
    },
    category: 'Behind The Lens',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85'
    ],
    content: {
      lead: 'When Elena contacted our studio, her first sentence was: “We don’t want to stop our party for 2 hours to pose by a fountain.” We couldn’t have agreed more.',
      sections: [
        {
          heading: '1. The Grain of Truth in Analog Film',
          body: 'Digital cameras capture millions of pixels with sterile, clinical perfection. But analog film—specifically Kodak Portra 400 pushed one stop—captures the tactile feeling of summer warmth, linen dust, and candlelight. The chemical emulsion renders skin tones with an unmatched creaminess.',
          quote: 'A photograph should smell like the summer wind that blew across the terrace.'
        },
        {
          heading: '2. The Unobtrusive Observer',
          body: 'We moved through the 300-year-old villa with small Leica M rangefinders and quiet mechanical shutters. When you don’t brandish huge zoom lenses with blinking red lights, guests forget you are there. They dance freely, whisper secret jokes, and wipe unvarnished tears.',
          image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85',
          imageCaption: 'The late-night champagne toast under the ancient wisteria canopy.'
        }
      ],
      conclusion: 'The final heirloom album was bound in Florentine terracotta leather and printed on archival museum matte board—a physical testament to a weekend that will never fade.'
    },
    tags: ['Destination Wedding', 'Tuscany', '35mm Film', 'Documentary']
  },
  {
    id: 'archival-print-guide',
    slug: 'collectors-guide-to-fine-art-prints',
    title: 'A Collector’s Guide to Fine Art Prints & Archival Longevity',
    subtitle: 'Understanding 100% cotton rag, pigment stability, and anti-reflective museum glass.',
    excerpt: 'Why the choice of Hahnemühle paper, 12-color mineral pigment inks, and solid white oak frames matters for your home’s visual heritage.',
    publishedAt: 'May 30, 2026',
    readTime: '5 min read',
    author: {
      name: 'Marc Laurent',
      role: 'Master Printmaker & Colorist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    category: 'Collector Guide',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85'
    ],
    content: {
      lead: 'A digital image lives on a fleeting phone screen. A fine art archival print lives on a gallery wall for generations.',
      sections: [
        {
          heading: '1. Why 100% Cotton Rag Matters',
          body: 'Standard commercial photo papers are made from wood pulp bleached with chlorine and acid, causing them to turn yellow and brittle within 15 years. Hahnemühle Photo Rag is made of 100% pure cotton fibers with zero optical brighteners, guaranteeing archival museum stability for well over 100 years.',
          quote: 'Archival paper is a tactile contract between the artist and eternity.'
        },
        {
          heading: '2. Mineral Pigments vs Chemical Dyes',
          body: 'We utilize 12-color Epson UltraChrome PRO pigment inks formulated with microscopic mineral particles. Unlike liquid dye inks that fade under ambient window light, these mineral crystals resist ultraviolet degradation and maintain deep D-Max black saturation.'
        }
      ],
      conclusion: 'Every print dispatched from Homie Studio includes an embossed certificate of authenticity and is signed by our master printmaker.'
    },
    tags: ['Fine Art Prints', 'Archival Paper', 'Framing', 'Collector Guide']
  }
];
