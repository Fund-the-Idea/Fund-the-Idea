
export interface EmailLeadPayload {
  name: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  conceptStage?: string;
  primaryNeed?: string;
  submittedAt?: string;
}

export interface EmailDispatchResult {
  success: boolean;
  provider: 'smtp' | 'resend' | 'none';
  messageId?: string;
  error?: string;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch] ?? ch));
}

/**
 * Sends an email notification to the Admin when a user submits an idea / enquiry.
 */
export async function sendLeadNotificationEmail(lead: EmailLeadPayload): Promise<EmailDispatchResult> {
  const adminEmail = (process.env.ADMIN_EMAIL || 'office.fundtheidea@gmail.com').trim();
  const timestamp = lead.submittedAt || new Date().toISOString();
  const formattedDate = new Date(timestamp).toLocaleString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });

  const cleanPhoneForWa = lead.phone.replace(/[^0-9]/g, '');
  const waUrl = cleanPhoneForWa ? `https://wa.me/${cleanPhoneForWa}` : '';

  const safeSingleLineCategory = lead.category.replace(/[\r\n\x00-\x1F\x7F]/g, ' ').trim();
  const safeSingleLineName = lead.name.replace(/[\r\n\x00-\x1F\x7F]/g, ' ').trim();
  const subject = `[Fund The Idea] New Idea Submission: ${safeSingleLineCategory} — ${safeSingleLineName}`;

  // Plain text version for fallback
  const stageInfoText = lead.conceptStage ? `Stage: ${lead.conceptStage}\nPrimary Need: ${lead.primaryNeed || 'N/A'}\n` : '';
  const textContent = `
NEW IDEA SUBMISSION RECEIVED — FUND THE IDEA
======================================================
Founder Name:  ${lead.name}
Email:         ${lead.email}
Phone:         ${lead.phone}
Category:      ${lead.category}
${stageInfoText}Submitted At:  ${formattedDate}

Concept Briefing / Inquiry Details:
------------------------------------------------------
${lead.message}
======================================================
Reply directly to this email to contact the founder.
  `.trim();

  const safeName = escapeHtml(lead.name);
  const safeEmail = escapeHtml(lead.email);
  const safePhone = escapeHtml(lead.phone);
  const safeCategory = escapeHtml(lead.category);
  const safeStage = lead.conceptStage ? escapeHtml(lead.conceptStage) : '';
  const safeNeed = lead.primaryNeed ? escapeHtml(lead.primaryNeed) : '';
  const safeMessage = escapeHtml(lead.message);
  const safeSubject = escapeHtml(subject);

  // Premium styled HTML email
  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeSubject}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F8F9FA; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A1A1A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #F8F9FA; padding: 36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 620px; background: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #E5E7EB; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);">
          
          <!-- Header Banner -->
          <tr>
            <td style="background: linear-gradient(135deg, #0A1128 0%, #0F52BA 100%); padding: 32px 36px; text-align: left;">
              <span style="display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #93C5FD; margin-bottom: 8px;">
                FUND THE IDEA &middot; INBOX ALERT
              </span>
              <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #FFFFFF; line-height: 1.3;">
                New Idea Submission Received
              </h1>
              <p style="margin: 8px 0 0 0; font-size: 13px; color: #E0E7FF;">
                A founder just submitted a new concept briefing via the Contact portal.
              </p>
            </td>
          </tr>

          <!-- Core Details Card -->
          <tr>
            <td style="padding: 28px 36px 12px 36px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 18px 20px;">
                <tr>
                  <td width="35%" style="padding: 6px 0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #6B7280;">Founder</td>
                  <td width="65%" style="padding: 6px 0; font-size: 14px; font-weight: 600; color: #111827;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #6B7280;">Work Email</td>
                  <td style="padding: 6px 0; font-size: 14px; color: #0F52BA;">
                    <a href="mailto:${encodeURIComponent(lead.email)}" style="color: #0F52BA; text-decoration: none; font-weight: 500;">${safeEmail} &rarr;</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #6B7280;">Contact Number</td>
                  <td style="padding: 6px 0; font-size: 14px; color: #111827;">
                    <a href="tel:${encodeURIComponent(lead.phone)}" style="color: #111827; text-decoration: none;">${safePhone}</a>
                    ${waUrl ? ` &middot; <a href="${waUrl}" target="_blank" style="color: #059669; text-decoration: none; font-weight: 600; font-size: 12px;">WhatsApp &rarr;</a>` : ''}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #6B7280;">Vertical / Category</td>
                  <td style="padding: 6px 0; font-size: 14px; font-weight: 600; color: #111827;">
                    <span style="display: inline-block; background: #DBEAFE; color: #1E40AF; padding: 2px 10px; border-radius: 4px; font-size: 12px;">
                      ${safeCategory}
                    </span>
                  </td>
                </tr>
                ${safeStage ? `
                <tr>
                  <td style="padding: 6px 0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #6B7280;">Project Maturity</td>
                  <td style="padding: 6px 0; font-size: 13px; font-weight: 500; color: #374151;">${safeStage}</td>
                </tr>` : ''}
                ${safeNeed ? `
                <tr>
                  <td style="padding: 6px 0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #6B7280;">Primary Need</td>
                  <td style="padding: 6px 0; font-size: 13px; font-weight: 500; color: #374151;">${safeNeed}</td>
                </tr>` : ''}
                <tr>
                  <td style="padding: 6px 0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #6B7280;">Submission Time</td>
                  <td style="padding: 6px 0; font-size: 13px; color: #6B7280;">${formattedDate}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message / Pitch Section -->
          <tr>
            <td style="padding: 12px 36px 24px 36px;">
              <h3 style="margin: 0 0 10px 0; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #4B5563;">
                Concept Briefing &amp; Details
              </h3>
              <div style="background: #FFFFFF; border: 1px solid #E5E7EB; border-left: 4px solid #0F52BA; border-radius: 6px; padding: 18px 20px; font-size: 14px; line-height: 1.6; color: #1F2937; white-space: pre-line;">
${safeMessage}
              </div>
            </td>
          </tr>

          <!-- Call to Action Buttons -->
          <tr>
            <td style="padding: 8px 36px 36px 36px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                    <a href="mailto:${encodeURIComponent(lead.email)}?subject=Re:%20Fund%20The%20Idea%20Inquiry%20%E2%80%94%20${encodeURIComponent(lead.name)}" 
                       style="display: inline-block; background-color: #0F52BA; color: #FFFFFF; font-size: 13px; font-weight: 600; padding: 12px 22px; border-radius: 6px; text-decoration: none; margin: 4px;">
                      Reply by Email &rarr;
                    </a>
                    ${waUrl ? `
                    <a href="${waUrl}" target="_blank"
                       style="display: inline-block; background-color: #25D366; color: #FFFFFF; font-size: 13px; font-weight: 600; padding: 12px 22px; border-radius: 6px; text-decoration: none; margin: 4px;">
                      Chat on WhatsApp &rarr;
                    </a>` : ''}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #F9FAFB; padding: 20px 36px; border-top: 1px solid #E5E7EB; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #9CA3AF;">
                This message was automatically dispatched by <strong>Fund The Idea</strong> submission pipeline.<br />
                Also stored in PostgreSQL database and visible in your Admin Console.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  // 1. Primary Strategy: SMTP (Nodemailer) via Gmail / Custom SMTP
  if (process.env.SMTP_PASS) {
    try {
      const host = process.env.SMTP_HOST || 'smtp.gmail.com';
      const port = Number(process.env.SMTP_PORT) || 465;
      const isSecure = process.env.SMTP_SECURE === 'false' ? false : (port === 465 || !process.env.SMTP_PORT);
      const user = (process.env.SMTP_USER || adminEmail).trim();
      const pass = process.env.SMTP_PASS.trim();

      // Dynamically load nodemailer to prevent missing module errors during builds
      const nodemailerModule = await import('nodemailer' as any).catch(() => null);
      if (!nodemailerModule) {
        throw new Error('nodemailer package is not installed. Run: npm install');
      }
      const nodemailer = nodemailerModule.default || nodemailerModule;

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: isSecure,
        auth: {
          user,
          pass,
        },
      });

      const info = await transporter.sendMail({
        from: `"Fund The Idea" <${user}>`,
        to: adminEmail,
        replyTo: lead.email,
        subject,
        text: textContent,
        html: htmlContent,
      });

      console.log(`[Email Service] Notification successfully sent to ${adminEmail} via SMTP. ID: ${info.messageId}`);
      return { success: true, provider: 'smtp', messageId: info.messageId };
    } catch (smtpError: unknown) {
      console.error('[Email Service] SMTP dispatch error:', smtpError instanceof Error ? smtpError.message : smtpError);
      // Fall through to Resend if available
    }
  }

  // 2. Secondary Strategy: Resend API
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
          to: [adminEmail],
          reply_to: lead.email,
          subject,
          text: textContent,
          html: htmlContent,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        console.log(`[Email Service] Notification sent to ${adminEmail} via Resend. ID: ${data.id}`);
        return { success: true, provider: 'resend', messageId: data.id };
      } else {
        const errData = await res.text();
        console.error('[Email Service] Resend API error response:', errData);
      }
    } catch (resendError: unknown) {
      console.error('[Email Service] Resend dispatch error:', resendError instanceof Error ? resendError.message : resendError);
    }
  }

  console.warn('[Email Service] Notice: Neither SMTP_PASS nor RESEND_API_KEY is configured in environment.');
  return {
    success: false,
    provider: 'none',
    error: 'No active email provider configured (missing SMTP_PASS or RESEND_API_KEY).',
  };
}
