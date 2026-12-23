import { useState, type DragEvent } from 'react';
import { STATUS_LABELS, type Application, type Status } from '../types';
import ApplicationCard from './ApplicationCard';

interface Props {
  status: Status;
  applications: Application[];
  onMove: (id: string, status: Status) => void;
  onEdit: (app: Application) => void;
  onDelete: (app: Application) => void;
}

/**
 * A drop target. Uses the browser's built-in HTML5 drag and drop:
 * the card puts its id into dataTransfer on dragstart, and the column
 * reads it back on drop.
 */
export default function Column({ status, applications, onMove, onEdit, onDelete }: Props) {
  const [isOver, setIsOver] = useState(false);

  function handleDragOver(e: DragEvent) {
    e.preventDefault(); // required, otherwise the browser refuses the drop
    setIsOver(true);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setIsOver(false);
    const id = e.dataTransfer.getData('text/plain');
    if (id) onMove(id, status);
  }

  return (
    <section
      className={`column column-${status}${isOver ? ' is-over' : ''}`}
      aria-labelledby={`col-${status}`}
      onDragOver={handleDragOver}
      onDragLeave={() => setIsOver(false)}
      onDrop={handleDrop}
    >
      <h2 id={`col-${status}`}>
        {STATUS_LABELS[status]} <span className="count">{applications.length}</span>
      </h2>
      <ul className="card-list">
        {applications.map((app) => (
          <li key={app.id}>
            <ApplicationCard app={app} onMove={onMove} onEdit={onEdit} onDelete={onDelete} />
          </li>
        ))}
      </ul>
      {applications.length === 0 && <p className="empty">Drop a card here</p>}
    </section>
  );
}
