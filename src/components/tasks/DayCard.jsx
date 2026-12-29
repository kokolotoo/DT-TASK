import React from 'react';
import { dayFormat } from '../../utils/dateFormats.js';
import TaskList from './TaskList.jsx';
import TaskForm from './TaskForm.jsx';

export default function DayCard({ calendar, tasks, form, actions, clearing }) {
  const { selected, currentKey } = calendar;
  const dayTasks = [...(tasks.byDay[selected] || [])].sort(
    (a, b) => a.time.localeCompare(b.time) || a.createdAt - b.createdAt,
  );
  const completed = dayTasks.filter((task) => task.done).length;
  const progress = dayTasks.length ? completed / dayTasks.length * 100 : 0;
  return (
    <aside className="day-card">
      <div className="day-heading">
        <div>
          <p className="eyebrow">ДНЕВЕН ПЛАН</p>
          <h2>{dayFormat.format(new Date(`${selected}T12:00:00`))}</h2>
          <p>{selected === currentKey ? 'Днес' : 'Избран ден'} · {dayTasks.length}{' '}
            {dayTasks.length === 1 ? 'задача' : 'задачи'}</p>
        </div>
        <span className="day-icon">✳</span>
      </div>
      <div className="progress-info">
        <span>НАПРЕДЪК</span><span>{completed} / {dayTasks.length}</span>
      </div>
      <div className="progress-track"><div style={{ width: `${progress}%` }} /></div>
      <TaskList tasks={dayTasks} loading={tasks.loading} actions={actions} clearing={clearing} />
      <TaskForm form={form} clearing={clearing} />
    </aside>
  );
}
