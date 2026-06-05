import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

// Verify request is from localhost
function isLocalhost(request: NextRequest): boolean {
  const host = request.headers.get("host") || "";
  const isLocal =
    host.startsWith("localhost:") ||
    host.startsWith("127.0.0.1:") ||
    host === "localhost" ||
    host === "127.0.0.1";
  
  return isLocal || process.env.NODE_ENV === "development";
}

export async function POST(request: NextRequest) {
  if (!isLocalhost(request)) {
    return NextResponse.json(
      { error: "Access denied. Image uploading is only allowed on localhost." },
      { status: 403 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file was uploaded." },
        { status: 400 }
      );
    }

    // Basic type validation
    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Invalid file type. Only images are allowed." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Ensure target folder exists: public/uploads
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    try {
      await fs.access(uploadDir);
    } catch {
      await fs.mkdir(uploadDir, { recursive: true });
    }

    // Sanitize filename
    const cleanName = file.name
      .replace(/[^a-zA-Z0-9.]/g, "-")
      .replace(/-+/g, "-");
    const lastDotIdx = cleanName.lastIndexOf(".");
    const nameWithoutExt = lastDotIdx !== -1 ? cleanName.substring(0, lastDotIdx) : cleanName;
    const ext = lastDotIdx !== -1 ? cleanName.substring(lastDotIdx) : "";
    
    // Generate unique name using timestamp
    const uniqueFilename = `vocab-${nameWithoutExt}-${Date.now()}${ext}`;
    const filePath = path.join(uploadDir, uniqueFilename);

    await fs.writeFile(filePath, buffer);

    return NextResponse.json({
      success: true,
      imageUrl: `/uploads/${uniqueFilename}`
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: `Upload failed: ${error.message}` },
      { status: 500 }
    );
  }
}
