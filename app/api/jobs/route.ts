import { NextRequest, NextResponse } from "next/server";
import jobsDto from "./dto";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const jobId = await jobsDto.create(body);

    if (!jobId) {
      throw new Error("Job could not be created!");
    }

    return NextResponse.json(
      {
        message: "Create Job Successfully.",
        data: jobId,
      },
      { status: 201, statusText: "CREATED" }
    );
  } catch (error) {
    console.error(error, "ADD JOB API ERROR");

    return NextResponse.json({
      message: "Internal Server Error",
      error: error,
    });
  }
}

export async function GET(req: NextRequest) {
  try {
    const jobs = await jobsDto.getAll(10, 0);

    if (!jobs) {
      throw new Error("Jobs not found!");
    }

    return NextResponse.json(
      {
        message: "All Jobs fetched Successfully.",
        data: jobs,
      },
      { status: 201, statusText: "CREATED" }
    );
  } catch (error) {
    return NextResponse.json({
      message: "Internal Server Error",
      error: error,
    });
  }
}
