const marks = {
  profile:
    "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2",
  projects: "m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  contact:
    "M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM7 9h10M7 13h6",
  challenge: "M3 19h18M6 19l6-14 6 14M9 13h6",
  modules: "M3 3h7v7H3zM14 14h7v7h-7zM6.5 10v7.5H14M10 6.5h7.5V14",
  scenario: "M3 17h5l5-10h8m-4-4 4 4-4 4M3 17v3m5-3v3",
  architecture: "M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4m-7 4v-4h14v4",
  decisions: "M4 7h16M4 17h16M8 4v6m8 4v6",
  delivery: "M3 5h18v14H3zm0 4h18m-13 5 2 2 5-5",
  contribution: "M5 6l-4 6 4 6m14-12 4 6-4 6M14 3l-4 18",
};

export function SectionMark({ name }: { name: keyof typeof marks }) {
  return (
    <svg
      aria-hidden="true"
      className="section-mark"
      viewBox="0 0 24 24"
      focusable="false"
    >
      <path d={marks[name]} pathLength={1} />
    </svg>
  );
}
