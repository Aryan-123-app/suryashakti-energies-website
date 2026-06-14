import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import { getSubscribers } from "@/lib/subscribers";

interface SendNewsletterBody {
  subject: string;
  content: string;
  password?: string;
}

export async function POST(request: Request) {
  try {
    const body: SendNewsletterBody = await request.json();
    const { subject, content, password } = body;

    // 1. Basic validation
    if (!subject?.trim() || !content?.trim()) {
      return NextResponse.json(
        { error: "Subject and content are required." },
        { status: 400 },
      );
    }

    // 2. Authentication check
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) {
      return NextResponse.json(
        { error: "Admin password is not set on the server. Please define ADMIN_PASSWORD in your .env.local file." },
        { status: 500 },
      );
    }

    if (!password || password !== adminPassword) {
      return NextResponse.json(
        { error: "Unauthorized. Invalid admin password." },
        { status: 401 },
      );
    }

    // 3. Get subscribers list
    const subscribers = getSubscribers();
    if (subscribers.length === 0) {
      return NextResponse.json(
        { success: true, message: "No subscribers found. Newsletter was not sent.", sentCount: 0, failedCount: 0 },
        { status: 200 },
      );
    }

    // 4. Send email campaign
    const senderEmail = process.env.EMAIL_FROM || "no-reply@suryashaktienergies.com";
    
    // Simple helper to generate plain text version from html content
    const plainText = content
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<p>/gi, "")
      .replace(/<\/p>/gi, "\n\n")
      .replace(/<[^>]*>/g, ""); // strip remaining HTML tags

    let sentCount = 0;
    let failedCount = 0;
    const errors: string[] = [];

    // Send emails sequentially to avoid overloading SMTP server
    for (const subscriber of subscribers) {
      try {
        await sendEmail({
          from: senderEmail,
          to: subscriber.email,
          subject: subject.trim(),
          text: plainText,
          html: content,
        });
        sentCount++;
      } catch (err) {
        console.error(`Failed to deliver newsletter to ${subscriber.email}:`, err);
        failedCount++;
        errors.push(`${subscriber.email}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }

    if (failedCount > 0) {
      return NextResponse.json({
        success: true,
        message: `Newsletter sent with some errors. Succeeded: ${sentCount}, Failed: ${failedCount}.`,
        sentCount,
        failedCount,
        errors,
      });
    }

    return NextResponse.json({
      success: true,
      message: `Newsletter successfully sent to all ${sentCount} subscriber(s)!`,
      sentCount,
      failedCount: 0,
    });
  } catch (error) {
    console.error("Newsletter send campaign failure:", error);
    return NextResponse.json(
      { error: "Failed to send newsletter. Check your SMTP settings and try again." },
      { status: 500 },
    );
  }
}
