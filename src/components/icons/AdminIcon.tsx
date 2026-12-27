const PATHS = {
  dashboard: "M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z",
  bookings: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  applications: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 0 1 0 7M18 15.5c2.5.8 4 2.5 4 5.5",
  roles: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
  audit: "M12 21a9 9 0 1 0-9-9M12 7v5l3 2M3 21v-5h5",
  logout: "M10 4H5v16h5M14 8l4 4-4 4M8 12h10",
  collapse: "M3 4h18v16H3zM9 4v16M17 9l-3 3 3 3",
  expand: "M3 4h18v16H3zM9 4v16M14 9l3 3-3 3",
  chevronDown: "M6 9l6 6 6-6",
  chevronRight: "M9 6l6 6-6 6",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20",
  close: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  pencil: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",
  filter: "M3 5h18l-7 8v6l-4-2v-4z",
  reset: "M4 12a8 8 0 1 0 2.3-5.6M4 4v5h5",
  download: "M12 4v11M7 11l5 5 5-5M4 20h16",
  arrowLeft: "M19 12H5M11 6l-6 6 6 6",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  logIn: "M14 4h5v16h-5M4 12h10M10 8l4 4-4 4",
  lock: "M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3",
  unlock: "M5 11h14v9H5zM8 11V8a4 4 0 0 1 7.5-1.8",
  bell: "M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",
  check: "M5 12.5l4.5 4.5L19 7.5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  warning: "M12 4l9 16H3zM12 10v4M12 17v.01",
} as const;

export type AdminIconName = keyof typeof PATHS;

export function AdminIcon({ name }: { name: AdminIconName }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
