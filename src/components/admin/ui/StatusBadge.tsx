type Tone = "new" | "done" | "off" | "system" | "failed";

export function StatusBadge({ tone, children }: { tone: Tone; children: string }) {
  return <span className={`admin-badge is-${tone}`}>{children}</span>;
}
