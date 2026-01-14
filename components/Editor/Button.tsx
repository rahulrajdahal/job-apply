type ButtonProps = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

export default function Button({ ...props }: ButtonProps) {
  return (
    <button {...props} type="button">
      Button
    </button>
  );
}
