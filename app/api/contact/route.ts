import { NextResponse } from "next/server";
import {
  sendEmail,
  buildCustomerConfirmationEmail,
  buildAdminNotificationEmail,
} from "@/lib/email";

interface ContactBody {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body: ContactBody = await request.json();

    if (!body.name?.trim() || !body.email?.trim() || !body.phone?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and phone are required." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 },
      );
    }

    if (!body.subject?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Subject and message are required." },
        { status: 400 },
      );
    }

    const recipientEmail = process.env.EMAIL_TO || "your-receiving-email@example.com"; // replace in .env.local
    const senderEmail = process.env.EMAIL_FROM || "no-reply@suryashaktienergies.com"; // replace in .env.local

    const contactData = {
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      subject: body.subject.trim(),
      message: body.message.trim(),
      date_time: new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const customerEmail = buildCustomerConfirmationEmail(contactData);
    const adminEmail = buildAdminNotificationEmail(contactData);

    await sendEmail({
      from: senderEmail,
      to: body.email,
      subject: customerEmail.subject,
      text: customerEmail.text,
      html: customerEmail.html,
    });

    await sendEmail({
      from: senderEmail,
      to: recipientEmail,
      subject: adminEmail.subject,
      text: adminEmail.text,
      html: adminEmail.html,
    });

    return NextResponse.json({
      success: true,
      message: "Your message has been sent. We will get back to you soon.",
    });
  } catch (error) {
    console.error("Contact email failure:", error);
    return NextResponse.json(
      { error: "Failed to send your message. Please try again later." },
      { status: 500 },
    );
  }
}
