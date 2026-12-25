import { useId, useState } from 'react';
import { Button, Card } from '../components/index.js';
import { Example } from './Example.jsx';

const code = `<Card footer={<Button>View details</Button>}>
  <h3>Project notes</h3>
  <p>Keep ideas and follow-ups together.</p>
</Card>`;

export function CardExample() {
  const [expanded, setExpanded] = useState(false);
  const titleId = useId();
  const detailsId = useId();

  return (
    <Example id="card" title="Card" description="Group related content and an optional action." code={code}>
      <Card
        className="project-card"
        aria-labelledby={titleId}
        footer={
          <Button
            variant="ghost"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Hide details' : 'View details'} <span aria-hidden="true">{expanded ? '−' : '↗'}</span>
          </Button>
        }
      >
        <div className="project-card-heading">
          <span className="project-icon" aria-hidden="true"><i /></span>
          <div>
            <h4 id={titleId}>Project notes</h4>
            <p>Ideas and follow-ups in one place.</p>
          </div>
        </div>
        <p className="project-details" id={detailsId} hidden={!expanded}>
          Includes meeting notes, open questions, and next steps.
        </p>
      </Card>
    </Example>
  );
}
