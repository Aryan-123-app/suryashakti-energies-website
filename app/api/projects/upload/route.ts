import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const password = formData.get("password") as string | null;

    // 1. Password Verification
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) {
      return NextResponse.json(
        { error: "Admin password is not set on the server." },
        { status: 500 }
      );
    }

    if (!password || password !== adminPassword) {
      return NextResponse.json(
        { error: "Unauthorized. Invalid password." },
        { status: 401 }
      );
    }

    // 2. File Verification
    if (!file) {
      return NextResponse.json(
        { error: "No file was provided." },
        { status: 400 }
      );
    }

    // Validate mimetype (accept png, jpeg/jpg only)
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only PNG and JPEG images are allowed." },
        { status: 400 }
      );
    }

    // 3. Save File
    const uploadsDir = path.join(process.cwd(), "public", "assets", "projects");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const fileExtension = file.name.split(".").pop() || "png";
    const uniqueFileName = `upload_${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${fileExtension}`;
    const filePath = path.join(uploadsDir, uniqueFileName);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    fs.writeFileSync(filePath, buffer);

    const relativePath = `/assets/projects/${uniqueFileName}`;

    return NextResponse.json({
      success: true,
      imagePath: relativePath,
    });
  } catch (error) {
    console.error("Upload failure:", error);
    return NextResponse.json(
      { error: "An error occurred while uploading the file." },
      { status: 500 }
    );
  }
}
