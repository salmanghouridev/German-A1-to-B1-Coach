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
    
    // Validate that payload is a JSON object map
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      return NextResponse.json(
        { error: "Invalid format. Expected a JSON object mapping German words to [english, urdu, type, sentence]." },
        { status: 400 }
      );
    }

    // Validate entries
    const entries = Object.entries(data);
    for (let i = 0; i < entries.length; i++) {
      const [word, val] = entries[i];
      if (!Array.isArray(val) || val.length < 4) {
        return NextResponse.json(
          { error: `Word "${word}" has invalid value structure. Expected [english, urdu, type, sentence].` },
          { status: 400 }
        );
      }
      if (
        typeof val[0] !== "string" || 
        typeof val[1] !== "string" || 
        typeof val[2] !== "string" || 
        typeof val[3] !== "string" ||
        (val.length > 4 && typeof val[4] !== "string")
      ) {
        return NextResponse.json(
          { error: `Word "${word}" contains invalid non-string fields. Expected string values for all fields.` },
          { status: 400 }
        );
      }
    }

    const filePath = path.join(process.cwd(), "src", "lib", "vocab.json");
    
    // Write back pretty-printed JSON
    const fileContent = JSON.stringify(data, null, 2);
    await fs.writeFile(filePath, fileContent, "utf-8");

    return NextResponse.json({ success: true, message: "Vocabulary database written successfully." });
  } catch (error: any) {
    return NextResponse.json(
      { error: `Failed to save vocabulary data: ${error.message}` },
      { status: 500 }
    );
  }
}
