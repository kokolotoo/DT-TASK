export async function deleteTaskBatches(taskRefs, createBatch, onBatchCommitted) {
  for (let start = 0; start < taskRefs.length; start += 500) {
    const refs = taskRefs.slice(start, start + 500);
    const batch = createBatch();
    refs.forEach((ref) => batch.delete(ref));
    await batch.commit();
    onBatchCommitted(refs.length);
  }
}
