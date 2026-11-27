import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    return new Response(null, { status: 404 });
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT) || 465;
    const isSecure = process.env.SMTP_SECURE === 'false' ? false : (port === 465 || !process.env.SMTP_PORT);
    const user = (process.env.SMTP_USER || process.env.ADMIN_EMAIL || 'office.fundtheidea@gmail.com').trim();
    const pass = process.env.SMTP_PASS?.trim();

    if (!pass) {
      return NextResponse.json({
        success: false,
        error: 'SMTP_PASS is not detected in process.env. Server restart may be required.',
      }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: isSecure,
      auth: {
        user,
        pass,
      },
    });

    // Verify SMTP connection configuration
    await transporter.verify();

    return NextResponse.json({
      success: true,
      message: 'SMTP credentials verified successfully! Nodemailer is authenticated with Gmail.',
    });
  } catch (error: unknown) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }
}
