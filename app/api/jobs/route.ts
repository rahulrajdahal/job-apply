import { JobStatus } from "@/generated/prisma/enums";
import fileUpload from "@/lib/fileUpload";
import { NextRequest, NextResponse } from "next/server";
import jobsDto from "./dto";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const body = {
      title: formData.get("title") as string,
      companyName: formData.get("companyName") as string,
      jobLink: formData.get("jobLink") as string,
      status: formData.get("status") as JobStatus,
    };

    const jobDescription = formData.get("jobDescription") as File;
    const coverLetter = formData.get("coverLetter") as File;
    const resume = formData.get("resume") as File;

    const jobId = await jobsDto.create({
      ...body,
      jobDescription: await fileUpload("jobs", jobDescription),
      coverLetter: await fileUpload("jobs", coverLetter),
      resume: await fileUpload("jobs", resume),
    });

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
      { status: 200, statusText: "OK" }
    );
  } catch (error) {
    return NextResponse.json({
      message: "Internal Server Error",
      error: error,
    });
  }
}
