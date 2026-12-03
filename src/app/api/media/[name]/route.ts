import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { contentTypeFor } from "@/lib/media";
import { uploadsDir } from "@/lib/paths";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ name: string }> }) {
  const { name } = await context.params;
  const filename = path.basename(decodeURIComponent(name));
  if (!/^[0-9a-f-]{36}\.(png|jpe?g|webp|svg)$/i.test(filename)) {
    return new NextResponse("Not found", { status: 404 });
  }
  const fullPath = path.join(uploadsDir(), filename);
  try {
    const file = await fs.readFile(fullPath);
    return new NextResponse(file, {
      headers: {
        "Content-Type": contentTypeFor(filename),
        "Cache-Control": "public, max-age=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
