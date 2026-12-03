export type IconName =
  | "origin"
  | "factory"
  | "type"
  | "body"
  | "seats"
  | "drivetrain"
  | "engine"
  | "displacement"
  | "power"
  | "transmission"
  | "production"
  | "wheelbase"
  | "height"
  | "weight"
  | "speed";

export function TechIcon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" className="sheet-icon" aria-hidden="true">
      {paths(name)}
    </svg>
  );
}

function paths(name: IconName) {
  switch (name) {
    case "origin":
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <ellipse cx="12" cy="12" rx="3.4" ry="8" />
          <path d="M4 12h16M6.2 8h11.6M6.2 16h11.6" />
        </>
      );
    case "factory":
      return (
        <>
          <path d="M3 20V10l4 3V10l4 3V8h4v12" />
          <path d="M15 8V5h2v3M7 20v-3h2v3M11 20v-3h2v3" />
        </>
      );
    case "type":
      return (
        <path d="M3 15h1.2l1.4-3.2A2 2 0 0 1 7.4 10h7.2a2 2 0 0 1 1.8 1.1L18 14h1.2a1.8 1.8 0 0 1 1.8 1.8V17H3v-2zM7 17.5a1.5 1.5 0 1 0 0 .01M16.5 17.5a1.5 1.5 0 1 0 0 .01" />
      );
    case "body":
      return (
        <path d="M4 16.5V13l2.2-4.2A2 2 0 0 1 8 7.5h6.2a2 2 0 0 1 1.7.9L18.5 13H20a1 1 0 0 1 1 1v2.5H4zM8 16.8a1.3 1.3 0 1 0 0 .01M16 16.8a1.3 1.3 0 1 0 0 .01M9 10.5h5" />
      );
    case "seats":
      return (
        <>
          <circle cx="8" cy="8" r="2" />
          <circle cx="16" cy="8" r="2" />
          <path d="M4.5 19v-1.2A3.2 3.2 0 0 1 7.7 14.6h.6A3.2 3.2 0 0 1 11.5 17.8V19M12.5 19v-1.2a3.2 3.2 0 0 1 3.2-3.2h.6a3.2 3.2 0 0 1 3.2 3.2V19" />
        </>
      );
    case "drivetrain":
      return (
        <>
          <circle cx="6" cy="16" r="2.2" />
          <circle cx="18" cy="16" r="2.2" />
          <path d="M8.2 16h7.6M12 16V8M9.5 8h5M12 8l-2-2M12 8l2-2" />
        </>
      );
    case "engine":
      return (
        <path d="M8 9h8v8H8zM10 9V7h4v2M6 12H4M20 12h-2M7 17v2M17 17v2M9 12h2M13 12h2" />
      );
    case "displacement":
      return <path d="M9 4h6v3l2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-2zM9 14h6" />;
    case "power":
      return (
        <>
          <path d="M6 16a6 6 0 1 1 12 0" />
          <path d="M12 16l3.2-4.2" />
          <circle cx="12" cy="16" r="1" />
        </>
      );
    case "transmission":
      return (
        <>
          <circle cx="12" cy="12" r="3" />
          <circle cx="12" cy="5" r="1.4" />
          <circle cx="18" cy="15.5" r="1.4" />
          <circle cx="6" cy="15.5" r="1.4" />
          <path d="M12 8.6V9.2M14.4 13.6l.6.4M9.6 13.6l-.6.4" />
        </>
      );
    case "production":
      return (
        <>
          <rect x="4" y="6" width="16" height="14" rx="1.5" />
          <path d="M4 10h16M8 4v4M16 4v4" />
        </>
      );
    case "wheelbase":
      return (
        <>
          <path d="M3 16h18" />
          <path d="M5 16v-2.5h3.2l1.4-2.5h5l1.6 2.5H19V16" />
          <path d="M6 13.5h12M4 18h2M18 18h2" />
        </>
      );
    case "height":
      return (
        <>
          <path d="M7 4v16M7 4l-2 2M7 4l2 2M7 20l-2-2M7 20l2-2" />
          <path d="M11 16.5V12l1.6-3h4.2l1.4 2.2V16.5" />
        </>
      );
    case "weight":
      return (
        <>
          <path d="M12 4v3" />
          <path d="M5 19h14l-2.2-8.2A6 6 0 0 0 12 8a6 6 0 0 0-4.8 2.8z" />
          <path d="M9.5 14h5" />
        </>
      );
    case "speed":
      return (
        <>
          <path d="M5 16a7 7 0 1 1 14 0" />
          <path d="M12 16l4-5" />
          <path d="M7.2 12.2h1.4M16.8 12.2h-1.4M12 8.2V9.6" />
        </>
      );
  }
}
