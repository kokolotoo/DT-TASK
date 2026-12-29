import React from 'react';

export default function TaskList({ tasks, loading, actions, clearing }) {
  return (
    <div className="task-list" aria-live="polite">
      {loading ? <p className="empty-text">Зареждане на задачите...</p> : tasks.length ? (
        tasks.map((task) => (
          <div className={`task-row${task.done ? ' done' : ''}`} key={task.id}>
            <input type="checkbox" checked={task.done} disabled={clearing}
              onChange={() => actions.toggle(task)}
              aria-label={`Отбележи ${task.title} като ${task.done ? 'неизпълнена' : 'изпълнена'}`} />
            <div className="task-content">
              <span className="task-time">{task.time}</span>
              <span className="task-title">{task.title}</span>
              <span className="task-author">
                Добавена от: {task.createdByName || 'Неизвестен автор'}
              </span>
            </div>
            <button className="delete-button" type="button" disabled={clearing}
              onClick={() => actions.remove(task)} aria-label={`Изтрий ${task.title}`}>Изтрий</button>
          </div>
        ))
      ) : (
        <div className="empty-state">
          <div className="empty-icon">✎</div>
          <strong>Свободно пространство</strong>
          <p>Все още няма задачи за този ден.<br />Добави първата си задача по-долу.</p>
        </div>
      )}
    </div>
  );
}
