import React from "react";

type TableHeadProps = React.DetailedHTMLProps<
  React.ThHTMLAttributes<HTMLTableCellElement>,
  HTMLTableCellElement
>;
export default function TableHead({ ...props }: TableHeadProps) {
  return <th {...props}>{props.children}</th>;
}
