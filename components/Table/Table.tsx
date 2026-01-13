import { DetailedHTMLProps, TableHTMLAttributes } from "react";

type TableProps = DetailedHTMLProps<
  TableHTMLAttributes<HTMLTableElement>,
  HTMLTableElement
>;

export default function Table({ ...props }: TableProps) {
  return (
    <table {...props} className={`${props?.className ?? ""} w-full text-left`}>
      {props?.children}
    </table>
  );
}
