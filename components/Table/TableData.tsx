import React from "react";

type TableDataProps = React.DetailedHTMLProps<
  React.TdHTMLAttributes<HTMLTableCellElement>,
  HTMLTableCellElement
>;

export default function TableData({ ...props }: TableDataProps) {
  return <td {...props}>{props.children}</td>;
}
