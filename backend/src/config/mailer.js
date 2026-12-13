// mailer.js
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true for port 465 (SSL), false for 587 (TLS)
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

/**
 * Sends an email using Gmail SMTP.
 * @param {Object} options
 * @param {string} options.to - Recipient email(s), comma-separated for multiple
 * @param {string} options.subject - Email subject line
 * @param {string} [options.text] - Plain text body
 * @param {string} [options.html] - HTML body
 * @param {Array}  [options.attachments] - Nodemailer attachment objects
 */
export async function sendEmail({ to, subject, text, html, attachments = [] }) {
  try {
    const info = await transporter.sendMail({
      from: `"App Name" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      text,
      html,
      attachments,
    });

    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
}
