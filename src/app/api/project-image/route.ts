import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Known artifact paths for generated project visuals
const ARTIFACT_MAPPINGS: Record<string, string> = {
  'omniflow': 'C:\\Users\\barath\\.gemini\\antigravity-ide\\brain\\f67c3540-0e71-48fc-b6d8-3bf3618314cd\\omniflow_preview_1789461452763.jpg',
  'pulsesync': 'C:\\Users\\barath\\.gemini\\antigravity-ide\\brain\\f67c3540-0e71-48fc-b6d8-3bf3618314cd\\pulsesync_preview_1789461515033.jpg',
  'verdegrid': 'C:\\Users\\barath\\.gemini\\antigravity-ide\\brain\\f67c3540-0e71-48fc-b6d8-3bf3618314cd\\verdegrid_preview_1789461580620.jpg',
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = (searchParams.get('id') || '').toLowerCase().trim();

  const publicDir = path.join(process.cwd(), 'public', 'images', 'projects');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const destFile = path.join(publicDir, `${id}.jpg`);

  // Check if already in public/
  if (fs.existsSync(destFile)) {
    const data = fs.readFileSync(destFile);
    return new NextResponse(data, {
      headers: {
        'Content-Type': 'image/jpeg',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  // Check if in artifact mappings and copy
  const srcPath = ARTIFACT_MAPPINGS[id];
  if (srcPath && fs.existsSync(srcPath)) {
    try {
      fs.copyFileSync(srcPath, destFile);
      const data = fs.readFileSync(destFile);
      return new NextResponse(data, {
        headers: {
          'Content-Type': 'image/jpeg',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    } catch (e) {
      console.error('Error copying project visual asset:', e);
    }
  }

  return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
}
