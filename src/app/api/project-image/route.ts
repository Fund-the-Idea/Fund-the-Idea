import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawId = (searchParams.get('id') || '').toLowerCase().trim();
  if (!/^[a-z0-9-]+$/.test(rawId)) {
    return NextResponse.json({ error: 'Invalid project ID' }, { status: 400 });
  }

  const publicDir = path.join(process.cwd(), 'public', 'images', 'projects');
  const destFile = path.join(publicDir, `${rawId}.jpg`);

  if (fs.existsSync(destFile)) {
    const data = fs.readFileSync(destFile);
    return new NextResponse(data, {
      headers: {
        'Content-Type': 'image/jpeg',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
}
