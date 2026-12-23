import { STATUSES, STATUS_LABELS, type Application, type Status } from '../types';

interface Props {
  app: Application;
  onMove: (id: string, status: Status) => void;
  onEdit: (app: Application) => void;
  onDelete: (app: Application) => void;
}

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function ApplicationCard({ app, onMove, onEdit, onDelete }: Props) {
  return (
    <article
      className="card"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', app.id);
        e.dataTransfer.effectAllowed = 'move';
      }}
      aria-label={`${app.role} at ${app.company}`}
    >
      <h3>{app.role}</h3>
      <p className="company">
        {app.link ? (
          <a href={app.link} target="_blank" rel="noreferrer">
            {app.company}
          </a>
        ) : (
          app.company
        )}
        {app.location && <span className="location"> · {app.location}</span>}
      </p>
      {app.appliedOn && <p className="meta">Applied {formatDate(app.appliedOn)}</p>}
      {app.notes && <p className="notes">{app.notes}</p>}

      <div className="card-actions">
        {/* Keyboard and touch users can't drag, so the select is the accessible way to move a card. */}
        <select
          aria-label={`Move ${app.company} to`}
          value={app.status}
          onChange={(e) => onMove(app.id, e.target.value as Status)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
        <button className="btn btn-small" onClick={() => onEdit(app)}>
          Edit
        </button>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(app)}>
          Delete
        </button>
      </div>
    </article>
  );
}
