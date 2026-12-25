export function Example({ id, title, description, code, children }) {
  return (
    <article className="example" id={id} aria-labelledby={`${id}-title`}>
      <header className="example-header">
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className={`example-stage example-stage--${id}`}>{children}</div>
      <details className="example-usage">
        <summary>View JSX <span aria-hidden="true">+</span></summary>
        <pre tabIndex={0} aria-label={`${title} JSX example`}><code>{code}</code></pre>
      </details>
    </article>
  );
}
