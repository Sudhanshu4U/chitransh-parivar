// Local stub: downloads an .ics file (used on Apple devices).
window.downloadInviteCalendar = function (ev) {
  var f = function (d) { return d.replace(/[-:]/g, '').slice(0, 15); };
  var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//invite//EN', 'BEGIN:VEVENT',
    'UID:' + Date.now() + '@invite', 'DTSTAMP:' + f(new Date().toISOString()) + 'Z',
    'DTSTART:' + f(ev.start), 'DTEND:' + f(ev.end),
    'SUMMARY:' + ev.title, 'LOCATION:' + ev.place, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'invitation.ics';
  document.body.appendChild(a); a.click(); a.remove();
};
