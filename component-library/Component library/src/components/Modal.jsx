import { useEffect, useId, useRef } from 'react';

export function Modal({ open, onClose, title, children, footer }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const pointerStartedOnBackdrop = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function isBackdrop(event) {
    if (event.target !== event.currentTarget) return false;

    const { top, bottom, left, right } = event.currentTarget.getBoundingClientRect();
    return (
      event.clientX < left ||
      event.clientX >= right ||
      event.clientY < top ||
      event.clientY >= bottom
    );
  }

  function handleBackdropClick(event) {
    if (pointerStartedOnBackdrop.current && isBackdrop(event)) onClose();
    pointerStartedOnBackdrop.current = false;
  }

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  function handleNativeClose(event) {
    if (open && !event.currentTarget.open) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="cl-modal"
      aria-labelledby={titleId}
      onPointerDown={(event) => {
        pointerStartedOnBackdrop.current = isBackdrop(event);
      }}
      onClick={handleBackdropClick}
      onCancel={handleCancel}
      onClose={handleNativeClose}
    >
      <header className="cl-modal__header">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="cl-modal__close" aria-label="Close dialog" onClick={onClose}>
          <span aria-hidden="true">×</span>
        </button>
      </header>
      <div className="cl-modal__body">{children}</div>
      {footer != null && <footer className="cl-modal__footer">{footer}</footer>}
    </dialog>
  );
}
