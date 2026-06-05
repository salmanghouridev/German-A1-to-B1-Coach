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

export async function GET(request: NextRequest) {
  if (!isLocalhost(request)) {
    return NextResponse.json(
      { error: "Access denied. The editor is only allowed on localhost." },
      { status: 403 }
    );
  }

  try {
    const filePath = path.join(process.cwd(), "src", "lib", "grammarDatabase.json");
    const fileContent = await fs.readFile(filePath, "utf-8");
    const json = JSON.parse(fileContent);
    return NextResponse.json(json);
  } catch (error: any) {
    return NextResponse.json(
      { error: `Failed to read grammar data: ${error.message}` },
      { status: 500 }
    );
  }
}
