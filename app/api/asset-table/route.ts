import { NextResponse } from "next/server";
import { db } from "@/db";
import { asset } from "@/db/schema";

export async function GET() {
  try {
    const data = await db
      .select()
      .from(asset)
      .limit(10);

    return NextResponse.json(data);
  } catch (error) {
    console.error("ASSET FETCH ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch asset data" },
      { status: 500 },
    );
  }
}