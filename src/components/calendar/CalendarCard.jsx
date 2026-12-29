import React from 'react';
import { monthFormat } from '../../utils/dateFormats.js';
import CalendarGrid from './CalendarGrid.jsx';

export default function CalendarCard({ calendar, tasks, deletion, saving }) {
  const { month, offset, changeMonth } = calendar;
  return (
    <section className="calendar-card" aria-label="Календар">
      <div className="card-heading">
        <div>
          <p className="eyebrow">ТВОЯТ КАЛЕНДАР</p>
          <h2>{monthFormat.format(month)}</h2>
        </div>
        <div className="month-controls">
          <button className="today-button" type="button"
            onClick={() => changeMonth(0)} disabled={deletion.clearing}>Днес</button>
          <button className="arrow-button" type="button" aria-label="Предишен месец"
            disabled={offset <= -12 || deletion.clearing}
            onClick={() => changeMonth(offset - 1)}>‹</button>
          <button className="arrow-button" type="button" aria-label="Следващ месец"
            disabled={offset >= 12 || deletion.clearing}
            onClick={() => changeMonth(offset + 1)}>›</button>
        </div>
      </div>
      <CalendarGrid calendar={calendar} tasksByDay={tasks.byDay} />
      <div className="calendar-footer">
        <span><i /> Днешен ден</span><span><i /> Има задачи</span>
      </div>
      {offset < 0 && (
        <button className="clear-month-button" type="button" onClick={deletion.remove}
          disabled={deletion.clearing || saving || tasks.loading}>
          {deletion.clearing ? 'Изтриване на задачите...' : 'Изтрий всички задачи за месеца'}
        </button>
      )}
    </section>
  );
}
