import { useRef, useState, type ChangeEvent } from 'react';
import { STATUSES, STATUS_LABELS, type Application, type Status } from '../types';
import type { Filters } from '../utils/filter';
import { fromJson, toJson } from '../utils/importExport';

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
  applications: Application[];
  onImport: (apps: Application[]) => void;
}

export default function Toolbar({ filters, onChange, applications, onImport }: Props) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState('');

  function exportJson() {
    const blob = new Blob([toJson(applications)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jobtrail-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importJson(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      onImport(fromJson(await file.text()));
      setImportError('');
    } catch (err) {
      setImportError((err as Error).message);
    } finally {
      e.target.value = ''; // allow picking the same file again
    }
  }

  return (
    <section className="toolbar" aria-label="Filters">
      <input
        type="search"
        placeholder="Search company, role or city"
        aria-label="Search applications"
        value={filters.query}
        onChange={(e) => onChange({ ...filters, query: e.target.value })}
      />
      <select
        aria-label="Filter by status"
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value as Status | 'all' })}
      >
        <option value="all">All statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABELS[s]}
          </option>
        ))}
      </select>
      <div className="toolbar-actions">
        <button className="btn" onClick={exportJson}>
          Export
        </button>
        <button className="btn" onClick={() => fileInput.current?.click()}>
          Import
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          hidden
          onChange={importJson}
          data-testid="import-input"
        />
      </div>
      {importError && (
        <p role="alert" className="error">
          {importError}
        </p>
      )}
    </section>
  );
}
