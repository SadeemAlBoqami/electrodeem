import { notFound } from 'next/navigation';
import { isLanguage } from '@/lib/content';
import { Home } from '@/components/home';
export default async function HomePage({params}: {params: Promise<{lang: string}>}) {
  const {lang} = await params;
  if (!isLanguage(lang)) notFound();
  return <Home lang={lang}/>;
}
