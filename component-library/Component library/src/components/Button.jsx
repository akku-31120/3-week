import { forwardRef } from 'react';

export const Button = forwardRef(function Button(
  { variant = 'primary', type = 'button', className = '', children, ...props },
  ref,
) {
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      className={`cl-button cl-button--${variant} ${className}`.trim()}
    >
      {children}
    </button>
  );
});
