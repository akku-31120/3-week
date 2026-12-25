# Component Library

A small React component library built for the Week 3 UI assignment. It includes a reusable Button, Card, and Modal with a live showcase and expandable JSX examples.

![The Component Library showcase with Button, Card, and Modal examples](docs/component-library-screenshot.png)

## Run locally

Use Node.js 22.12 or newer, or Node.js 20.19+ on the 20.x line. Open a terminal in the `Component library` folder.

```sh
npm install
npm run dev
```

Open the URL printed by Vite, typically `http://localhost:5173`. Use `npm run build` to build into `dist/` and `npm run preview` to check that build locally.

## Use the components

Copy `src/components/` into your React project and import the styles once at the entry point.

```jsx
import { Button, Card, Modal } from './components/index.js';
import './components/components.css';
```

### Button

```jsx
<Button onClick={handleSave}>Save</Button>
<Button variant="secondary" onClick={handleCancel}>Cancel</Button>
<Button variant="ghost" onClick={handleSkip}>Skip</Button>
<Button type="submit" disabled={!isValid}>Submit</Button>
```

| Prop | Behavior |
| --- | --- |
| `variant` | `primary` (default), `secondary`, or `ghost`. |
| `type` | Defaults to `button`. Use `submit` for a form action. |
| `disabled` | Disables activation using native button behavior. |
| Other button props | Supports `onClick`, `className`, `aria-*`, `data-*`, and a forwarded `ref`. |

### Card

```jsx
<Card aria-labelledby="notes-title" footer={<Button onClick={openNotes}>Open notes</Button>}>
  <h3 id="notes-title">Project notes</h3>
  <p>Keep ideas and follow-ups together.</p>
</Card>
```

| Prop | Behavior |
| --- | --- |
| `children` | Content for the main card area. |
| `footer` | Optional content in a section below the card body. |
| `as` | Root element. Defaults to `article`. Use `div` for a generic container or `section` for a named section. |
| Other element props | Pass `id`, `className`, or accessibility attributes to the root. |

### Modal

```jsx
import { useState } from 'react';
import { Button, Modal } from './components/index.js';

export function SavePrompt({ onSave }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        onClose={close}
        title="Save changes?"
        footer={
          <>
            <Button variant="secondary" onClick={close}>Cancel</Button>
            <Button onClick={() => { onSave(); close(); }}>Save changes</Button>
          </>
        }
      >
        <p>Save your edits to the project notes.</p>
      </Modal>
    </>
  );
}
```

| Prop | Behavior |
| --- | --- |
| `open` | Whether the modal should be open. Keep the component mounted and update this prop. |
| `onClose` | Callback for dismissal. Update `open` to `false` in the caller. |
| `title` | Visible heading and accessible dialog name. |
| `children` | Dialog body. |
| `footer` | Optional action buttons below the body. |

The modal uses the native HTML `dialog` element. The background becomes inert while it is open, and closing the dialog restores focus to the launch button. Dismiss it with the close button, Escape, or a click outside the dialog.

## Demo walkthrough

1. Click the Primary and Secondary buttons to see the status update. Try the disabled button.
2. Open and close the project details in the Card example.
3. Open the Modal, close it with Escape, then reopen it and use **Save changes**. Expand **View JSX** under any example to show its markup.

## Project files

| Path | Contents |
| --- | --- |
| `src/components/` | Reusable React components and their shared CSS variables. |
| `src/demo/` | Interactive examples. Each example manages its own state. |
| `docs/` | Screenshot and LinkedIn post draft. |
