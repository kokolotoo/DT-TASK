import { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../config/firebase.js';
import { authorNameFromClaims } from '../utils/taskAuthor.js';

export function useTaskForm(user, selected, setError, message) {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [saving, setSaving] = useState(false);

  function reset() {
    setTitle('');
    setTime('');
  }

  async function submit(event) {
    event.preventDefault();
    if (!db || !user || !title.trim() || !time || saving) return;
    setSaving(true);
    setError('');
    try {
      const token = await user.getIdTokenResult();
      await addDoc(collection(db, 'tasks'), {
        date: selected, time, title: title.trim(), done: false, createdAt: Date.now(),
        createdByUid: user.uid, createdByName: authorNameFromClaims(token.claims),
      });
      reset();
      message.success('Задачата е добавена.');
    } catch (error) {
      console.error('Failed to add task:', error);
      setError('Задачата не беше добавена. Провери връзката и опитай отново.');
    } finally {
      setSaving(false);
    }
  }

  return { title, setTitle, time, setTime, saving, reset, submit };
}
