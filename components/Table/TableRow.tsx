import React from "react";

type TableRowProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLTableRowElement>,
  HTMLTableRowElement
>;
export default function TableRow({ ...props }: TableRowProps) {
  return <tr {...props}>{props.children}</tr>;
}
