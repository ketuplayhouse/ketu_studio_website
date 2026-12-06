import { links, type Lang } from './i18n';

type T = Record<Lang, string>;

export interface GameAction {
  kind: 'store' | 'trailer' | 'link' | 'anchor';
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
  image?: { src: string; alt: T; width: number; height: number };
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
      es: 'Cada segundo corres más rápido. Escapa del teclado gigante antes de que te gane.',
      en: 'Every second you run faster. Escape the giant keyboard before it beats you.',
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
      { kind: 'store', href: links.keyboardEscape, primary: true, label: { es: 'Ver en Google Play', en: 'Get it on Google Play' } },
      { kind: 'trailer', label: { es: 'Ver tráiler', en: 'Watch trailer' } },
    ],
  },
  {
    id: 'dont-splash',
    title: { es: 'Bedtime Stories: Don’t Splash', en: 'Bedtime Stories: Don’t Splash' },
    color: '#1e3f9a',
    status: { es: 'Próximamente', en: 'Coming soon' },
    summary: {
      es: 'Si salpicas, algo en el agua te oye. Cruza 10 puertas sin hacer ruido.',
      en: 'If you splash, something in the water hears you. Cross 10 doors without making a sound.',
    },
    image: {
      src: '/img/ds.webp', width: 1400, height: 623,
      alt: {
        es: 'Bedtime Stories: Don’t Splash: un tiburón gigante sale del agua detrás de la protagonista',
        en: 'Bedtime Stories: Don’t Splash: a giant shark rises from the water behind the main character',
      },
    },
    actions: [
      { kind: 'link', href: links.discord, primary: true, label: { es: 'Avisarme en Discord', en: 'Get notified on Discord' } },
    ],
  },
  {
    id: 'ego-ball',
    title: { es: 'EGO BALL', en: 'EGO BALL' },
    color: '#18c8ff',
    status: { es: 'En desarrollo', en: 'In development' },
    summary: {
      es: 'Una arena multijugador: devuelve la bola con espadas coleccionables.',
      en: 'A multiplayer arena: send the ball back with collectible swords.',
    },
    image: {
      src: '/img/eb.webp', width: 1200, height: 896,
      alt: {
        es: 'EGO BALL: un personaje con sudadera negra se agacha con dos espadas azules entre llamas',
        en: 'EGO BALL: a character in a black hoodie crouches with two blue swords among flames',
      },
    },
    actions: [
      { kind: 'link', href: links.discord, primary: true, label: { es: 'Seguir el desarrollo', en: 'Follow development' } },
    ],
  },
  {
    id: 'next',
    title: { es: 'Siguiente juego', en: 'Next game' },
    color: '#f07fb3',
    status: { es: 'Sin anunciar', en: 'Unannounced' },
    summary: {
      es: 'Ya estamos trabajando en él. Lo contaremos primero en Discord.',
      en: 'We are already working on it. We will tell you on Discord first.',
    },
    actions: [
      { kind: 'anchor', href: '#community', label: { es: 'Unirse a la comunidad', en: 'Join the community' } },
    ],
  },
];
