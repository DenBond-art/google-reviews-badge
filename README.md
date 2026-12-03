# Google Reviews Badge

A tiny, dependency-free badge that shows your business's **Google rating and review count** on any website.
About 7 KB of vanilla JavaScript. No jQuery, no cookies, no tracking, no API key.

![Google Reviews Badge: light, dark and compact themes](docs/demo.png)

- **Three themes**: `light`, `dark`, `compact` (pill).
- **7 languages** with correct plural forms: English, Spanish, German, Italian, Polish, Ukrainian, Russian.
- **Shadow DOM**: your site's CSS can't break the badge, and the badge can't break your site.
- **Fast**: loads `async`, one small JSON request per badge (deduplicated), animates only `transform`/`opacity`,
  respects `prefers-reduced-motion`.
- **Accessible**: real links, `aria-label` with the rating and count, readable contrast in both themes.
- **Fails quietly**: if the data can't be loaded, the badge isn't drawn and whatever HTML you put inside the `div` stays as is.
- Rating and count come from Google Maps (Places API) and are refreshed at least once a day.

> **Free generator**: find your business and copy the ready snippet at
> **[pinrise.me/google-reviews-widget](https://pinrise.me/google-reviews-widget)**
> (Spanish: [pinrise.me/es/widget-resenas-google](https://pinrise.me/es/widget-resenas-google)).
> On WordPress? Use the plugin (see [WordPress](#wordpress)).

## Usage

1. Get your Google **Place ID** (the free generator above finds it by business name + city, or use
   [Google's Place ID finder](https://developers.google.com/maps/documentation/places/web-service/place-id)).
2. Paste this where the badge should appear:

```html
<div class="pinrise-reviews" data-place="YOUR_PLACE_ID" data-theme="light" data-lang="en"></div>
<script src="https://pinrise.me/w/reviews.js" async></script>
```

Or self-host the script from this repo:

```html
<div class="pinrise-reviews" data-place="YOUR_PLACE_ID"></div>
<script src="/js/reviews.js" async></script>
```

More examples: [`examples/index.html`](examples/index.html).

### Attributes

| Attribute | Values | Default |
|---|---|---|
| `data-place` | Google Place ID (`ChIJ…`) | required |
| `data-theme` | `light`, `dark`, `compact` | `light` |
| `data-lang` | `en`, `es`, `de`, `it`, `pl`, `uk`, `ru` | page `<html lang>`, then `en` |
| `data-api` (on the `<script>` tag) | base URL of the data endpoint | `https://pinrise.me` |

Several badges on one page are fine; one script tag is enough.

### Optional credit link

Anything you put **inside** the `div` stays a normal HTML link and is shown in the badge footer (and is the fallback if the
badge can't load). It's optional; the badge works with an empty `div`.

```html
<div class="pinrise-reviews" data-place="YOUR_PLACE_ID">
  <a href="https://pinrise.me/google-reviews-widget">Widget by Pinrise</a>
</div>
```

### Single-page apps

The script scans the page once on load. After you add badges dynamically, call:

```js
window.PinriseReviews.scan();          // renders every new .pinrise-reviews[data-place]
window.PinriseReviews.render(element); // renders one element
```

## Data endpoint and self-hosting the data

By default the badge asks `https://pinrise.me/api/widget/place?id=<PLACE_ID>&lang=<lang>`, a free, cached endpoint
run by Pinrise (rate-limited per IP; data is cached for about a day so Google isn't called on every page view).

To use **your own Google Places API key** instead, run any small proxy that returns this JSON and point the script at it
with `data-api`:

```http
GET /api/widget/place?id=ChIJ...&lang=en
200 OK
Content-Type: application/json
Access-Control-Allow-Origin: *

{ "id": "ChIJ...", "name": "Your Business", "rating": 4.8, "count": 127, "url": "https://maps.google.com/?cid=..." }
```

```html
<script src="/js/reviews.js" data-api="https://your-domain.com" async></script>
```

The proxy can call [Place Details (New)](https://developers.google.com/maps/documentation/places/web-service/place-details)
with the field mask `displayName,rating,userRatingCount,googleMapsUri` and cache the result for 24 h.
Keep your API key on the server; never put it in the page.

## WordPress

The same badge is available as a WordPress plugin with a settings page (search your business by name), a shortcode
`[pinrise_reviews]` and a block: **Pinrise Reviews Badge for Google** (slug `pinrise-reviews-badge`), currently in review
on WordPress.org. Once approved: <https://wordpress.org/plugins/pinrise-reviews-badge/>.

## Browser support

All evergreen browsers (Chrome, Edge, Firefox, Safari 13+). Browsers without Shadow DOM simply show the fallback content.

## Privacy

The script sets no cookies and stores nothing. It makes one request per Place ID to the data endpoint
(`credentials: 'omit'`), which sees the visitor's IP like any web request.

## Not affiliated with Google

This project is not affiliated with or endorsed by Google. Google and Google Maps are trademarks of Google LLC.

## About

Made by [Pinrise](https://pinrise.me/?utm_source=github&utm_medium=readme&utm_campaign=reviews-badge), done-for-you local
SEO for Google Maps. More free tools: [pinrise.me/free-tools](https://pinrise.me/free-tools).

License: [MIT](LICENSE).

---

## Español

**Badge de reseñas de Google** para tu web: muestra la puntuación y el número de reseñas de tu negocio en Google Maps.
Unos 7 KB, sin dependencias, sin cookies y sin clave de API. Temas `light`, `dark` y `compact`, 7 idiomas
(usa `data-lang="es"`).

```html
<div class="pinrise-reviews" data-place="TU_PLACE_ID" data-theme="light" data-lang="es"></div>
<script src="https://pinrise.me/w/reviews.js" async></script>
```

¿No sabes tu Place ID? El generador gratuito lo busca por nombre y ciudad y te da el código listo:
**[pinrise.me/es/widget-resenas-google](https://pinrise.me/es/widget-resenas-google)**.
Para WordPress existe el plugin **Pinrise Reviews Badge for Google** (`pinrise-reviews-badge`), en revisión en WordPress.org.
