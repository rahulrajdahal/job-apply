"use client";

import useFetchJobs from "@/hooks/useFetchJobs";

export default function Page() {
  const jobs = useFetchJobs();

  console.log(jobs, "jobs");

  return (
    <div>
      <h1>All Jobs</h1>
      <button>Add Job</button>
      {/* <HomePage /> */}
    </div>
  );
}
