import dayjs from 'dayjs';

const due = dayjs('2026-10-24');
console.log(due.format('ddd D MMM YYYY'));        // Sat 24 Oct 2026
console.log(due.diff(dayjs('2026-10-20'), 'day')); // 4
