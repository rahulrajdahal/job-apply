import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

export default function Headings() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <button>H</button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content>
          <DropdownMenu.Label className="text-gray-300 text-sm font-normal">Headings</DropdownMenu.Label>
          {new Array(6).fill(0).map((_, i) => (
            <DropdownMenu.Item key={i.toFixed()}>
              Heading {i + 1}
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Arrow />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
