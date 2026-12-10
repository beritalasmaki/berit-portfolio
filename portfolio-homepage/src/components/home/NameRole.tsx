/**
 * The name with the role underneath, always exactly as wide as each other, in
 * both languages. The name sets the width; the role's box is zero wide and
 * stretched to it (w-0 min-w-full), and its letters are spread edge to edge
 * with justify-between, so the first and last letters line up with the
 * name's. A longer role (English) gets a smaller size so its letters still
 * have some air between them. Screen readers get the role as one word.
 */
export default function NameRole({
  name,
  role,
  nameClass,
  roleClass,
}: {
  name: string;
  role: string;
  nameClass: string;
  /** Size classes for the role: [short role, long role]. */
  roleClass: [string, string];
}) {
  const size = role.length > 16 ? roleClass[1] : roleClass[0];
  return (
    <span className="inline-flex flex-col">
      <span className={`whitespace-nowrap ${nameClass}`}>{name}</span>
      <span className={`flex w-0 min-w-full justify-between whitespace-pre font-bold uppercase ${size}`}>
        <span className="sr-only">{role}</span>
        {Array.from(role).map((ch, i) => (
          <span key={i} aria-hidden="true">{ch === " " ? " " : ch}</span>
        ))}
      </span>
    </span>
  );
}
