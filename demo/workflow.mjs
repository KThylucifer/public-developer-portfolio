import { randomUUID } from 'node:crypto';
export function createRequest(title) {
  if (typeof title !== 'string' || !title.trim() || title.trim().length > 160) throw new Error('Title must contain 1–160 characters');
  return { id: randomUUID(), title: title.trim(), status: 'pending' };
}
export function decide(record, decision) {
  if (record.status !== 'pending') throw new Error('Request has already been decided');
  if (!['approved', 'rejected'].includes(decision)) throw new Error('Invalid decision');
  return { ...record, status: decision };
}
