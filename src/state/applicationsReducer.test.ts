import { applicationsReducer } from './applicationsReducer';
import type { Application, ApplicationInput } from '../types';

const input: ApplicationInput = {
  company: 'Acme', role: 'Front End Intern', location: 'Pune', status: 'wishlist',
  appliedOn: '', link: '', notes: '',
};
const base: Application = { ...input, id: 'a1', updatedAt: '2026-12-01T00:00:00.000Z' };

describe('applicationsReducer', () => {
  it('adds an application without mutating the old list', () => {
    const state: Application[] = [];
    const next = applicationsReducer(state, { type: 'add', input, id: 'x', now: '2026-12-10T00:00:00.000Z' });
    expect(next).toHaveLength(1);
    expect(next[0]).toMatchObject({ id: 'x', company: 'Acme' });
    expect(state).toHaveLength(0);
  });

  it('moves a card and fills appliedOn when it leaves the wishlist', () => {
    const next = applicationsReducer([base], { type: 'move', id: 'a1', status: 'applied', now: '2026-12-10T08:00:00.000Z' });
    expect(next[0].status).toBe('applied');
    expect(next[0].appliedOn).toBe('2026-12-10');
  });

  it('keeps an existing appliedOn date when moving', () => {
    const applied = { ...base, status: 'applied' as const, appliedOn: '2026-11-01' };
    const next = applicationsReducer([applied], { type: 'move', id: 'a1', status: 'interview', now: '2026-12-10T08:00:00.000Z' });
    expect(next[0].appliedOn).toBe('2026-11-01');
  });

  it('returns the same object when moving to the same status', () => {
    const next = applicationsReducer([base], { type: 'move', id: 'a1', status: 'wishlist', now: 'later' });
    expect(next[0]).toBe(base);
  });

  it('updates and deletes', () => {
    const updated = applicationsReducer([base], { type: 'update', id: 'a1', input: { ...input, role: 'React Dev' }, now: 'n' });
    expect(updated[0].role).toBe('React Dev');
    expect(applicationsReducer(updated, { type: 'delete', id: 'a1' })).toEqual([]);
  });
});
