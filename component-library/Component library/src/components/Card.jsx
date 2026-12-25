export function Card({ as: Element = 'article', children, footer, className = '', ...props }) {
  return (
    <Element {...props} className={`cl-card ${className}`.trim()}>
      <div className="cl-card__body">{children}</div>
      {footer != null && <div className="cl-card__footer">{footer}</div>}
    </Element>
  );
}
