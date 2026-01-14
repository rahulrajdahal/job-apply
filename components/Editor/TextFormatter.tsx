import Button from "./Button";

export default function TextFormatter() {
  return (
    <div className="flex items-center gap-2">
      <Button>Bold</Button>
      <Button>Italics</Button>
      <Button>Strike</Button>
      <Button>Color</Button>
      <Button>TextSize</Button>
    </div>
  );
}
