export function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function monthAtOffset(today, offset) {
  return new Date(today.getFullYear(), today.getMonth() + offset, 1);
}

export function monthDays(month) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1);
  const blankDays = (firstDay.getDay() + 6) % 7;
  const totalDays = new Date(year, monthIndex + 1, 0).getDate();
  return [
    ...Array(blankDays).fill(null),
    ...Array.from({ length: totalDays }, (_, index) => new Date(year, monthIndex, index + 1)),
  ];
}

export function monthBounds(month) {
  return [
    dateKey(new Date(month.getFullYear(), month.getMonth(), 1)),
    dateKey(new Date(month.getFullYear(), month.getMonth() + 1, 0)),
  ];
}
