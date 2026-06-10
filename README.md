# ANFIB.IA — revista digital

Revista digital de una edición, con estética **magazine moderno con color**:
tipografía de carácter (Bricolage Grotesque + Hanken Grotesk), grilla
asimétrica, bloques de color eléctricos (verde ácido + cobalto + coral) sobre
papel hueso, y una entrada animada escalonada. Hecha en HTML / CSS / JS puro,
sin instalar nada.

## Cómo abrirla

Doble clic en **`index.html`**. Listo. No necesita servidor. Las tipografías se
cargan desde Google Fonts (necesita internet para verlas con su look pleno; sin
conexión caen a fuentes del sistema y se ve igual de ordenada). Funciona en
cualquier navegador moderno.

> Para una demo en vivo: abrí `index.html`, mostrá la portada, hacé clic en la
> nota destacada y en las cortas, y volvé con "← Volver a la portada".

## Mapa de archivos

```
Revista/
├── index.html              ← Portada (título gigante + destacada + 4 cortas)
├── notas/
│   ├── nota-destacada.html ← El cansancio de mirar (nota principal)
│   ├── nota-01.html        ← La voz prestada
│   ├── nota-02.html        ← Enseñar lo que no termino de entender
│   ├── nota-03.html        ← Archivos que nunca voy a leer
│   └── nota-04.html        ← Las palabras que ya no pesan
│   └── *.md                ← Los textos originales en Markdown
├── css/
│   ├── tokens.css          ← EL ADN: colores, fuentes, tamaños. Tocá ESTO primero.
│   ├── base.css            ← Estilos comunes (header, footer, grilla)
│   ├── portada.css         ← Maquetado de la portada
│   ├── nota.css            ← Maquetado de las notas
│   └── efectos.css         ← Revelado al hacer scroll (opcional)
├── js/
│   ├── main.js             ← Año automático y navegación
│   └── efectos.js          ← Revelado al hacer scroll (opcional)
└── assets/img/             ← Acá van las fotos (ver LEEME.txt adentro)
```

## Dónde reemplazar los textos

Todo el texto editable está marcado de dos formas para que no falle:

1. Un **comentario en mayúsculas** justo arriba, ej. `<!-- TITULAR: reemplazable -->`.
2. La clase **`is-placeholder`** en el bloque (no afecta el diseño; es sólo una
   marca). Cuando pongas el texto real, podés borrar esa clase.

### Portada — `index.html`
- Edición y fecha del mástil (`mastil__edicion`)
- Título de la revista (`mastil__titulo`)
- Lema de marca (`mastil__lema`)
- **Nota destacada**: titular, bajada, firma e imagen.
- **4 notas cortas**: categoría, titular y bajada de cada una.

### Notas — `notas/*.html`
Cada nota tiene: categoría/fecha/lectura, **titular**, **bajada**, **firma**,
**imagen** y el **cuerpo** (los `<p>` dentro de `.nota__texto`).

Dentro del cuerpo podés usar:
- `<span class="destacado">frase</span>` → resalta en verde ácido.
- `<h2 class="nota__ladillo">subtítulo</h2>` → un subtítulo para cortar.
- `<blockquote class="nota__cita">…</blockquote>` → una cita grande.

## Cambiar el look sin tocar el diseño

Abrí **`css/tokens.css`**. Todo cuelga de ahí:

- **Colores**: los tres acentos son `--lima` (`#c4f441`), `--cobalto`
  (`#2b3ff0`) y `--coral` (`#ff5630`), más `--tinta` y `--papel`. Cambiá
  cualquiera y se reviste toda la revista. (Si tocás un acento, revisá el
  contraste del texto que va encima.)
- **Fuentes**: Bricolage Grotesque (titulares) y Hanken Grotesk (cuerpo), desde
  Google Fonts vía `@import` en `tokens.css`. Para cambiarlas, editá ese
  `@import` y las variables `--fuente-display` / `--fuente-texto`.
- **Animaciones**: la entrada escalonada vive en `css/portada.css`; el revelado
  al scroll, en `css/efectos.css` + `js/efectos.js`. Si no querés movimiento,
  borrá esos archivos: la revista sigue funcionando (sin JS, nada se oculta).

## Imágenes

Por ahora cada foto es un bloque de color con un número/etiqueta. Para poner
fotos reales, leé `assets/img/LEEME.txt`.

## Accesibilidad

- Navegable por teclado, con foco visible.
- Respeta `prefers-reduced-motion`: si el sistema pide menos movimiento, los
  bloques aparecen sin desplazamiento.
- Si el JavaScript no carga, la revista se ve y se lee igual (mejora progresiva).
