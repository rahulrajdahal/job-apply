import { JobStatus } from "@/generated/prisma/enums";
import { useForm } from "react-hook-form";

export default function AddJobPage() {
  const { register } = useForm();

  return (
    <form>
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
      {Object.values(JobStatus).map((jobStatus) => (
        <option key={jobStatus} value={jobStatus}>
          {jobStatus}
        </option>
      ))}
    </form>
  );
}
