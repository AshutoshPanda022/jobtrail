import { STATUSES, STATUS_LABELS } from '../types';
import type { Stats } from '../utils/stats';

export default function StatsBar({ stats }: { stats: Stats }) {
  return (
    <section className="stats" aria-label="Summary">
      <div className="stat">
        <span className="stat-value">{stats.total}</span>
        <span className="stat-label">Total</span>
      </div>
      {STATUSES.map((s) => (
        <div className={`stat stat-${s}`} key={s}>
          <span className="stat-value">{stats.byStatus[s]}</span>
          <span className="stat-label">{STATUS_LABELS[s]}</span>
        </div>
      ))}
      <div className="stat">
        <span className="stat-value">{stats.responseRate}%</span>
        <span className="stat-label">Response rate</span>
      </div>
    </section>
  );
}
