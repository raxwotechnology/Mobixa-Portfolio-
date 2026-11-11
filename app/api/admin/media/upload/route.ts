import { NextResponse } from "next/server";
import { parseBody, route } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { signUpload } from "@/lib/cloudinary";
import { uploadSignSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

// Step 1 of an upload: returns a short-lived signature. The file itself goes straight from the
// browser to Cloudinary, so large videos never pass through this server.
export const POST = route(async (req) => {
  await requireAdminApi(req);
  const { kind } = await parseBody(req, uploadSignSchema);
  return NextResponse.json(signUpload(kind));
});
