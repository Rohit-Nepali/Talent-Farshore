export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="admin-page-header">
      <h1>{title}</h1>
      <p className="muted">{description}</p>
    </div>
  );
}
