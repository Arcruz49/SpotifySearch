import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query') ?? '';
  const types = searchParams.get('types') ?? 'track,artist,album';
  const limit = searchParams.get('limit') ?? '10';

  const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:5260';
  const url = `${backendUrl}/accounts/search?query=${encodeURIComponent(query)}&types=${types}&limit=${limit}`;

  const res = await fetch(url);
  if (!res.ok) {
    return NextResponse.json({ error: 'Backend error' }, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data);
}
