
'use server';

import { requireAdmin } from '@/lib/admin-auth';
import { updateRequest } from '@/lib/admin-data';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

const allowedStatuses = [
  'New',
  'Under Review',
  'Awaiting Client',
  'Proposal Sent',
  'Accepted',
  'Declined',
  'Converted to Project',
];

export async function updateRequestAction(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get('id') || '');
  const status = String(formData.get('status') || '');
  const followUp = String(formData.get('followUp') || '') || null;
  const note = String(formData.get('note') || '');

  if (!id || !allowedStatuses.includes(status)) {
    throw new Error('Invalid request data');
  }

  await updateRequest(id, status, followUp, note);

  revalidatePath('/admin');
  revalidatePath('/admin/requests');
  revalidatePath(`/admin/requests/${id}`);

  redirect(`/admin/requests/${id}?saved=1`);
}
