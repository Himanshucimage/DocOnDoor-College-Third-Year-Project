// utils/sendMail.js
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

export const sendMail = async ({ to, subject, html }) => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    if (error) {
      console.error("Resend email error:", error);
      throw new Error("Email not sent");
    }

    console.log("Email sent:", data.id);
    return data;
  } catch (err) {
    console.error("Email sending failed:", err);
  }
};
