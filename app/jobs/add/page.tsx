"use client";

import { JobStatus } from "@/generated/prisma/enums";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form";

export default function AddJobPage() {
  const { register, handleSubmit } = useForm();

  const handleOnSubmit = handleSubmit(async (data) => {
    const formData = new FormData();

    for (const key in data) {
      if (
        key === "jobDescription" ||
        key === "resume" ||
        key === "coverLetter"
      ) {
        const file = data[key][0];
        if (file) {
          formData.append(key, file);
        }
      }

      formData.append(key, data[key]);
    }

    const response = await fetch("/api/jobs", {
      method: "POST",
      body: formData,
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
      <input
        type="file"
        placeholder="Job Description"
        {...register("jobDescription")}
      />
      <input
        type="file"
        placeholder="Cover Letter"
        {...register("coverLetter")}
      />
      <input type="file" placeholder="Resume" {...register("resume")} />
      <input type="url" placeholder="Job Link" {...register("jobLink")} />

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
