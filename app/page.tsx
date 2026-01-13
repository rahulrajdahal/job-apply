"use client";

import useFetchJobs from "@/hooks/useFetchJobs";
import Link from "next/link";

export default function Page() {
  const jobs = useFetchJobs();

  console.log(jobs, "jobs");

  return (
    <div>
      <h1>All Jobs</h1>
      <Link href={"/jobs/add"}>Add Job</Link>
      {/* <HomePage /> */}
    </div>
  );
}
