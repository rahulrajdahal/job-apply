import Headings from "./Headings";
import Lists from "./Lists";
import TextFormatter from "./TextFormatter";

export default function Toolbar() {
  return (
    <div className="px-4 py-2 flex flex-wrap gap-4">
      <Headings />
      <Lists />
      <TextFormatter />
    </div>
  );
}
