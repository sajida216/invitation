const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) =>
  `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

/** Builds an .ics file and triggers a download — works in every calendar app. */
export function downloadICS({ title, start, hours = 4, location, description }) {
  const end = new Date(start.getTime() + hours * 3600 * 1000);
  const esc = (s) => String(s).replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Digital Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${fmt(start)}-invitation@local`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(location)}`,
    `DESCRIPTION:${esc(description)}`,
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding tomorrow', 'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wedding-invitation.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Calendar grid cells (null = empty slot) for the month of `date`. */
export function monthGrid(date) {
  const y = date.getFullYear(), m = date.getMonth();
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  return [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
}

/** Google Calendar "new event" link (opens calendar.google.com with the event pre-filled). */
export function googleCalendarUrl({ title, start, hours = 4, location, description }) {
  const end = new Date(start.getTime() + hours * 3600 * 1000);
  const p = new URLSearchParams({
    action: 'TEMPLATE', text: title, dates: `${fmt(start)}/${fmt(end)}`, details: description, location,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}
