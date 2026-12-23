import { STATUSES, type Application } from '../types';

export function toJson(apps: Application[]): string {
  return JSON.stringify(apps, null, 2);
}

/** Parses a backup file and throws a readable error if it is not valid. */
export function fromJson(text: string): Application[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('That file is not valid JSON.');
  }
  if (!Array.isArray(data)) throw new Error('Expected a list of applications.');
  return data.map((item, i) => {
    const a = item as Partial<Application>;
    if (typeof a.id !== 'string' || typeof a.company !== 'string' || typeof a.role !== 'string') {
      throw new Error(`Item ${i + 1} is missing id, company or role.`);
    }
    if (!a.status || !STATUSES.includes(a.status)) {
      throw new Error(`Item ${i + 1} has an unknown status.`);
    }
    return {
      id: a.id,
      company: a.company,
      role: a.role,
      status: a.status,
      location: a.location ?? '',
      appliedOn: a.appliedOn ?? '',
      link: a.link ?? '',
      notes: a.notes ?? '',
      updatedAt: a.updatedAt ?? new Date().toISOString(),
    };
  });
}
