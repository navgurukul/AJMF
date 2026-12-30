/* ==========================================================
   VERCEL SERVERLESS FUNCTION: /api/contact
   Validates Contact Us submissions and sends email via Resend
   using server-side environment variables.
   ========================================================== */

const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || 'ranikumari25@navgurukul.org';
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'AJMF Website <onboarding@resend.dev>';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(value, maxLength) {
    return String(value || '')
        .replace(/[\r\n]+/g, ' ')
        .trim()
        .slice(0, maxLength);
}

function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function parseBody(req) {
    if (!req.body) return {};
    if (typeof req.body === 'string') {
        try {
            return JSON.parse(req.body);
        } catch (_err) {
            return null;
        }
    }
    return req.body;
}

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({
            success: false,
            message: 'Method not allowed.'
        });
    }

    const body = parseBody(req);
    if (body === null || typeof body !== 'object') {
        return res.status(400).json({
            success: false,
            message: 'Invalid request payload.'
        });
    }

    const fullName = sanitizeSingleLine(body.fullName ?? body.name, 150);
    const email = sanitizeSingleLine(body.email, 254);
    const phone = sanitizeSingleLine(body.phone, 40) || 'Not provided';
    const subject = sanitizeSingleLine(body.subject, 200) || 'General Inquiry';
    const message = String(body.message || '').trim().slice(0, 5000);

    if (!fullName || !email || !message) {
        return res.status(400).json({
            success: false,
            message: 'Please fill in all required fields (*).'
        });
    }

    if (!EMAIL_REGEX.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Please enter a valid email address.'
        });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
        return res.status(503).json({
            success: false,
            message: 'Email service is not configured. Missing RESEND_API_KEY.'
        });
    }

    const emailSubject = `[AJMF Contact] ${subject} — ${fullName}`;
    const textBody = [
        'New Contact Us Message from AJMF Website',
        '----------------------------------------',
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Subject: ${subject}`,
        '',
        'Message:',
        message
    ].join('\n');

    const htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; line-height: 1.6;">
            <h2 style="color: #0b2d5c; border-bottom: 2px solid #f57c00; padding-bottom: 8px;">
                New Contact Us Message
            </h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
                <tr>
                    <td style="padding: 8px 0; font-weight: bold; width: 120px;">Name:</td>
                    <td style="padding: 8px 0;">${escapeHtml(fullName)}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Email:</td>
                    <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
                    <td style="padding: 8px 0;">${escapeHtml(phone)}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Subject:</td>
                    <td style="padding: 8px 0;">${escapeHtml(subject)}</td>
                </tr>
            </table>
            <div style="background: #f8fafc; border-left: 4px solid #f57c00; padding: 14px 16px; border-radius: 4px;">
                <div style="font-weight: bold; margin-bottom: 6px;">Message:</div>
                <div style="white-space: pre-wrap;">${escapeHtml(message)}</div>
            </div>
        </div>
    `.trim();

    try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: FROM_EMAIL,
                to: [RECIPIENT_EMAIL],
                reply_to: email,
                subject: emailSubject,
                text: textBody,
                html: htmlBody
            })
        });

        const resendData = await resendResponse.json().catch(() => ({}));

        if (!resendResponse.ok) {
            console.error('Resend API error:', resendResponse.status, resendData);
            return res.status(502).json({
                success: false,
                message: 'Unable to send your message right now. Please try again later.'
            });
        }

        return res.status(200).json({
            success: true,
            id: resendData.id || null,
            message: 'Your message has been sent successfully.'
        });
    } catch (err) {
        console.error('Contact API error:', err);
        return res.status(500).json({
            success: false,
            message: 'Unable to send your message right now. Please try again later.'
        });
    }
};
