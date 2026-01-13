import { fetchJobById } from "@/app/api/jobs/actions";

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const job = await fetchJobById(id);

  if (!job) {
    return "No Job by Id";
  }

  return <div>page {job?.data.title}</div>;
}
