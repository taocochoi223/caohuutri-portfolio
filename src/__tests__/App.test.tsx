import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('Cao Huu Tri Portfolio App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.className = 'dark';
    document.documentElement.lang = 'en';
  });

  it('renders identity, headline metrics, and both featured case studies', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Cao Hữu Trí/i })).toBeInTheDocument();
    expect(screen.getByText(/Backend Developer \(\.NET 8 & PostgreSQL\)/i)).toBeInTheDocument();
    expect(screen.getByText('620+')).toBeInTheDocument();
    expect(screen.getByText('1,821')).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'HR Connect' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'V-Closet' })).toBeInTheDocument();
  });

  it('switches language between EN and VI and updates UI headings', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 2, name: /Production-Architected Systems/i })
    ).toBeInTheDocument();

    const langToggle = screen.getByRole('button', { name: /Switch language to Vietnamese/i });
    await user.click(langToggle);

    expect(
      screen.getByRole('heading', { level: 2, name: /Các Hệ thống Thiết kế Chuẩn Production/i })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('vi');
  });

  it('toggles theme between dark and light mode on documentElement', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(true);

    const themeButton = screen.getByRole('button', { name: /Switch to light theme/i });
    await user.click(themeButton);

    expect(document.documentElement.classList.contains('dark')).toBe(false);

    const darkButton = screen.getByRole('button', { name: /Switch to dark theme/i });
    await user.click(darkButton);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('switches engineering deep-dive tabs in both HR Connect and V-Closet', async () => {
    const user = userEvent.setup();
    render(<App />);

    const hrTablist = screen.getByRole('tablist', { name: /HR Connect engineering deep-dives/i });
    const dedupTab = within(hrTablist).getByRole('tab', { name: /2-Layer Dedup & Concurrency/i });
    await user.click(dedupTab);

    expect(dedupTab).toHaveAttribute('aria-selected', 'true');
    const hrPanel = screen.getByRole('tabpanel', { name: /2-Layer Dedup & Concurrency/i });
    expect(within(hrPanel).getByText(/Layer 1 \(Synchronous\)/i)).toBeInTheDocument();

    const vcTablist = screen.getByRole('tablist', { name: /V-Closet engineering deep-dives/i });
    const notifTab = within(vcTablist).getByRole('tab', { name: /Multi-Channel Notifications/i });
    await user.click(notifTab);

    expect(notifTab).toHaveAttribute('aria-selected', 'true');
    const vcPanel = screen.getByRole('tabpanel', { name: /Multi-Channel Notifications/i });
    expect(within(vcPanel).getByText(/FirebaseAdmin \(FCM\)/i)).toBeInTheDocument();
  });

  it('updates Copy Email button feedback state when clicked', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    const copyButton = screen.getByRole('button', { name: /Copy Email/i });
    await user.click(copyButton);

    expect(writeText).toHaveBeenCalledWith('caohuutri.contact@gmail.com');
    expect(screen.getByRole('button', { name: /Copied!/i })).toBeInTheDocument();
  });
});
