import { useCallback } from 'react';
import type { Application, ApplicationInput, Status } from '../types';
import { applicationsReducer, type Action } from '../state/applicationsReducer';
import { useLocalStorage } from './useLocalStorage';
import { SAMPLE_APPLICATIONS } from '../utils/sampleData';

const STORAGE_KEY = 'jobtrail:applications';

/**
 * The single place that owns the list of applications.
 * Components call these helpers; the reducer decides how the list changes;
 * useLocalStorage keeps it saved.
 */
export function useApplications() {
  const [applications, setApplications] = useLocalStorage<Application[]>(
    STORAGE_KEY,
    SAMPLE_APPLICATIONS,
  );

  const dispatch = useCallback(
    (action: Action) => setApplications((prev) => applicationsReducer(prev, action)),
    [setApplications],
  );

  const now = () => new Date().toISOString();

  return {
    applications,
    add: (input: ApplicationInput) =>
      dispatch({ type: 'add', input, id: crypto.randomUUID(), now: now() }),
    update: (id: string, input: ApplicationInput) =>
      dispatch({ type: 'update', id, input, now: now() }),
    move: (id: string, status: Status) => dispatch({ type: 'move', id, status, now: now() }),
    remove: (id: string) => dispatch({ type: 'delete', id }),
    replaceAll: (apps: Application[]) => dispatch({ type: 'replaceAll', applications: apps }),
  };
}
