import { NextResponse } from "next/server";
import { db } from "@/db";
import { maintenance } from "@/db/schema";

export async function GET() {
  try {
    const data = await db.select().from(maintenance).limit(5);

    return NextResponse.json(data);
  } catch (error) {
    console.error("MAINTENANCE FETCH ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch maintenance data" },
      { status: 500 },
    );
  }
}
