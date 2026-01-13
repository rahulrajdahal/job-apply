import React from "react";

type TableHeaderProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLTableSectionElement>,
  HTMLTableSectionElement
>;
export default function TableHeader({ ...props }: TableHeaderProps) {
  return <thead {...props}>{props.children}</thead>;
}
