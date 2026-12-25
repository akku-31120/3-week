import { useState } from 'react';
import { Button, Modal } from '../components/index.js';
import { Example } from './Example.jsx';

const code = `<Button onClick={() => setOpen(true)}>Open modal</Button>
<Modal open={open} onClose={() => setOpen(false)} title="Save changes?">
  <p>Add the latest updates to your project notes.</p>
</Modal>`;

export function ModalExample() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  function closeModal() {
    setOpen(false);
  }

  function openModal() {
    setSaved(false);
    setOpen(true);
  }

  function saveChanges() {
    setSaved(true);
    closeModal();
  }

  return (
    <Example id="modal" title="Modal" description="Focus attention on a decision or short task." code={code}>
      <div className="modal-launcher">
        <Button variant="secondary" onClick={openModal}>
          Open modal <span aria-hidden="true">↗</span>
        </Button>
      </div>
      <p className="stage-status" role="status">
        {saved ? 'Changes saved.' : 'Press Esc or click outside to dismiss.'}
      </p>
      <Modal
        open={open}
        onClose={closeModal}
        title="Save changes?"
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button onClick={saveChanges}>Save changes</Button>
          </>
        }
      >
        <p>Your latest updates will be added to Project notes.</p>
      </Modal>
    </Example>
  );
}
