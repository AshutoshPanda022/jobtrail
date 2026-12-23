import type { Application } from '../types';

const now = new Date().toISOString();

/** Shown on first visit so the board is not empty. */
export const SAMPLE_APPLICATIONS: Application[] = [
  { id: 's1', company: 'Acme Web Studio', role: 'Front End Developer Intern', location: 'Bengaluru', status: 'applied', appliedOn: '2026-12-02', link: '', notes: 'Referral from college senior', updatedAt: now },
  { id: 's2', company: 'Pixel Labs', role: 'React Developer', location: 'Remote', status: 'interview', appliedOn: '2026-11-25', link: '', notes: 'Take-home: build a todo app with filters', updatedAt: now },
  { id: 's3', company: 'Northwind Tech', role: 'Junior Web Developer', location: 'Bhubaneswar', status: 'wishlist', appliedOn: '', link: '', notes: '', updatedAt: now },
  { id: 's4', company: 'Blue Orbit', role: 'UI Engineer Trainee', location: 'Pune', status: 'rejected', appliedOn: '2026-11-10', link: '', notes: '', updatedAt: now },
];
