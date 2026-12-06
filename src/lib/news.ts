import type { Lang } from './i18n';

type T = Record<Lang, string>;

export interface NewsItem {
  /** ISO date, or null while it has no date yet. */
  date: string | null;
  tag: T;
  title: T;
  body: T;
}

/** Newest first. */
export const news: NewsItem[] = [
  {
    date: null,
    tag: { es: 'Don’t Splash', en: 'Don’t Splash' },
    title: { es: 'Bedtime Stories: Don’t Splash está casi listo', en: 'Bedtime Stories: Don’t Splash is almost ready' },
    body: {
      es: 'Diez puertas, diez criaturas y una regla: no salpicar. Llega a Google Play para mayores de 13 años.',
      en: 'Ten doors, ten creatures and one rule: don’t splash. It arrives on Google Play for ages 13 and up.',
    },
  },
  {
    date: '2026-07-27',
    tag: { es: 'EGO BALL', en: 'EGO BALL' },
    title: { es: 'EGO BALL entra en desarrollo', en: 'EGO BALL enters development' },
    body: {
      es: 'Empezamos el prototipo en Unity de nuestra arena multijugador.',
      en: 'We started the Unity prototype of our multiplayer arena.',
    },
  },
  {
    date: '2026-06-30',
    tag: { es: 'Keyboard Escape', en: 'Keyboard Escape' },
    title: { es: 'Keyboard Escape: Speed Up ya está en Google Play', en: 'Keyboard Escape: Speed Up is out on Google Play' },
    body: { es: 'La versión 0.1.5 ya se puede descargar.', en: 'Version 0.1.5 is ready to download.' },
  },
  {
    date: '2026-06-16',
    tag: { es: 'Estudio', en: 'Studio' },
    title: { es: 'Abrimos nuestro servidor de Discord', en: 'Our Discord server is open' },
    body: {
      es: 'Avances, pruebas y novedades, antes que en ningún otro sitio.',
      en: 'Progress, tests and news, before anywhere else.',
    },
  },
];

export function formatDate(iso: string | null, lang: Lang): string {
  if (!iso) return lang === 'es' ? 'Pronto' : 'Soon';
  const [y, m, d] = iso.split('-').map(Number);
  const months = lang === 'es'
    ? ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return lang === 'es' ? `${d} ${months[m - 1]} ${y}` : `${months[m - 1]} ${d}, ${y}`;
}
