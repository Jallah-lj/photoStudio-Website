import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  try {
    const db = readDb();
    return NextResponse.json({ success: true, inquiries: db.inquiries });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    const id = body.id || `inq-${Date.now()}`;
    const newInquiry = {
      id,
      clientName: body.clientName || 'Inquiring Client',
      email: body.email,
      phone: body.phone || '',
      category: body.category || 'Portrait',
      datePreference: body.datePreference || 'Upcoming Season',
      location: body.location || 'Sinkor Loft / Robertsport',
      budget: body.budget || '$500 — $2,000',
      message: body.message || '',
      status: 'new',
      createdAt: 'Just Now',
    };

    db.inquiries.unshift(newInquiry);
    writeDb(db);

    return NextResponse.json({ success: true, id, inquiry: newInquiry });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
