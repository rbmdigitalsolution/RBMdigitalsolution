import { readFile } from "node:fs/promises";
import path from "node:path";
import { getResource } from "@/data/resources";
import { verifyDownloadToken } from "@/lib/download-token";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug") ?? "";
  const resource = getResource(slug);

  if (!resource) {
    return Response.json({ error: "Unknown resource." }, { status: 400 });
  }

  if (
    !verifyDownloadToken(
      slug,
      searchParams.get("expires"),
      searchParams.get("signature"),
    )
  ) {
    return Response.json(
      { error: "This download link is invalid or has expired." },
      { status: 403 },
    );
  }

  try {
    const file = await readFile(
      path.join(process.cwd(), "private", "downloads", resource.filePath),
    );

    return new Response(file, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": `attachment; filename="${resource.filePath}"`,
        "Content-Length": String(file.byteLength),
        "Cache-Control": "no-store, private",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return Response.json({ error: "File unavailable." }, { status: 404 });
  }
}
