import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('Cao Huu Tri Portfolio App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.className = '';
    document.documentElement.lang = 'vi';
  });

  it('renders identity, headline metrics, and both featured case studies in Vietnamese by default', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Cao Hữu Trí/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Cao Hữu Trí/i })).toHaveAttribute('src', '/avatar.jpg');
    expect(screen.getByText(/Lập trình viên Backend \(\.NET 8 & PostgreSQL\)/i)).toBeInTheDocument();
    expect(screen.getByText('620+')).toBeInTheDocument();
    expect(screen.getByText('1,821')).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'HR Connect' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'V-Closet' })).toBeInTheDocument();

    expect(screen.getByText(/Software Development Lifecycle Specialization/i)).toBeInTheDocument();
    expect(
      screen.getByText(/FPT Software \(TP\.HCM\) • Nhóm dự án HematologyLab/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Xác thực Software Development Lifecycle Specialization/i })
    ).toHaveAttribute(
      'href',
      'https://www.coursera.org/account/accomplishments/specialization/UTKVBTU0NE6S'
    );
  });

  it('switches language between VI and EN and updates UI headings', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 2, name: /Các Hệ thống Thiết kế Chuẩn Production/i })
    ).toBeInTheDocument();

    const langToggle = screen.getByRole('button', { name: /Chuyển sang tiếng Anh/i });
    await user.click(langToggle);

    expect(
      screen.getByRole('heading', { level: 2, name: /Production-Architected Systems/i })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });

  it('defaults to light mode and toggles theme to dark mode and back on documentElement', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(false);

    const darkButton = screen.getByRole('button', { name: /Chuyển sang giao diện tối/i });
    await user.click(darkButton);

    expect(document.documentElement.classList.contains('dark')).toBe(true);

    const lightButton = screen.getByRole('button', { name: /Chuyển sang giao diện sáng/i });
    await user.click(lightButton);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('switches engineering deep-dive tabs in both HR Connect and V-Closet', async () => {
    const user = userEvent.setup();
    render(<App />);

    const hrTablist = screen.getByRole('tablist', { name: /HR Connect engineering deep-dives/i });
    const dedupTab = within(hrTablist).getByRole('tab', { name: /Chống trùng 2 lớp & Concurrency/i });
    await user.click(dedupTab);

    expect(dedupTab).toHaveAttribute('aria-selected', 'true');
    const hrPanel = screen.getByRole('tabpanel', { name: /Chống trùng 2 lớp & Concurrency/i });
    expect(within(hrPanel).getByText(/Lớp 1 \(Đồng bộ\)/i)).toBeInTheDocument();

    const vcTablist = screen.getByRole('tablist', { name: /V-Closet engineering deep-dives/i });
    const notifTab = within(vcTablist).getByRole('tab', { name: /Mobile APIs & Thông báo/i });
    await user.click(notifTab);

    expect(notifTab).toHaveAttribute('aria-selected', 'true');
    const vcPanel = screen.getByRole('tabpanel', { name: /Mobile APIs & Thông báo/i });
    expect(within(vcPanel).getByText(/NotificationsController \(12 endpoints\)/i)).toBeInTheDocument();
  });

  it('updates Copy Email button feedback state when clicked', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    const copyButton = screen.getByRole('button', { name: /Sao chép Email/i });
    await user.click(copyButton);

    expect(writeText).toHaveBeenCalledWith('caohuutri.contact@gmail.com');
    expect(screen.getByRole('button', { name: /Đã sao chép!/i })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /0356 702 429/i })).toHaveAttribute(
      'href',
      'tel:0356702429'
    );
    expect(screen.getByRole('link', { name: /Nhắn Zalo/i })).toHaveAttribute(
      'href',
      'https://zalo.me/0356702429'
    );
    expect(screen.getByRole('link', { name: /^LinkedIn$/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/tr%C3%AD-cao-432773456/'
    );
  });
});
