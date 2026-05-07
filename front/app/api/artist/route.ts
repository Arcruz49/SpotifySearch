import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id') ?? '';

  const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:5260';
  const res = await fetch(`${backendUrl}/accounts/artists?id=${encodeURIComponent(id)}`);

  if (!res.ok) {
    return NextResponse.json({ error: 'Backend error' }, { status: res.status });
  }

  return NextResponse.json(await res.json());
}
