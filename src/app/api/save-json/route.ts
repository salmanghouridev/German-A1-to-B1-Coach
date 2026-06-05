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
      { error: "Access denied. The editor is only allowed on localhost." },
      { status: 403 }
    );
  }

  try {
    const data = await request.json();
    
    // Validate that the request contains a valid array of grammar rules
    if (!Array.isArray(data)) {
      return NextResponse.json(
        { error: "Invalid format. Expected a JSON array of grammar rules." },
        { status: 400 }
      );
    }

    // Validate structural fields
    for (let i = 0; i < data.length; i++) {
      const rule = data[i];
      if (!rule.id || !rule.title || !rule.level || !rule.category) {
        return NextResponse.json(
          { error: `Grammar rule at index ${i} is missing required fields (id, title, level, category).` },
          { status: 400 }
        );
      }
      if (!["A1", "A2", "B1"].includes(rule.level)) {
        return NextResponse.json(
          { error: `Grammar rule at index ${i} has an invalid level "${rule.level}". Must be A1, A2, or B1.` },
          { status: 400 }
        );
      }
    }

    const filePath = path.join(process.cwd(), "src", "lib", "grammarDatabase.json");
    
    // Write pretty-printed JSON back to grammarDatabase.json
    const fileContent = JSON.stringify(data, null, 2);
    await fs.writeFile(filePath, fileContent, "utf-8");

    return NextResponse.json({ success: true, message: "Grammar database written successfully." });
  } catch (error: any) {
    return NextResponse.json(
      { error: `Failed to save grammar data: ${error.message}` },
      { status: 500 }
    );
  }
}
