/** The dotted 1.5px rule that opens each home section (Figma "Divider"). */
export default function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-[1.5px] w-full bg-[linear-gradient(to_right,#e2ded6_2px,transparent_2px)] bg-[length:8px_1.5px] bg-repeat-x"
    />
  );
}
