import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import { addSubscriber } from "@/lib/subscribers";

interface NewsletterRequest {
  email: string;
}

export async function POST(request: Request) {
  try {
    const body: NewsletterRequest = await request.json();
    const email = body.email?.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }

    // Save subscriber to storage
    const storageResult = addSubscriber(email);
    if (!storageResult.success) {
      return NextResponse.json({ error: storageResult.message }, { status: 400 });
    }

    // Try to send email notification to admin, but don't fail the signup if SMTP is not configured
    try {
      const recipientEmail = process.env.EMAIL_TO || "your-receiving-email@example.com"; // replace in .env.local
      const senderEmail = process.env.EMAIL_FROM || "no-reply@suryashaktienergies.com"; // replace in .env.local

      await sendEmail({
        from: senderEmail,
        to: recipientEmail,
        subject: `Newsletter subscription request from ${email}`,
        text: `Please add ${email} to your newsletter list.`,
        html: `<p><strong>Newsletter signup:</strong> ${email}</p>`,
      });
    } catch (emailError) {
      console.warn("Newsletter admin notification skipped/failed (SMTP may not be configured):", emailError);
    }

    return NextResponse.json({ success: true, message: storageResult.message });
  } catch (error) {
    console.error("Newsletter signup failure:", error);
    return NextResponse.json(
      { error: "Unable to process the subscription. Please try again later." },
      { status: 500 },
    );
  }
}
