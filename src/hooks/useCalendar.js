import { useEffect, useMemo, useState } from 'react';
import { dateKey, monthAtOffset, monthBounds } from '../utils/calendar.js';

export function useCalendar(onChangeMonth) {
  const [today, setToday] = useState(() => new Date());
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState(() => dateKey(new Date()));
  const month = useMemo(() => monthAtOffset(today, offset), [today, offset]);
  const [first, last] = monthBounds(month);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      if (dateKey(now) !== dateKey(today)) {
        if (now.getMonth() !== today.getMonth() || now.getFullYear() !== today.getFullYear()) {
          setSelected(dateKey(offset === 0 ? now : monthAtOffset(now, offset)));
        }
        setToday(now);
      }
    }, 60_000);
    return () => clearInterval(timer);
  }, [today, offset]);

  function changeMonth(nextOffset) {
    const nextMonth = monthAtOffset(today, nextOffset);
    setOffset(nextOffset);
    setSelected(nextOffset === 0 ? dateKey(today) : dateKey(nextMonth));
    onChangeMonth();
  }

  return {
    today, month, offset, first, last, selected, setSelected, changeMonth,
    currentKey: dateKey(today),
  };
}
