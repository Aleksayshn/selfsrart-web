type IconName =
  | "briefcase"
  | "check"
  | "company"
  | "decision"
  | "document"
  | "resident"
  | "shield"
  | "soleTrader"
  | "sparkles";

type IconProps = {
  name: IconName;
  className?: string;
};

const paths: Record<IconName, string[]> = {
  briefcase: [
    "M9 6.5V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5",
    "M4 8.5h16v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9Z",
    "M4 11.5h16",
  ],
  check: ["m6 12 4 4 8-9"],
  company: [
    "M5 20V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V20",
    "M15 9h2.5A1.5 1.5 0 0 1 19 10.5V20",
    "M8 8h4",
    "M8 12h4",
    "M8 16h4",
  ],
  decision: [
    "M12 4v3",
    "M6.5 8.5h11L15 14H9L6.5 8.5Z",
    "M9 14l-2 6h10l-2-6",
  ],
  document: [
    "M7 3.5h6l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 6 19V5A1.5 1.5 0 0 1 7.5 3.5Z",
    "M13 3.5V8h4",
    "M9 12h6",
    "M9 15.5h5",
  ],
  resident: [
    "M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z",
    "M9.5 10a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0Z",
  ],
  shield: [
    "M12 3.5 18 6v5.2c0 4-2.4 7.3-6 9.3-3.6-2-6-5.3-6-9.3V6l6-2.5Z",
    "m9 12 2 2 4-5",
  ],
  soleTrader: [
    "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    "M5 20a7 7 0 0 1 14 0",
  ],
  sparkles: [
    "M12 3.5 13.8 8l4.7 1.8-4.7 1.8L12 16l-1.8-4.4-4.7-1.8 4.7-1.8L12 3.5Z",
    "M18 14.5l.8 2 2.2.8-2.2.8-.8 2-.8-2-2.2-.8 2.2-.8.8-2Z",
  ],
};

export function Icon({ name, className = "" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      {paths[name].map((path) => (
        <path
          d={path}
          key={path}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      ))}
    </svg>
  );
}
