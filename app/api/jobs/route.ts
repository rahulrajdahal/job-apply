import { NextRequest, NextResponse } from "next/server";

export default async function POST(req: NextRequest) {
  try {
    const body = await req.json();
  } catch (error) {
    return NextResponse.json({
      message: "Internal Server Error",
      error: error,
    });
  }
}
