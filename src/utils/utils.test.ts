import { filterApplications } from './filter';
import { computeStats } from './stats';
import { validateApplication } from './validate';
import { fromJson, toJson } from './importExport';
import { SAMPLE_APPLICATIONS } from './sampleData';

describe('filterApplications', () => {
  it('searches company, role and location without caring about case', () => {
    expect(filterApplications(SAMPLE_APPLICATIONS, { query: 'PIXEL', status: 'all' })).toHaveLength(1);
    expect(filterApplications(SAMPLE_APPLICATIONS, { query: 'pune', status: 'all' })[0].company).toBe('Blue Orbit');
  });
  it('filters by status', () => {
    const result = filterApplications(SAMPLE_APPLICATIONS, { query: '', status: 'interview' });
    expect(result.map((a) => a.id)).toEqual(['s2']);
  });
});

describe('computeStats', () => {
  it('counts each status and the response rate of sent applications', () => {
    const stats = computeStats(SAMPLE_APPLICATIONS);
    expect(stats.total).toBe(4);
    expect(stats.byStatus.wishlist).toBe(1);
    // 3 sent (applied, interview, rejected), 1 response (interview) => 33%
    expect(stats.responseRate).toBe(33);
  });
  it('handles an empty list', () => {
    expect(computeStats([]).responseRate).toBe(0);
  });
});

describe('validateApplication', () => {
  const ok = { company: 'A', role: 'B', location: '', status: 'wishlist' as const, appliedOn: '', link: '', notes: '' };
  it('passes a valid wishlist item', () => {
    expect(validateApplication(ok)).toEqual({});
  });
  it('flags missing fields, a bad link and a missing date', () => {
    const errors = validateApplication({ ...ok, company: ' ', role: '', link: 'acme.com', status: 'applied' });
    expect(Object.keys(errors).sort()).toEqual(['appliedOn', 'company', 'link', 'role']);
  });
});

describe('import/export', () => {
  it('round-trips the data', () => {
    expect(fromJson(toJson(SAMPLE_APPLICATIONS))).toEqual(SAMPLE_APPLICATIONS);
  });
  it('rejects bad files with a readable message', () => {
    expect(() => fromJson('nope')).toThrow('not valid JSON');
    expect(() => fromJson('[{"id":"1","company":"A","role":"B","status":"hired"}]')).toThrow('unknown status');
  });
});
