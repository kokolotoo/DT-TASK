import React from 'react';
import { db } from '../../config/firebase.js';

export default function TaskForm({ form, clearing }) {
  return (
    <form className="task-form" onSubmit={form.submit}>
      <label htmlFor="title">НОВА ЗАДАЧА</label>
      <input id="title" value={form.title} onChange={(event) => form.setTitle(event.target.value)}
        placeholder="Какво предстои?" maxLength={160} required disabled={!db || clearing} />
      <div className="form-bottom">
        <div>
          <label htmlFor="time">ЧАС</label>
          <input id="time" type="time" value={form.time}
            onChange={(event) => form.setTime(event.target.value)} required disabled={!db || clearing} />
        </div>
        <button className="add-button" type="submit" disabled={!db || form.saving || clearing}>
          {form.saving ? 'Запазване...' : '+ Добави задача'}
        </button>
      </div>
    </form>
  );
}
