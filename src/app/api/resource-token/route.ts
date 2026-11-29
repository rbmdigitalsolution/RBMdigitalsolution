import { getResource } from "@/data/resources";
import { createDownloadToken } from "@/lib/download-token";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);

  if (!body || typeof body !== "object" || !("slug" in body) || typeof body.slug !== "string") {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const slug = body.slug;
  if (!getResource(slug)) {
    return Response.json({ error: "Unknown resource." }, { status: 400 });
  }

  if (!process.env.DOWNLOAD_TOKEN_SECRET) {
    return Response.json({ error: "Download links are not configured." }, { status: 500 });
  }

  const { expires, signature } = createDownloadToken(slug);
  const params = new URLSearchParams({
    slug,
    expires: String(expires),
    signature,
  });

  return Response.json(
    {
      url: `/api/resource-download?${params.toString()}`,
      expiresAt: new Date(expires).toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
