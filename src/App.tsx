import { useMemo, useState } from 'react';
import type { Application, ApplicationInput } from './types';
import { useApplications } from './hooks/useApplications';
import { filterApplications, type Filters } from './utils/filter';
import { computeStats } from './utils/stats';
import Toolbar from './components/Toolbar';
import StatsBar from './components/StatsBar';
import Board from './components/Board';
import ApplicationForm from './components/ApplicationForm';

/** What the form modal is doing right now. */
type FormState = { mode: 'closed' } | { mode: 'add' } | { mode: 'edit'; app: Application };

export default function App() {
  const { applications, add, update, move, remove, replaceAll } = useApplications();
  const [filters, setFilters] = useState<Filters>({ query: '', status: 'all' });
  const [form, setForm] = useState<FormState>({ mode: 'closed' });

  // useMemo: only recompute when the list or filters change, not on every render.
  const visible = useMemo(() => filterApplications(applications, filters), [applications, filters]);
  const stats = useMemo(() => computeStats(applications), [applications]);

  function handleSave(input: ApplicationInput) {
    if (form.mode === 'edit') update(form.app.id, input);
    else add(input);
    setForm({ mode: 'closed' });
  }

  function handleDelete(app: Application) {
    if (window.confirm(`Delete ${app.role} at ${app.company}?`)) remove(app.id);
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>JobTrail</h1>
          <p className="tagline">Every job application on one board.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setForm({ mode: 'add' })}>
          + Add application
        </button>
      </header>

      <StatsBar stats={stats} />
      <Toolbar
        filters={filters}
        onChange={setFilters}
        applications={applications}
        onImport={replaceAll}
      />

      <main>
        <Board
          applications={visible}
          onMove={move}
          onEdit={(app) => setForm({ mode: 'edit', app })}
          onDelete={handleDelete}
        />
      </main>

      {form.mode !== 'closed' && (
        <ApplicationForm
          initial={form.mode === 'edit' ? form.app : undefined}
          onSave={handleSave}
          onCancel={() => setForm({ mode: 'closed' })}
        />
      )}

      <footer className="app-footer">Your data stays in this browser (localStorage).</footer>
    </div>
  );
}
