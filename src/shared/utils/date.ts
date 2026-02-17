import dayjs from 'dayjs';

export function formatDate(date: string | Date, format: string = 'YYYY-MM-DD'): string {
  return dayjs(date).format(format);
}

export function formatMonth(ym: string): string {
  const [y, m] = ym.split('-');
  const date = new Date(parseInt(y, 10), parseInt(m, 10) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}

export function getCurrentMonth(): string {
  return dayjs().format('YYYY-MM');
}

export function isThisMonth(date: string): boolean {
  return dayjs(date).format('YYYY-MM') === getCurrentMonth();
}
