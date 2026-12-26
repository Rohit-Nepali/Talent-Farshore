const PATHS = {
  dashboard: "M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z",
  bookings: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  applications: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 0 1 0 7M18 15.5c2.5.8 4 2.5 4 5.5",
  roles: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
  audit: "M12 21a9 9 0 1 0-9-9M12 7v5l3 2M3 21v-5h5",
  logout: "M10 4H5v16h5M14 8l4 4-4 4M8 12h10",
  collapse: "M4 4h16v16H4zM10 4v16M17 9l-3 3 3 3",
} as const;

export type AdminIconName = keyof typeof PATHS;

export function AdminIcon({ name }: { name: AdminIconName }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
