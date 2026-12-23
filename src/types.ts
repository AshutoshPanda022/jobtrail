export const STATUSES = ['wishlist', 'applied', 'interview', 'offer', 'rejected'] as const;

export type Status = (typeof STATUSES)[number];

export const STATUS_LABELS: Record<Status, string> = {
  wishlist: 'Wishlist',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};

export interface Application {
  id: string;
  company: string;
  role: string;
  location: string;
  status: Status;
  /** ISO date (YYYY-MM-DD) the application was sent, empty for wishlist items */
  appliedOn: string;
  link: string;
  notes: string;
  /** ISO timestamp of the last change, used to sort cards inside a column */
  updatedAt: string;
}

/** The fields a user fills in on the form (id and updatedAt are generated). */
export type ApplicationInput = Omit<Application, 'id' | 'updatedAt'>;
