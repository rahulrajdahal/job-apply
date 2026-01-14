"use client";

import { Editor } from "@/components";
import { JobStatus } from "@/generated/prisma/enums";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form";

export default function AddJobPage() {
  const { register, handleSubmit } = useForm();

  const handleOnSubmit = handleSubmit(async (data) => {
    const response = await fetch("/api/jobs", {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      return alert("Error adding job");
    }

    const responseJson = await response.json();
    if (responseJson.error) {
      return alert(responseJson.error);
    }

    alert(responseJson.message);
    return redirect("/");
  });

  return (
    <form
      onSubmit={handleOnSubmit}
      encType="multipart/form-data"
      className="flex flex-col gap-4"
    >
      <input type="text" placeholder="Job Title" {...register("title")} />
      <input
        type="text"
        placeholder="Company Name"
        {...register("companyName")}
      />
      <textarea placeholder="Job Description" {...register("jobDescription")} />
      <textarea placeholder="Cover Letter" {...register("coverLetter")} />
      <textarea placeholder="Resume" {...register("resume")} />
      <input type="url" placeholder="Job Link" {...register("jobLink")} />
      <Editor />
      <select {...register("status")}>
        {Object.values(JobStatus).map((jobStatus) => (
          <option key={jobStatus} value={jobStatus}>
            {jobStatus}
          </option>
        ))}
      </select>

      <button type="submit">Submit</button>
    </form>
  );
}
