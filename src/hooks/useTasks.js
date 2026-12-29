import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '../config/firebase.js';

export function useTasks(user, first, last, setError) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!db || !user) {
      setItems([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    setItems([]);
    const tasksQuery = query(
      collection(db, 'tasks'),
      where('date', '>=', first),
      where('date', '<=', last),
    );
    return onSnapshot(tasksQuery, (snapshot) => {
      setItems(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
      setLoading(false);
    }, (error) => {
      console.error('Firestore subscription failed:', error);
      setError('Не успяхме да заредим задачите. Провери връзката и настройките на Firebase.');
      setLoading(false);
    });
  }, [first, last, user, setError]);

  const byDay = useMemo(() => {
    const grouped = {};
    for (const task of items) (grouped[task.date] ??= []).push(task);
    return grouped;
  }, [items]);
  return { byDay, loading };
}
