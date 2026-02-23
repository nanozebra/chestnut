export function ModuleShell({ title, description, children }) {
  return (
    <section className="module-card">
      <header className="module-header">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </header>
      {children}
    </section>
  );
}
