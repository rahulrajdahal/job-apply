export default function Headings() {
  return new Array(6).fill(0).map((_, i) => {
    return <button key={i.toFixed()}>Heading {i + 1}</button>;
  });
}
