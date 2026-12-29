import React from 'react';
import { dateKey, monthDays } from '../../utils/calendar.js';
import { dayFormat } from '../../utils/dateFormats.js';

const weekdays = ['Пон', 'Вто', 'Сря', 'Чет', 'Пет', 'Съб', 'Нед'];

export default function CalendarGrid({ calendar, tasksByDay }) {
  const { month, selected, currentKey, setSelected } = calendar;
  return (
    <>
      <div className="calendar-grid weekdays">
        {weekdays.map((day) => <span key={day}>{day}</span>)}
      </div>
      <div className="calendar-grid dates">
        {monthDays(month).map((day, index) => {
          if (!day) return <div className="date-cell empty" key={`empty-${index}`} />;
          const key = dateKey(day);
          const count = tasksByDay[key]?.length || 0;
          const classes = [
            'date-cell',
            selected === key && 'selected',
            currentKey === key && 'current',
          ].filter(Boolean).join(' ');
          return (
            <button key={key} type="button" className={classes}
              onClick={() => setSelected(key)} aria-pressed={selected === key}
              aria-label={`${dayFormat.format(day)}${count ? `, ${count} задачи` : ''}`}>
              <span className="date-number">{day.getDate()}</span>
              {!!count && (
                <span className="task-marker">
                  <span />{count} <span className="marker-label">задачи</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
