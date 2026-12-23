import type { Language } from '@/lib/content';
import { companyLinkedInUrl } from '@/lib/brand-links';

function LinkedInIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="5" r="2.1"/><path d="M3 9h4v12H3zM10 9h3.8v1.7c.8-1.3 2.1-2 3.9-2 3.3 0 4.3 2.1 4.3 5.4V21h-4v-6.1c0-1.6-.3-2.7-1.9-2.7s-2.1 1.2-2.1 2.7V21h-4z"/>
  </svg>;
}
export function LinkedInLink({lang}: {lang: Language}) {
  const url = process.env.LINKEDIN_URL?.trim() || companyLinkedInUrl;
  const label = lang === 'ar' ? 'لينكدإن' : 'LinkedIn';
  const soon = lang === 'ar' ? 'لينكدإن، قريبًا' : 'LinkedIn, coming soon';
  if (!url) return <span className="linkedin-icon pending" role="img" aria-label={soon} title={soon}><LinkedInIcon/></span>;
  return <a className="linkedin-icon" href={url} aria-label={label} title={label}><LinkedInIcon/></a>;
}
