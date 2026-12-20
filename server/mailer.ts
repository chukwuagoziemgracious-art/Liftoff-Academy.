import nodemailer from 'nodemailer';

export type EmailProvider = 'resend' | 'brevo' | 'smtp' | null;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSmtpConfig(): {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
} | null {
  const user = process.env.SMTP_USER?.trim() || '';
  const pass = process.env.SMTP_PASS?.trim() || '';
  if (!user || !pass) return null;

  let host = process.env.SMTP_HOST?.trim() || '';
  if (!host && /@(gmail|googlemail)\.com$/i.test(user)) {
    host = 'smtp.gmail.com';
  }
  if (!host) return null;

  const portRaw = Number(process.env.SMTP_PORT || '');
  const port = Number.isInteger(portRaw) && portRaw > 0 ? portRaw : 465;
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    secureEnv === 'true' ? true : secureEnv === 'false' ? false : port === 465;

  const from =
    process.env.EMAIL_FROM?.trim() ||
    process.env.SMTP_FROM?.trim() ||
    `LiftOff Academy <${user}>`;

  return { host, port, secure, user, pass, from };
}

export function getEmailDeliveryStatus(): { configured: boolean; provider: EmailProvider } {
  if (process.env.RESEND_API_KEY?.trim()) {
    return { configured: true, provider: 'resend' };
  }
  if (process.env.BREVO_API_KEY?.trim()) {
    return { configured: true, provider: 'brevo' };
  }
  if (getSmtpConfig()) {
    return { configured: true, provider: 'smtp' };
  }
  return { configured: false, provider: null };
}

export async function sendPasswordResetEmail(input: {
  toEmail: string;
  studentName: string;
  recoveryCode: string;
  expiresMinutes?: number;
  academyName?: string;
}): Promise<{ sent: boolean; provider: EmailProvider; reason?: string }> {
  const status = getEmailDeliveryStatus();
  if (!status.configured || !status.provider) {
    return { sent: false, provider: null, reason: 'email_not_configured' };
  }

  const academyName = (input.academyName || 'LiftOff Academy').trim();
  const expiresMinutes = input.expiresMinutes ?? 60;
  const firstName = input.studentName.trim().split(/\s+/)[0] || 'Student';
  const subject = `${input.recoveryCode} is your ${academyName} password reset code`;

  const textBody = [
    `Hello ${firstName},`,
    '',
    `You requested a password reset for your ${academyName} student account.`,
    '',
    `Your 6-digit password reset code is: ${input.recoveryCode}`,
    '',
    `This code expires in ${expiresMinutes} minutes.`,
    `Enter this code on the Account Recovery screen to choose a new password.`,
    '',
    `If you did not request a password reset, you can safely ignore this email.`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; color: #0f172a; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="margin: 0 0 12px; font-size: 20px; color: #0f172a;">${escapeHtml(academyName)} Password Reset</h2>
      <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #334155;">
        Hello ${escapeHtml(firstName)},<br/>
        Use the 6-digit code below to reset your password:
      </p>
      <div style="margin: 20px 0; padding: 16px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 10px; text-align: center;">
        <span style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 28px; font-weight: 700; letter-spacing: 6px; color: #065f46;">
          ${escapeHtml(input.recoveryCode)}
        </span>
      </div>
      <p style="margin: 0 0 12px; font-size: 13px; color: #475569;">
        This code expires in <strong>${expiresMinutes} minutes</strong>. Open the Sign In page, tap <strong>Forgot password?</strong>, and enter this code with your new password.
      </p>
      <p style="margin: 16px 0 0; font-size: 12px; color: #64748b;">
        If you did not request this reset, you can ignore this message.
      </p>
    </div>
  `.trim();

  if (status.provider === 'resend') {
    const apiKey = process.env.RESEND_API_KEY!.trim();
    const from = process.env.EMAIL_FROM?.trim() || `${academyName} <onboarding@resend.dev>`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [input.toEmail],
          subject,
          text: textBody,
          html: htmlBody,
        }),
        signal: controller.signal,
      });
      if (!resp.ok) {
        const errText = await resp.text().catch(() => resp.statusText);
        console.error('[LiftOff Mailer] Resend error:', resp.status, errText.slice(0, 200));
        return { sent: false, provider: 'resend', reason: `resend_${resp.status}` };
      }
      return { sent: true, provider: 'resend' };
    } catch (err) {
      console.error('[LiftOff Mailer] Resend request failed:', err instanceof Error ? err.message : err);
      return { sent: false, provider: 'resend', reason: 'resend_network_error' };
    } finally {
      clearTimeout(timer);
    }
  }

  if (status.provider === 'brevo') {
    const apiKey = process.env.BREVO_API_KEY!.trim();
    const fromEmail = process.env.EMAIL_FROM?.trim() || 'no-reply@liftoffacademy.com';
    const senderMatch = fromEmail.match(/^(.*)<([^>]+)>$/);
    const sender = senderMatch
      ? { name: senderMatch[1].trim() || academyName, email: senderMatch[2].trim() }
      : { name: academyName, email: fromEmail };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);
    try {
      const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender,
          to: [{ email: input.toEmail, name: input.studentName }],
          subject,
          textContent: textBody,
          htmlContent: htmlBody,
        }),
        signal: controller.signal,
      });
      if (!resp.ok) {
        const errText = await resp.text().catch(() => resp.statusText);
        console.error('[LiftOff Mailer] Brevo error:', resp.status, errText.slice(0, 200));
        return { sent: false, provider: 'brevo', reason: `brevo_${resp.status}` };
      }
      return { sent: true, provider: 'brevo' };
    } catch (err) {
      console.error('[LiftOff Mailer] Brevo request failed:', err instanceof Error ? err.message : err);
      return { sent: false, provider: 'brevo', reason: 'brevo_network_error' };
    } finally {
      clearTimeout(timer);
    }
  }

  const smtp = getSmtpConfig();
  if (!smtp) {
    return { sent: false, provider: null, reason: 'smtp_incomplete' };
  }
  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 12_000,
    });
    await transporter.sendMail({
      from: smtp.from,
      to: input.toEmail,
      subject,
      text: textBody,
      html: htmlBody,
    });
    return { sent: true, provider: 'smtp' };
  } catch (err) {
    console.error('[LiftOff Mailer] SMTP send failed:', err instanceof Error ? err.message : err);
    return { sent: false, provider: 'smtp', reason: 'smtp_send_error' };
  }
}
