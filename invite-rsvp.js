// Local stub: RSVP replies are saved in this browser (localStorage).
window.submitInviteRsvp = function (data) {
  var key = 'invite-rsvp-local';
  var all = JSON.parse(localStorage.getItem(key) || '[]');
  all.push(data);
  localStorage.setItem(key, JSON.stringify(all));
  console.log('RSVP saved locally:', data);
  return Promise.resolve();
};
