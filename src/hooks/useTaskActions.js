import { deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase.js';

export function useTaskActions(setError, message, modal) {
  async function toggle(task) {
    setError('');
    try {
      await updateDoc(doc(db, 'tasks', task.id), { done: !task.done });
    } catch (error) {
      console.error('Failed to update task:', error);
      setError('Промяната не беше запазена. Провери връзката и опитай отново.');
    }
  }

  async function remove(task) {
    const confirmed = await modal.confirm({
      title: 'Изтриване на задача',
      content: `Сигурни ли сте, че искате да изтриете „${task.title}“?`,
      okText: 'Изтрий',
      cancelText: 'Отказ',
      okButtonProps: { danger: true },
    });
    if (!confirmed) return;
    setError('');
    try {
      await deleteDoc(doc(db, 'tasks', task.id));
      message.success('Задачата е изтрита.');
    } catch (error) {
      console.error('Failed to delete task:', error);
      setError('Задачата не беше изтрита. Провери връзката и опитай отново.');
    }
  }

  return { toggle, remove };
}
