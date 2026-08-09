import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  try {
    const db = readDb();
    return NextResponse.json({ success: true, orders: db.orders });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    const orderId = body.orderId || `HOMIE-ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const itemsSummary = typeof body.items === 'string' ? body.items : JSON.stringify(body.items || []);

    const newOrder = {
      id: `ord-${Date.now()}`,
      orderNumber: orderId,
      customerName: body.customerName || 'Valued Collector',
      email: body.email || 'collector@example.com',
      phone: body.phone || '+231 77 000 8492',
      total: body.total || 0,
      currency: body.currency || 'USD',
      paymentMethod: body.paymentMethod || 'momo',
      paymentProvider: body.paymentProvider || (body.paymentMethod === 'momo' ? 'Lonestar MTN MoMo / Orange Money' : 'Card'),
      status: 'processing',
      trackingNumber: 'Pending Darkroom Dispatch',
      items: itemsSummary,
      shippingAddress: body.shippingAddress || 'Sinkor, Monrovia, Liberia',
      deliveryMethod: body.deliveryMethod || 'standard',
      createdAt: new Date().toISOString(),
    };

    db.orders.unshift(newOrder);
    writeDb(db);

    return NextResponse.json({ success: true, orderNumber: orderId, order: newOrder });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    db.orders = db.orders.map((ord) => {
      if (ord.id === body.orderId || ord.orderNumber === body.orderId) {
        return {
          ...ord,
          status: body.status || ord.status,
          trackingNumber: body.trackingNumber !== undefined ? body.trackingNumber : ord.trackingNumber,
        };
      }
      return ord;
    });

    writeDb(db);
    return NextResponse.json({ success: true, message: 'Order updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
