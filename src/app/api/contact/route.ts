import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, category, message } = body;

    // Server-side input validation
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Missing required form fields.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    const recipientEmail = 'offfice.fundtheidea@gmail.com';
    const timestamp = new Date().toISOString();

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanPhone = String(phone).trim();
    const cleanCategory = String(category || 'General').trim();
    const cleanMessage = String(message).trim();

    // 1. Primary Persistence: Save directly to Supabase PostgreSQL database
    let dbSubmissionId = `lead_${Date.now()}`;
    try {
      const dbEntry = await prisma.ideaSubmission.create({
        data: {
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          category: cleanCategory,
          message: cleanMessage,
          status: 'New',
        },
      });
      dbSubmissionId = dbEntry.id;
      console.log('[Contact API] Idea submission saved to database:', dbEntry.id);
    } catch (dbError) {
      console.error('[Contact API] Error saving to Supabase database:', dbError);
    }

    const newLead = {
      id: dbSubmissionId,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      category: cleanCategory,
      message: cleanMessage,
      recipientEmail,
      submittedAt: timestamp,
    };

    // 2. Secondary Persistence: Save to local leads backup file
    try {
      const dataDir = path.join(process.cwd(), 'src', 'data');
      const filePath = path.join(dataDir, 'leads.json');

      let existingLeads: Array<typeof newLead> = [];
      try {
        const fileContent = await fs.readFile(filePath, 'utf-8');
        existingLeads = JSON.parse(fileContent);
      } catch {
        existingLeads = [];
      }

      existingLeads.push(newLead);
      await fs.writeFile(filePath, JSON.stringify(existingLeads, null, 2), 'utf-8');
    } catch (saveError) {
      console.error('[Contact API] Notice on saving lead file:', saveError);
    }

    // 2. Email Dispatch via Cloud Provider (Resend or Webhook if environment configured)
    let emailSent = false;
    let providerUsed = 'stored';

    if (process.env.RESEND_API_KEY) {
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.EMAIL_FROM || 'Fund The Idea <onboarding@resend.dev>',
            to: [recipientEmail],
            reply_to: newLead.email,
            subject: `[Fund The Idea] New Inquiry: ${newLead.category} — ${newLead.name}`,
            html: `
              <h2>New Website Inquiry</h2>
              <p><strong>Name:</strong> ${newLead.name}</p>
              <p><strong>Email:</strong> ${newLead.email}</p>
              <p><strong>Phone:</strong> ${newLead.phone}</p>
              <p><strong>Category:</strong> ${newLead.category}</p>
              <p><strong>Submitted At:</strong> ${newLead.submittedAt}</p>
              <hr />
              <h3>Message:</h3>
              <p style="white-space: pre-line;">${newLead.message}</p>
            `,
          }),
        });

        if (res.ok) {
          emailSent = true;
          providerUsed = 'resend';
        }
      } catch (err) {
        console.error('[Contact API] Resend email dispatch error:', err);
      }
    } else if (process.env.CONTACT_WEBHOOK_URL) {
      try {
        const res = await fetch(process.env.CONTACT_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newLead),
        });
        if (res.ok) {
          emailSent = true;
          providerUsed = 'webhook';
        }
      } catch (err) {
        console.error('[Contact API] Webhook dispatch error:', err);
      }
    }

    // 3. Server-side log for real-time monitoring
    console.log('\n======================================================');
    console.log(`📨 [NEW FORM SUBMISSION ROUTED TO: ${recipientEmail}]`);
    console.log(`Name:      ${newLead.name}`);
    console.log(`Email:     ${newLead.email}`);
    console.log(`Phone:     ${newLead.phone}`);
    console.log(`Category:  ${newLead.category}`);
    console.log(`Time:      ${newLead.submittedAt}`);
    console.log(`Details:   ${newLead.message}`);
    console.log(`Status:    ${emailSent ? `Dispatched via ${providerUsed}` : 'Saved to data/leads.json'}`);
    console.log('======================================================\n');

    return NextResponse.json({
      success: true,
      message: `Inquiry successfully received and routed to ${recipientEmail}`,
      lead: newLead,
      emailSent,
    });
  } catch (error) {
    console.error('[Contact API Error]:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
