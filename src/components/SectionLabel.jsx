// Small numbered label above each section heading, e.g. "02 —— Selected work".
export default function SectionLabel({ num, children }) {
  return (
    <span className="label">
      {num && <span className="label__num">{num}</span>}
      {num && <span className="label__line" aria-hidden="true" />}
      {children}
    </span>
  );
}
