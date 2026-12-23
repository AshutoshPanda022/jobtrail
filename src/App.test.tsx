import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App', () => {
  it('shows the sample board on first visit', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /jobtrail/i })).toBeInTheDocument();
    expect(screen.getByLabelText('React Developer at Pixel Labs')).toBeInTheDocument();
  });

  it('adds an application through the form and saves it to localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /add application/i }));
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: 'Save' }));
    expect(within(dialog).getByText('Company is required')).toBeInTheDocument();

    await user.type(within(dialog).getByLabelText(/company/i), 'Zeta Labs');
    await user.type(within(dialog).getByLabelText(/role/i), 'Frontend Intern');
    await user.click(within(dialog).getByRole('button', { name: 'Save' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    const wishlist = screen.getByRole('region', { name: /wishlist/i });
    expect(within(wishlist).getByText('Frontend Intern')).toBeInTheDocument();
    expect(localStorage.getItem('jobtrail:applications')).toContain('Zeta Labs');
  });

  it('moves a card with the status select', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText('Move Northwind Tech to'), 'offer');
    const offer = screen.getByRole('region', { name: /offer/i });
    expect(within(offer).getByText('Junior Web Developer')).toBeInTheDocument();
  });

  it('filters cards with the search box', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Search applications'), 'pixel');
    expect(screen.getByText('React Developer')).toBeInTheDocument();
    expect(screen.queryByText('Junior Web Developer')).not.toBeInTheDocument();
  });
});
