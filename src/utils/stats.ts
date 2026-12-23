import { STATUSES, type Application, type Status } from '../types';

export interface Stats {
  total: number;
  byStatus: Record<Status, number>;
  /** Share of sent applications that reached interview or offer, 0 to 100 */
  responseRate: number;
}

export function computeStats(apps: Application[]): Stats {
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<Status, number>;
  for (const app of apps) byStatus[app.status] += 1;

  const sent = apps.length - byStatus.wishlist;
  const responses = byStatus.interview + byStatus.offer;
  const responseRate = sent === 0 ? 0 : Math.round((responses / sent) * 100);

  return { total: apps.length, byStatus, responseRate };
}
