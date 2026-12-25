import { useState } from 'react';
import { Button } from '../components/index.js';
import { Example } from './Example.jsx';

const code = `<Button onClick={save}>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost">Skip</Button>
<Button disabled>Unavailable</Button>`;

export function ButtonExample() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Example id="button" title="Button" description="Trigger an action with a single click." code={code}>
      <div className="button-samples">
        <Button onClick={() => setLastAction('Primary')}>Primary</Button>
        <Button variant="secondary" onClick={() => setLastAction('Secondary')}>Secondary</Button>
        <Button variant="ghost" onClick={() => setLastAction('Ghost')}>Ghost</Button>
        <Button disabled>Disabled</Button>
      </div>
      <p className="stage-status" role="status">
        {lastAction ? `${lastAction} button clicked.` : 'Select a button to see its action.'}
      </p>
    </Example>
  );
}
