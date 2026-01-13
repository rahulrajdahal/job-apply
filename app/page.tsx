import { Table, TableHeader, TableRow } from "@/components/Table";

const tableColumns = [
  { title: "Title" },
  { title: "Status" },
  { title: "Link" },
  { title: "Actions" },
];

export default function page() {
  return (
    <div>
      <h1>All Jobs</h1>

      <Table>
        <TableHeader>
          <TableRow></TableRow>
        </TableHeader>
      </Table>
    </div>
  );
}
