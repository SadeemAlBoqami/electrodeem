import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
export default async function Root() {
  const preferred = (await cookies()).get('electrodeem-language')?.value;
  redirect(preferred === 'ar' ? '/ar' : '/en');
}
