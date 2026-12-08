import { links, type Lang } from './i18n';

type T = Record<Lang, string>;

export interface GameAction {
  kind: 'store' | 'trailer' | 'link';
  href?: string;
  label: T;
  primary?: boolean;
}

export interface Game {
  id: string;
  title: T;
  /** Glow and stage tint while the game is selected. */
  color: string;
  status: T;
  summary: T;
  image: { src: string; alt: T; width: number; height: number };
  /** Set while the art is not a real capture of the game. */
  placeholder?: boolean;
  /** YouTube video ID: the trailer plays in an embed (youtube-nocookie) loaded only when opened. */
  trailer?: { youtube: string; poster: string };
  actions: GameAction[];
}

/**
 * Games shown in the home carousel, in order.
 * To add a game: put its capture in public/img/ and add an entry here.
 */
export const games: Game[] = [
  {
    id: 'keyboard-escape',
    title: { es: 'Keyboard Escape: Speed Up', en: 'Keyboard Escape: Speed Up' },
    color: '#d99ef2',
    status: { es: 'Disponible', en: 'Out now' },
    summary: {
      es: 'Cada segundo ganas velocidad. Corre por un teclado gigante, mejora tus zapatillas y llega más lejos en cada partida.',
      en: 'Every second you get faster. Run across a giant keyboard, upgrade your sneakers and go further every run.',
    },
    image: {
      src: '/img/ke.webp', width: 1200, height: 636,
      alt: {
        es: 'Keyboard Escape: el personaje corre sobre un teclado gigante entre bastones de caramelo',
        en: 'Keyboard Escape: the character runs across a giant keyboard between candy canes',
      },
    },
    trailer: { youtube: '5XQYpU8MBPI', poster: '/img/ke-poster.webp' },
    actions: [
      { kind: 'store', href: links.keyboardEscape, primary: true, label: { es: 'Descargar gratis en Google Play', en: 'Get it free on Google Play' } },
      { kind: 'trailer', label: { es: 'Ver tráiler', en: 'Watch trailer' } },
    ],
  },
  {
    id: 'dont-splash',
    title: { es: 'Bedtime Stories: Don’t Splash', en: 'Bedtime Stories: Don’t Splash' },
    color: '#1e3f9a',
    status: { es: 'Próximamente', en: 'Coming soon' },
    summary: {
      es: 'Si salpicas, algo en el agua te oye. Cruza diez puertas sin hacer ruido.',
      en: 'If you splash, something in the water hears you. Cross ten doors without making a sound.',
    },
    image: {
      src: '/img/ds.webp', width: 1400, height: 623,
      alt: {
        es: 'Bedtime Stories: Don’t Splash: un tiburón gigante sale del agua detrás de la protagonista',
        en: 'Bedtime Stories: Don’t Splash: a giant shark rises from the water behind the main character',
      },
    },
    actions: [
      { kind: 'link', href: links.discord, primary: true, label: { es: 'Únete a la prueba cerrada', en: 'Join the closed test' } },
    ],
  },
  {
    id: 'ego-ball',
    title: { es: 'EGO BALL', en: 'EGO BALL' },
    color: '#18c8ff',
    status: { es: 'En desarrollo', en: 'In development' },
    summary: {
      es: 'Arena multijugador: devuelve la bola a espadazos y colecciona nuevas espadas.',
      en: 'Multiplayer arena: hit the ball back with your sword and collect new ones.',
    },
    image: {
      src: '/img/eb.webp', width: 1200, height: 896,
      alt: {
        es: 'EGO BALL: un personaje con sudadera negra se agacha con dos espadas azules entre llamas',
        en: 'EGO BALL: a character in a black hoodie crouches with two blue swords among flames',
      },
    },
    actions: [
      { kind: 'link', href: links.discord, primary: true, label: { es: 'Sigue el desarrollo en Discord', en: 'Follow development on Discord' } },
    ],
  },
];
