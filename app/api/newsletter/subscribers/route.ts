import { NextResponse } from "next/server";
import { getSubscribers } from "@/lib/subscribers";

interface SubscribersReqBody {
  password?: string;
}

export async function POST(request: Request) {
  try {
    const body: SubscribersReqBody = await request.json();
    const { password } = body;

    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) {
      return NextResponse.json(
        { error: "Admin password is not set on the server." },
        { status: 500 },
      );
    }

    if (!password || password !== adminPassword) {
      return NextResponse.json(
        { error: "Unauthorized. Invalid password." },
        { status: 401 },
      );
    }

    const subscribers = getSubscribers();
    return NextResponse.json({
      success: true,
      subscribers,
    });
  } catch (error) {
    console.error("Fetch subscribers failure:", error);
    return NextResponse.json(
      { error: "Failed to fetch subscribers." },
      { status: 500 },
    );
  }
}
