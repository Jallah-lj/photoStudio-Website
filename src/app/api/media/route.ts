import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  try {
    const db = readDb();
    return NextResponse.json({ success: true, media: db.mediaAssets });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    const id = body.id || `med-${Date.now()}`;
    const newAsset = {
      id,
      filename: body.filename || 'Master_Asset.tif',
      folder: body.folder || 'Fine Art Prints',
      url: body.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85',
      fileSize: body.fileSize || '42.8 MB',
      resolution: body.resolution || '11600 × 8700 px (100MP)',
      camera: body.camera || 'Hasselblad H6D-100c',
      lens: body.lens || 'HC 100mm f/2.2 Prime',
      uploadedAt: body.uploadedAt || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      mediaType: body.mediaType || 'image',
      duration: body.duration || undefined,
      codec: body.codec || undefined,
    };

    // Filter out duplicate if id exists
    db.mediaAssets = [newAsset, ...db.mediaAssets.filter((m) => m.id !== id)];
    writeDb(db);

    return NextResponse.json({ success: true, id, asset: newAsset });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const ids = searchParams.get('ids');

    const db = readDb();
    if (ids) {
      const idList = ids.split(',');
      db.mediaAssets = db.mediaAssets.filter((m) => !idList.includes(m.id));
    } else if (id) {
      db.mediaAssets = db.mediaAssets.filter((m) => m.id !== id);
    } else {
      return NextResponse.json({ success: false, error: 'Asset ID required' }, { status: 400 });
    }

    writeDb(db);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
