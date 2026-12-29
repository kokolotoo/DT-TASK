import { useState } from 'react';
import { collection, getDocsFromServer, query, where, writeBatch } from 'firebase/firestore';
import { db } from '../config/firebase.js';
import { dateKey, monthAtOffset } from '../utils/calendar.js';
import { monthFormat } from '../utils/dateFormats.js';
import { deleteTaskBatches } from '../utils/deleteTaskBatches.js';

export function useMonthDeletion(calendar, saving, setError, setNotice, modal) {
  const [clearing, setClearing] = useState(false);
  const { first, last, month } = calendar;

  async function remove() {
    if (!db || clearing || saving || first >= dateKey(monthAtOffset(new Date(), 0))) return;
    setClearing(true);
    setError('');
    setNotice('');
    let deleted = 0;
    try {
      const monthQuery = query(
        collection(db, 'tasks'),
        where('date', '>=', first),
        where('date', '<=', last),
      );
      const snapshot = await getDocsFromServer(monthQuery);
      if (snapshot.empty) {
        setNotice(`Няма задачи за изтриване за ${monthFormat.format(month)}.`);
        return;
      }
      const confirmed = await modal.confirm({
        title: `Изтриване на задачите за ${monthFormat.format(month)}`,
        content: `Да се изтрият ли всички ${snapshot.size} задачи? `
          + 'Това включва изпълнените и неизпълнените задачи на всички потребители. '
          + 'Изтриването е необратимо.',
        okText: 'Изтрий всички',
        cancelText: 'Отказ',
        okButtonProps: { danger: true },
      });
      if (!confirmed) return;
      await deleteTaskBatches(
        snapshot.docs.map((item) => item.ref),
        () => writeBatch(db),
        (count) => { deleted += count; },
      );
      setNotice(`Изтрити са ${deleted} задачи за ${monthFormat.format(month)}.`);
    } catch (error) {
      console.error('Failed to delete month tasks:', error);
      setError(deleted
        ? `Потвърдено е изтриването на ${deleted} задачи, но останалите не са потвърдени. `
          + 'Провери връзката и опитай отново.'
        : 'Не успяхме да потвърдим изтриването на задачите. '
          + 'Провери връзката и опитай отново.');
    } finally {
      setClearing(false);
    }
  }

  return { clearing, remove };
}
