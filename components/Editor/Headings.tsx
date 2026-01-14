import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Button from "./Button";

export default function Headings() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Button>H</Button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content className="flex flex-col gap-2">
          <DropdownMenu.Label className="text-gray-300 text-sm font-bold mb-2">
            Headings
          </DropdownMenu.Label>
          {new Array(6).fill(0).map((_, i) => (
            <DropdownMenu.Item
              key={i.toFixed()}
              className="text-sm font-semibold px-4 py-1 hover:bg-blue-500 hover:text-white hover:outline-blue-800"
            >
              H {i + 1}
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Arrow />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
