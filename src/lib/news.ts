import type { Lang } from './i18n';
import { games } from './games';

type T = Record<Lang, string>;

export interface NewsItem {
  /** ISO date, or null while it has no date yet. */
  date: string | null;
  tag: T;
  /** Picture beside the text on wide screens: the game's capture. Without a game, the studio logo. */
  game?: string;
  title: T;
  body: T;
}

/** Newest first. */
export const news: NewsItem[] = [
  {
    date: '2026-12-08',
    tag: { es: 'Don’t Splash', en: 'Don’t Splash' },
    game: 'dont-splash',
    title: { es: 'Prueba cerrada de Bedtime Stories: Don’t Splash', en: 'Closed test for Bedtime Stories: Don’t Splash' },
    body: {
      es: 'Diez puertas, diez criaturas y una regla: no salpicar. Apúntate en nuestro Discord para jugarlo antes de que salga en Google Play.',
      en: 'Ten doors, ten creatures and one rule: don’t splash. Sign up on our Discord to play it before it reaches Google Play.',
    },
  },
  {
    date: '2026-07-27',
    tag: { es: 'EGO BALL', en: 'EGO BALL' },
    game: 'ego-ball',
    title: { es: 'EGO BALL entra en desarrollo', en: 'EGO BALL enters development' },
    body: {
      es: 'Empezamos el prototipo en Unity de nuestra arena multijugador.',
      en: 'We started the Unity prototype of our multiplayer arena.',
    },
  },
  {
    date: '2026-06-30',
    tag: { es: 'Keyboard Escape', en: 'Keyboard Escape' },
    game: 'keyboard-escape',
    title: { es: 'Keyboard Escape: Speed Up ya está en Google Play', en: 'Keyboard Escape: Speed Up is out on Google Play' },
    body: { es: 'Ya puedes descargarlo gratis en Android.', en: 'Download it free on Android.' },
  },
  {
    date: '2026-06-16',
    tag: { es: 'Estudio', en: 'Studio' },
    title: { es: 'Abrimos nuestro servidor de Discord', en: 'Our Discord server is open' },
    body: {
      es: 'Avances, pruebas y novedades, antes que en ningún otro lugar.',
      en: 'Progress, tests and news, before anywhere else.',
    },
  },
];

export function newsImage(item: NewsItem) {
  return games.find((g) => g.id === item.game)?.image ?? { src: '/img/logo.webp', width: 720, height: 462 };
}

export function formatDate(iso: string | null, lang: Lang): string {
  if (!iso) return lang === 'es' ? 'Pronto' : 'Soon';
  const [y, m, d] = iso.split('-').map(Number);
  const months = lang === 'es'
    ? ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return lang === 'es' ? `${d} ${months[m - 1]} ${y}` : `${months[m - 1]} ${d}, ${y}`;
}
