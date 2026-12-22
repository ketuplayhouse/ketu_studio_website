# ketuplayhouse.com

Sitio del estudio KeTu Playhouse, hecho con [Astro](https://astro.build). Es estático: no hay servidor, solo archivos HTML, CSS e imágenes.

## Trabajar en local

```sh
npm install
npm run dev       # http://localhost:4321 con recarga automática
npm run build     # revisa el código, genera la web en dist/ y comprueba los enlaces internos
npm run preview   # sirve dist/ para revisarla
npm run format    # ordena el CSS (una propiedad por línea)
```

## Dónde se cambia cada cosa

| Quiero cambiar… | Archivo |
| --- | --- |
| Los juegos del carrusel (orden, color de brillo, textos, botones, tráiler) | `src/lib/games.ts` |
| La posición de las tarjetas del carrusel | `src/lib/carousel.ts` |
| Las noticias | `src/lib/news.ts` |
| Textos del menú, del estudio, correos y redes | `src/lib/i18n.ts` |
| Política de privacidad y términos | `src/content/legal/*.html` y `meta.json` |
| Estilos | `src/styles/global.css` |
| Menú, sonidos, logros, opciones | `src/scripts/site.ts` |
| Imágenes y vídeos | `public/img/` |

El español vive en la raíz (`/`) y el inglés en `/en/`. Las direcciones antiguas se conservan: `privacy-policy.html`, `terms-of-service.html`, `about.html` y `app-ads.txt`.

## Publicación

Cada push a `main` compila y publica la web con GitHub Actions (`.github/workflows/deploy.yml`). En el repositorio, **Settings → Pages → Build and deployment → Source** tiene que estar en **GitHub Actions**. El dominio sale de `public/CNAME`.
