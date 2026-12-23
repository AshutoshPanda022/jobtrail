import type { Application, ApplicationInput, Status } from '../types';

export type Action =
  | { type: 'add'; input: ApplicationInput; id: string; now: string }
  | { type: 'update'; id: string; input: ApplicationInput; now: string }
  | { type: 'move'; id: string; status: Status; now: string }
  | { type: 'delete'; id: string }
  | { type: 'replaceAll'; applications: Application[] };

/**
 * A pure function: given the current list and an action, return the next list.
 * It never mutates the old array, which is what lets React see the change.
 * id and now are passed in (instead of generated here) so the reducer stays
 * pure and easy to test.
 */
export function applicationsReducer(state: Application[], action: Action): Application[] {
  switch (action.type) {
    case 'add':
      return [...state, { ...action.input, id: action.id, updatedAt: action.now }];

    case 'update':
      return state.map((app) =>
        app.id === action.id ? { ...app, ...action.input, updatedAt: action.now } : app,
      );

    case 'move':
      return state.map((app) => {
        if (app.id !== action.id || app.status === action.status) return app;
        // Moving a wishlist item forward means it was just applied to.
        const appliedOn =
          app.appliedOn || action.status === 'wishlist' ? app.appliedOn : action.now.slice(0, 10);
        return { ...app, status: action.status, appliedOn, updatedAt: action.now };
      });

    case 'delete':
      return state.filter((app) => app.id !== action.id);

    case 'replaceAll':
      return action.applications;
  }
}
