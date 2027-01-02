import dayjs from 'dayjs';

export function formatDate(value) {
  if (!value) return '';
  const d = dayjs(value);
  return d.isValid() ? d.format('MMM D, YYYY') : '';
}

export function daysUntil(value) {
  if (!value) return null;
  const target = dayjs(value).startOf('day');
  if (!target.isValid()) return null;
  const today = dayjs().startOf('day');
  return target.diff(today, 'day');
}

export function dueLabel(value) {
  const diff = daysUntil(value);
  if (diff === null) return '';
  if (diff < 0) return `Overdue by ${Math.abs(diff)}d`;
  if (diff === 0) return 'Due today';
  if (diff === 1) return 'Due tomorrow';
  return `Due in ${diff}d`;
}
