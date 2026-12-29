import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendLeadNotificationEmail } from '@/lib/email';
import { getClientIp, rateLimit, rateLimitResponse, logApiError, stripControlChars } from '@/lib/security';

export async function POST(request: Request) {
  const rl = rateLimit(`contact:${getClientIp(request)}`, 5, 60 * 60 * 1000);
  if (!rl.allowed) return rateLimitResponse(rl.retryAfterSec);

  try {
    const body = await request.json();
    const { name, email, phone, category, message, conceptStage, primaryNeed, website } = body;

    if (website && String(website).trim()) {
      return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
    }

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

    const recipientEmail = (process.env.ADMIN_EMAIL || 'office.fundtheidea@gmail.com').trim();
    const timestamp = new Date().toISOString();

    const cleanName = stripControlChars(String(name)).slice(0, 120);
    const cleanEmail = stripControlChars(String(email)).slice(0, 254);
    const cleanPhone = stripControlChars(String(phone)).slice(0, 32);
    const cleanCategory = stripControlChars(String(category || 'General')).slice(0, 64);
    const cleanMessage = String(message).trim().slice(0, 5000);
    const cleanConceptStage = conceptStage ? stripControlChars(String(conceptStage)).slice(0, 100) : undefined;
    const cleanPrimaryNeed = primaryNeed ? stripControlChars(String(primaryNeed)).slice(0, 120) : undefined;

    if (!cleanName || !cleanEmail || !cleanPhone || !cleanMessage) {
      return NextResponse.json(
        { error: 'Missing required form fields.' },
        { status: 400 }
      );
    }

    // Format message for database display including stage & need if provided
    const stagePrefix = (cleanConceptStage || cleanPrimaryNeed)
      ? `[Stage: ${cleanConceptStage || 'N/A'} | Requirement: ${cleanPrimaryNeed || 'N/A'}]\n\n`
      : '';
    const fullMessageForStorage = `${stagePrefix}${cleanMessage}`;

    // 1. Primary Persistence: Save directly to Supabase PostgreSQL database
    let dbSubmissionId = `lead_${Date.now()}`;
    let dbSaved = false;
    try {
      const dbEntry = await prisma.ideaSubmission.create({
        data: {
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          category: cleanCategory,
          message: fullMessageForStorage,
          status: 'New',
        },
      });
      dbSubmissionId = dbEntry.id;
      dbSaved = true;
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
      conceptStage: cleanConceptStage,
      primaryNeed: cleanPrimaryNeed,
      message: cleanMessage,
      recipientEmail,
      submittedAt: timestamp,
    };

    // 2. Automated Email Dispatch to Admin
    const emailResult = await sendLeadNotificationEmail(newLead);

    if (!dbSaved && !emailResult.success) {
      return NextResponse.json(
        { error: 'Unable to persist or deliver your inquiry right now. Please try again later.' },
        { status: 503 }
      );
    }

    // Optional webhook dispatch if configured (HTTPS only)
    if (process.env.CONTACT_WEBHOOK_URL) {
      try {
        const webhookUrl = new URL(process.env.CONTACT_WEBHOOK_URL);
        if (webhookUrl.protocol !== 'https:') {
          console.warn('[Contact API] Skipping non-HTTPS CONTACT_WEBHOOK_URL.');
        } else {
          await fetch(webhookUrl.toString(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newLead),
          });
        }
      } catch (err) {
        logApiError('[Contact API] Webhook dispatch notice', err);
      }
    }

    // 4. Server-side log for real-time monitoring
    console.log('\n======================================================');
    console.log(`📨 [NEW IDEA SUBMISSION ROUTED TO: ${recipientEmail}]`);
    console.log(`Founder:   ${newLead.name}`);
    console.log(`Email:     ${newLead.email}`);
    console.log(`Phone:     ${newLead.phone}`);
    console.log(`Category:  ${newLead.category}`);
    if (newLead.conceptStage) console.log(`Stage:     ${newLead.conceptStage}`);
    if (newLead.primaryNeed) console.log(`Need:      ${newLead.primaryNeed}`);
    console.log(`Time:      ${newLead.submittedAt}`);
    console.log(`Email:     ${emailResult.success ? `Dispatched via ${emailResult.provider}` : `Pending config (${emailResult.error || 'no credentials'})`}`);
    console.log('======================================================\n');

    return NextResponse.json({
      success: true,
      message: `Inquiry successfully received and routed to ${recipientEmail}`,
      lead: newLead,
      emailSent: emailResult.success,
      emailProvider: emailResult.provider,
    });
  } catch (error) {
    logApiError('[Contact API Error]', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
