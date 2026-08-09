import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { SIZES, MATERIALS, FRAMES } from '@/data/products';

export async function GET() {
  try {
    const db = readDb();
    return NextResponse.json({ success: true, products: db.products });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    const id = body.id || `prod-${Date.now()}`;
    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const newProd = {
      id,
      slug,
      title: body.title,
      subtitle: body.subtitle || 'Limited Edition Fine Art Print',
      category: body.category || 'fine-art-prints',
      categoryLabel: body.categoryLabel || 'Fine Art Print',
      orientation: body.orientation || 'portrait',
      basePrice: body.basePrice || 95,
      stock: body.stock || 25,
      edition: body.edition || 'Limited Edition of 50',
      inStock: true,
      featured: true,
      bestseller: false,
      images: body.images || {
        primary: body.imageUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85',
        roomMockup: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        detail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=85',
        framing: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85',
      },
      rating: 5.0,
      reviewCount: 0,
      sizes: SIZES,
      materials: MATERIALS,
      frames: FRAMES,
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

    db.products.unshift(newProd);
    writeDb(db);

    return NextResponse.json({ success: true, id, slug, product: newProd });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    db.products = db.products.map((p) => {
      if (p.id === body.id) {
        return {
          ...p,
          stock: typeof body.stock === 'number' ? body.stock : p.stock,
          basePrice: typeof body.basePrice === 'number' ? body.basePrice : p.basePrice,
        };
      }
      return p;
    });

    writeDb(db);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
