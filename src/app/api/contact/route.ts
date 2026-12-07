import { NextResponse } from "next/server";
import { handleContactSubmission } from "@/lib/contact";

export async function POST(request: Request) {
  const result = await handleContactSubmission(request);
  return NextResponse.json(result.body, {
    status: result.status,
    headers: result.headers,
  });
}
