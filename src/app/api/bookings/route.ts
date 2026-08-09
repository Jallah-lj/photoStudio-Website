import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  try {
    const db = readDb();
    return NextResponse.json({ success: true, bookings: db.bookings });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    const bookingRef = body.bookingRef || `HOMIE-BK-${Math.floor(100000 + Math.random() * 900000)}`;

    const newBooking = {
      id: `bk-${Date.now()}`,
      bookingRef,
      client: body.clientName || 'Private Client',
      email: body.email || '',
      phone: body.phone || '',
      service: body.serviceTitle || 'Editorial Photography',
      package: body.packageTitle || 'Signature Package',
      date: body.date || '2026-10-01',
      slot: body.timeSlot || 'Golden Hour',
      location: body.location || 'Sinkor Loft, Monrovia',
      total: body.totalEstimated || 380,
      depositPaid: body.depositPaid || 150,
      depositStatus: 'paid',
      status: 'confirmed',
      notes: body.notes || '',
      assignedStaff: body.assignedStaff || 'Tamba Warner (Principal)',
      createdAt: new Date().toISOString(),
    };

    db.bookings.unshift(newBooking);
    writeDb(db);

    return NextResponse.json({ success: true, bookingRef, booking: newBooking });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    db.bookings = db.bookings.map((bk) => {
      if (bk.id === body.bookingId || bk.bookingRef === body.bookingId) {
        return {
          ...bk,
          status: body.status || bk.status,
          assignedStaff: body.assignedStaff || bk.assignedStaff,
        };
      }
      return bk;
    });

    writeDb(db);
    return NextResponse.json({ success: true, message: 'Booking updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
