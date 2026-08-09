import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  try {
    const db = readDb();
    return NextResponse.json({ success: true, team: db.teamMembers });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    const id = body.id || `team-${Date.now()}`;
    const newMember = {
      id,
      name: body.name,
      role: body.role || 'Master Colorist & Printmaker',
      email: body.email,
      phone: body.phone || '+231 77 000 0000',
      status: 'active',
      assignedGear: body.assignedGear || 'Studio Equipment',
      permissions: body.permissions || ['orders', 'calendar', 'media_vault'],
      avatar: body.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      temporaryPassword: body.temporaryPassword || 'HM-SEC-84920',
      hasCustomPassword: true,
    };

    db.teamMembers.push(newMember);
    writeDb(db);

    return NextResponse.json({ success: true, id, member: newMember });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const db = readDb();

    db.teamMembers = db.teamMembers.map((t) => {
      if (t.id === body.id) {
        return {
          ...t,
          temporaryPassword: body.password || t.temporaryPassword,
          role: body.role || t.role,
          status: body.status || t.status,
          hasCustomPassword: body.password ? true : t.hasCustomPassword,
        };
      }
      return t;
    });

    writeDb(db);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Staff ID required' }, { status: 400 });
    }

    const db = readDb();
    db.teamMembers = db.teamMembers.filter((t) => t.id !== id);
    writeDb(db);

    return NextResponse.json({ success: true, message: 'Team member removed' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
