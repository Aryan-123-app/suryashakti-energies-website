import nodemailer from "nodemailer";

interface EmailOptions {
  from: string;
  to: string;
  subject: string;
  text: string;
  html?: string;
}

interface ContactEmailData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date_time?: string;
}

const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const smtpSecure = process.env.SMTP_SECURE === "true";

if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
  console.warn(
    "SMTP settings are missing. Add SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS to .env.local",
  );
}

const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpSecure,
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
});

export async function sendEmail(options: EmailOptions) {
  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    throw new Error(
      "SMTP configuration is incomplete. Please configure SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS in your environment.",
    );
  }

  return transporter.sendMail({
    from: options.from,
    to: options.to,
    subject: options.subject,
    text: options.text,
    html: options.html,
  });
}

export function buildCustomerConfirmationEmail(data: ContactEmailData) {
  return {
    subject: "Thank you for contacting Suryashakti Energies 🌞",
    text: `Hi ${data.name},\n\nThank you for reaching out to Suryashakti Energies. We have successfully received your inquiry and our team will connect with you shortly.\n\nSubmitted Details:\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nMessage: ${data.message}\n\nWhat Happens Next:\n- Our solar expert will contact you within 24 hours\n- We will analyze your requirements\n- You will receive a custom solar solution and quotation\n- We will help you maximize your savings with the right system\n\nPhone: +91-XXXXXXXXXX\nEmail: info@suryashaktienergies.com\n\nPowering a Sustainable Future ⚡`,
    html: `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fb;padding:20px 0;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,0.08);">
            <tr>
              <td style="background:linear-gradient(135deg,#0B3D91 0%,#00327A 100%);padding:30px 25px;">
                <h1 style="margin:0;font-size:24px;line-height:32px;color:#ffffff;font-weight:700;">Thank you for contacting Suryashakti Energies 🌞</h1>
                <p style="margin:12px 0 0;font-size:14px;line-height:22px;color:#d9e4ff;">Your inquiry is in safe hands. We’re already reviewing the details and will get back to you shortly.</p>
              </td>
            </tr>

            <tr>
              <td style="padding:30px 25px;">
                <p style="margin:0 0 18px;font-size:16px;line-height:26px;color:#0b1b44;">Hi ${data.name},</p>
                <p style="margin:0 0 24px;font-size:16px;line-height:26px;color:#28304b;">Thank you for reaching out to <strong>Suryashakti Energies</strong>. We have successfully received your inquiry and our team will connect with you shortly.</p>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0;border-radius:12px;background:#ffffff;">
                  <tr>
                    <td style="padding:20px;">
                      <h2 style="margin:0 0 16px;font-size:18px;line-height:26px;color:#0B3D91;">Submitted Details</h2>
                      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:14px;line-height:24px;color:#4b5563;">
                        <tr>
                          <td style="padding:8px 0;font-weight:700;color:#111827;width:120px;">Name:</td>
                          <td style="padding:8px 0;">${data.name}</td>
                        </tr>
                        <tr>
                          <td style="padding:8px 0;font-weight:700;color:#111827;">Email:</td>
                          <td style="padding:8px 0;">${data.email}</td>
                        </tr>
                        <tr>
                          <td style="padding:8px 0;font-weight:700;color:#111827;">Phone:</td>
                          <td style="padding:8px 0;">${data.phone}</td>
                        </tr>
                        <tr>
                          <td style="padding:8px 0;font-weight:700;color:#111827;vertical-align:top;">Message:</td>
                          <td style="padding:8px 0;white-space:pre-wrap;">${data.message}</td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;border-radius:12px;background:#fdf7e6;border:1px solid #ffe5a7;">
                  <tr>
                    <td style="padding:20px;">
                      <h2 style="margin:0 0 12px;font-size:18px;line-height:26px;color:#0B3D91;">What Happens Next</h2>
                      <ul style="margin:0;padding:0 0 0 18px;font-size:14px;line-height:24px;color:#39404c;">
                        <li style="margin-bottom:10px;">Our solar expert will contact you within <strong>24 hours</strong></li>
                        <li style="margin-bottom:10px;">We will analyze your requirements</li>
                        <li style="margin-bottom:10px;">You will receive a <strong>custom solar solution and quotation</strong></li>
                        <li>We will help you maximize your savings with the right system</li>
                      </ul>
                    </td>
                  </tr>
                </table>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;">
                  <tr>
                    <td align="center">
                      <a href="https://www.suryashaktienergies.com" target="_blank" style="display:inline-block;padding:14px 26px;font-size:15px;font-weight:700;color:#0B3D91;text-decoration:none;background:#FFD54F;border-radius:10px;box-shadow:0 12px 24px rgba(255,213,79,0.24);">Explore Solar Solutions</a>
                    </td>
                  </tr>
                </table>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:32px;padding:24px 20px;border-radius:12px;background:#eef4ff;border:1px solid #d9e6ff;">
                  <tr>
                    <td style="font-size:14px;line-height:24px;color:#39404c;">
                      <p style="margin:0;font-weight:700;color:#0B3D91;">Phone:</p>
                      <p style="margin:4px 0 12px;">+91-8446079989</p>
                      <p style="margin:0;font-weight:700;color:#0B3D91;">Email:</p>
                      <p style="margin:4px 0 0;"><a href="mailto:prashant28.suryashakti@gmail.com" style="color:#0B3D91;text-decoration:none;">info@suryashaktienergies.com</a></p>
                    </td>
                  </tr>
                </table>

                <p style="margin:28px 0 0;font-size:14px;line-height:22px;color:#6b7280;text-align:center;">Powering a Sustainable Future ⚡</p>
              </td>
            </tr>

            <tr>
              <td style="background:#f8fafc;padding:18px 25px;text-align:center;font-size:12px;line-height:18px;color:#8b96a5;">
                <span style="display:block;">Suryashakti Energies • Premium Solar Consulting</span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}

export function buildAdminNotificationEmail(data: ContactEmailData) {
  return {
    subject: "🚨 New Lead Received - Suryashakti Energies Website",
    text: `New customer inquiry received from your website.\n\nCustomer Details:\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\n\nMessage:\n${data.message}\n\nSubmitted At: ${data.date_time || "N/A"}\n\nAction Required:\n- Contact customer within 24 hours\n- Provide consultation and quotation\n- Prioritize response for better conversion\n\nThis is an automated notification from your website.\nSuryashakti Energies System`,
    html: `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fb;padding:20px 0;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,0.08);">
            <tr>
              <td style="background:linear-gradient(135deg,#0B3D91 0%,#005a7a 100%);padding:30px 25px;">
                <h1 style="margin:0;font-size:24px;line-height:32px;color:#ffffff;font-weight:700;">🚨 New Lead Received - Suryashakti Energies Website</h1>
                <p style="margin:12px 0 0;font-size:14px;line-height:22px;color:#d9e4ff;">A new customer inquiry has arrived. Review the details below and follow up quickly.</p>
              </td>
            </tr>

            <tr>
              <td style="padding:30px 25px;">
                <p style="margin:0 0 18px;font-size:16px;line-height:26px;color:#0b1b44;">New customer inquiry received from your website.</p>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0;border-radius:12px;background:#ffffff;">
                  <tr>
                    <td style="padding:20px;">
                      <h2 style="margin:0 0 16px;font-size:18px;line-height:26px;color:#0B3D91;">Customer Details</h2>
                      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:14px;line-height:24px;color:#4b5563;">
                        <tr>
                          <td style="padding:8px 0;font-weight:700;color:#111827;width:120px;">Name:</td>
                          <td style="padding:8px 0;">${data.name}</td>
                        </tr>
                        <tr>
                          <td style="padding:8px 0;font-weight:700;color:#111827;">Email:</td>
                          <td style="padding:8px 0;">${data.email}</td>
                        </tr>
                        <tr>
                          <td style="padding:8px 0;font-weight:700;color:#111827;">Phone:</td>
                          <td style="padding:8px 0;">${data.phone}</td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;border-radius:12px;background:#f7fff4;border:1px solid #d8f1df;">
                  <tr>
                    <td style="padding:20px;">
                      <h2 style="margin:0 0 12px;font-size:18px;line-height:26px;color:#0B3D91;">Message</h2>
                      <p style="margin:0;font-size:14px;line-height:24px;color:#39404c;white-space:pre-wrap;">${data.message}</p>
                    </td>
                  </tr>
                </table>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;border-radius:12px;background:#eef4ff;border:1px solid #d9e6ff;">
                  <tr>
                    <td style="padding:20px;">
                      <h2 style="margin:0 0 12px;font-size:18px;line-height:26px;color:#0B3D91;">Submission Info</h2>
                      <p style="margin:0;font-size:14px;line-height:24px;color:#39404c;">Submitted At: <strong>${data.date_time || "N/A"}</strong></p>
                    </td>
                  </tr>
                </table>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;border-radius:12px;background:#ffffff;border:1px solid #e2e8f0;">
                  <tr>
                    <td style="padding:20px;">
                      <h2 style="margin:0 0 12px;font-size:18px;line-height:26px;color:#0B3D91;">Action Required</h2>
                      <ul style="margin:0;padding:0 0 0 18px;font-size:14px;line-height:24px;color:#39404c;">
                        <li style="margin-bottom:10px;">Contact customer within 24 hours</li>
                        <li style="margin-bottom:10px;">Provide consultation and quotation</li>
                        <li style="margin-bottom:10px;">Prioritize response for better conversion</li>
                      </ul>
                    </td>
                  </tr>
                </table>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;">
                  <tr>
                    <td align="center">
                      <a href="https://www.suryashaktienergies.com/admin" target="_blank" style="display:inline-block;padding:14px 26px;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;background:#00A86B;border-radius:10px;box-shadow:0 12px 24px rgba(0,168,107,0.24);">View Lead Details</a>
                    </td>
                  </tr>
                </table>

                <p style="margin:28px 0 0;font-size:12px;line-height:20px;color:#6b7280;text-align:center;">This is an automated notification from your website.</p>
                <p style="margin:6px 0 0;font-size:12px;line-height:20px;color:#6b7280;text-align:center;">Suryashakti Energies System</p>
              </td>
            </tr>

            <tr>
              <td style="background:#f8fafc;padding:18px 25px;text-align:center;font-size:12px;line-height:18px;color:#8b96a5;">
                <span style="display:block;">Suryashakti Energies • Premium Solar Lead Alert</span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}
