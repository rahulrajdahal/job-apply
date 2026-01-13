import {
    Table,
    TableBody,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/Table";
import { Job } from "@/generated/prisma/client";

type HomePageProps = { jobs: Job[] };
const tableColumns = [
  { title: "Title" },
  { title: "Status" },
  { title: "Link" },
  { title: "Actions" },
];
export default function HomePage({ jobs }: HomePageProps) {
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
          {tableColumns.map((tableColumn) => (
            <TableHead key={tableColumn.title}>{tableColumn.title}</TableHead>
          ))}
        </TableRow>
      </TableBody>
    </Table>
  );
}
