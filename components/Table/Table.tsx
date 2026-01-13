import { DetailedHTMLProps, TableHTMLAttributes } from "react";

type TableProps = DetailedHTMLProps<
  TableHTMLAttributes<HTMLTableElement>,
  HTMLTableElement
>;

export default function Table({ ...props }: TableProps) {
  return <table>{props?.children}</table>;
}
