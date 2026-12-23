import { STATUSES, type Application, type Status } from '../types';
import { sortByUpdated } from '../utils/filter';
import Column from './Column';

interface Props {
  applications: Application[];
  onMove: (id: string, status: Status) => void;
  onEdit: (app: Application) => void;
  onDelete: (app: Application) => void;
}

/** Splits the list into one column per status. */
export default function Board({ applications, onMove, onEdit, onDelete }: Props) {
  return (
    <div className="board">
      {STATUSES.map((status) => (
        <Column
          key={status}
          status={status}
          applications={sortByUpdated(applications.filter((a) => a.status === status))}
          onMove={onMove}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
