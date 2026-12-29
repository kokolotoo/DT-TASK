export const monthFormat = new Intl.DateTimeFormat('bg-BG', {
  month: 'long', year: 'numeric',
});

export const dayFormat = new Intl.DateTimeFormat('bg-BG', {
  weekday: 'long', day: 'numeric', month: 'long',
});
