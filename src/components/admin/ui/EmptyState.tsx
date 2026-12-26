export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="admin-empty">
      <h2>{title}</h2>
      <p className="muted">{text}</p>
    </div>
  );
}
