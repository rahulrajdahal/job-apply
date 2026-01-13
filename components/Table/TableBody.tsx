import React from "react";

type TableBodyProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLTableSectionElement>,
  HTMLTableSectionElement
>;

export default function TableBody({ ...props }: TableBodyProps) {
  return <tbody {...props}>{props.children}</tbody>;
}
