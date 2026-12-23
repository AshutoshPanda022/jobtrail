import type { Application, Status } from '../types';

export interface Filters {
  query: string;
  /** 'all' or a single status to show */
  status: Status | 'all';
}

/** Case-insensitive search across company, role and location. */
export function filterApplications(apps: Application[], { query, status }: Filters): Application[] {
  const q = query.trim().toLowerCase();
  return apps.filter((app) => {
    if (status !== 'all' && app.status !== status) return false;
    if (!q) return true;
    return [app.company, app.role, app.location].some((field) => field.toLowerCase().includes(q));
  });
}

/** Newest change first inside each column. */
export function sortByUpdated(apps: Application[]): Application[] {
  return [...apps].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
