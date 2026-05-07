import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const id = new URL(request.url).searchParams.get('id') ?? '';
  const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:5260';
  const res = await fetch(`${backendUrl}/accounts/artists/albums?id=${encodeURIComponent(id)}`);
  if (!res.ok) return NextResponse.json({ error: 'Backend error' }, { status: res.status });
  return NextResponse.json(await res.json());
}
