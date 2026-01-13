import { NextRequest, NextResponse } from "next/server";
import jobsDto from "../dto";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    console.log(params, "params sadfjsdlka jdksl");
    const { id } = await params;

    if (!id) {
      throw new Error("Bad Request");
    }

    const job = await jobsDto.getById(id);

    if (!job) {
      throw new Error("Job not found!");
    }

    return NextResponse.json(
      {
        message: "Job fetched Successfully.",
        data: job,
      },
      { status: 200, statusText: "OK" }
    );
  } catch (error) {
    console.error("GET JOB BY ID ERROR", error);
    return NextResponse.json({
      message: "Internal Server Error",
      error: error,
    });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      throw new Error("Bad Request");
    }

    const body = await req.json();

    const job = await jobsDto.patchById(id, body);

    if (!job) {
      throw new Error("Job not found!");
    }

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json({
      message: "Internal Server Error",
      error: error,
    });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      throw new Error("Bad Request");
    }

    const job = await jobsDto.deleteById(id);

    if (!job) {
      throw new Error("Job could not be deleted!");
    }

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json({
      message: "Internal Server Error",
      error: error,
    });
  }
}
