import {
    Table,
    TableBody,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/Table";
import { Job } from "@/generated/prisma/client";
import Link from "next/link";
import React from "react";

type HomePageProps = { jobs: Job[] };
const tableColumns = [
  { title: "Title" },
  { title: "Status" },
  { title: "Link" },
  { title: "Actions" },
];
export default function HomePage({ jobs }: HomePageProps) {
  const tableRows = jobs.map((job) => ({
    title: job.title,
    status: job.status,
    link: job.jobLink,
    actions: job.id,
  }));

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {tableColumns.map((tableColumn) => (
            <TableHead key={tableColumn.title}>{tableColumn.title}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          {tableRows.map((tableRow) => (
            <React.Fragment key={tableRow.title}>
              <TableHead>{tableRow.title}</TableHead>
              <TableHead>{tableRow.status}</TableHead>
              <TableHead>
                <Link
                  href={tableRow.link}
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  {tableRow.link}
                </Link>
              </TableHead>
              <strong>
                <Link href={`/jobs/${tableRow.actions}`}>Edit</Link>
                <button
                  onClick={() => {
                    alert("Delete?");
                  }}
                >
                  Delete
                </button>
              </strong>
            </React.Fragment>
          ))}
        </TableRow>
      </TableBody>
    </Table>
  );
}
