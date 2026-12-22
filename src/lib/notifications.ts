import 'server-only';
export async function notifyInquiry(reference: string) {
  const {RESEND_API_KEY, NOTIFICATION_FROM, NOTIFICATION_TO} = process.env;
  if (!RESEND_API_KEY || !NOTIFICATION_FROM || !NOTIFICATION_TO) return;
  const response = await fetch('https://api.resend.com/emails', {
    method:'POST',
    headers: {Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type':'application/json'},
    body: JSON.stringify({from:NOTIFICATION_FROM, to:[NOTIFICATION_TO], subject:'New ElectroDeem inquiry', text:`A new inquiry was received. Reference: ${reference}`})
  });
  if (!response.ok) throw new Error('Notification delivery failed');
}
