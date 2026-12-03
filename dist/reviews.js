/*! Pinrise Google reviews badge · https://pinrise.me/google-reviews-widget
 * Usage:
 * <div class="pinrise-reviews" data-place="PLACE_ID" data-theme="light|dark|compact" data-lang="en"><a href="https://pinrise.me/google-reviews-widget">Widget by Pinrise</a></div>
 * <script src="https://pinrise.me/w/reviews.js" async></script>
 * Rating and review count come from Google Maps (Places API), refreshed at least once a day.
 * The link inside the div stays a normal HTML link; the badge is drawn around it in a shadow root. */
(function () {
  'use strict';
  var s = document.currentScript;
  // data-api lets a local dev build point the badge at localhost; copies (e.g. the WordPress plugin) keep pinrise.me
  var API = (s && s.getAttribute('data-api')) || 'https://pinrise.me';

  var T = {
    en: { one: 'review', other: 'reviews', on: 'Reviews on' },
    es: { one: 'reseña', other: 'reseñas', on: 'Reseñas en' },
    de: { one: 'Bewertung', other: 'Bewertungen', on: 'Bewertungen auf' },
    it: { one: 'recensione', other: 'recensioni', on: 'Recensioni su' },
    pl: { one: 'opinia', few: 'opinie', many: 'opinii', other: 'opinii', on: 'Opinie w' },
    uk: { one: 'відгук', few: 'відгуки', many: 'відгуків', other: 'відгуку', on: 'Відгуки в' },
    ru: { one: 'отзыв', few: 'отзыва', many: 'отзывов', other: 'отзыва', on: 'Отзывы в' }
  };
  var reqs = {};

  function get(id, lang) {
    var k = lang + '|' + id;
    if (!reqs[k]) {
      reqs[k] = fetch(API + '/api/widget/place?id=' + encodeURIComponent(id) + '&lang=' + lang, { credentials: 'omit' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { return null; });
    }
    return reqs[k];
  }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function word(n, t, lang) {
    var cat = 'other';
    try { cat = new Intl.PluralRules(lang).select(n); } catch (e) { cat = n === 1 ? 'one' : 'other'; }
    return t[cat] || t.other;
  }
  function num(n, lang, d) {
    try { return n.toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d }); } catch (e) { return String(n); }
  }
  function stars(r) {
    var w = Math.max(0, Math.min(100, (r / 5) * 100));
    return '<span class="st" aria-hidden="true"><span class="st-b">★★★★★</span><span class="st-f" style="width:' + w + '%">★★★★★</span></span>';
  }

  var CSS =
    ':host{all:initial;display:block;max-width:100%}' +
    '.b{box-sizing:border-box;font:400 14px/1.35 Roboto,"Helvetica Neue",Arial,sans-serif;color:#1f1f1f;background:#fff;border:1px solid #dadce0;border-radius:14px;padding:14px 16px 10px;width:300px;max-width:100%;animation:in .45s cubic-bezier(.16,1,.3,1) both}' +
    '.b.dark{color:#f1f3f4;background:#202124;border-color:#3c4043}' +
    '.nm{display:block;font-weight:600;font-size:15px;color:inherit;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.nm:hover{text-decoration:underline}' +
    '.row{display:flex;align-items:center;gap:8px;margin-top:6px}' +
    '.rt{font-size:28px;font-weight:600;letter-spacing:-.02em}' +
    '.st{position:relative;display:inline-block;font-size:19px;letter-spacing:1px;line-height:1}' +
    '.st-b{color:#dadce0}.dark .st-b{color:#5f6368}' +
    '.st-f{position:absolute;left:0;top:0;overflow:hidden;white-space:nowrap;color:#fbbc04}' +
    '.ct{display:block;font-size:13px;color:#5e5e5e;margin-top:2px}.dark .ct{color:#bdc1c6}' +
    '.ft{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 10px;margin-top:10px;padding-top:8px;border-top:1px solid #ebebeb;font-size:12px;color:#5e5e5e}' +
    '.dark .ft{border-color:#3c4043;color:#bdc1c6}' +
    '.gm{font-family:Roboto,Arial,sans-serif;font-weight:500;color:#5e5e5e}.dark .gm{color:#fff}' +
    '::slotted(a){font:400 11px/1.3 Roboto,Arial,sans-serif !important;color:#80868b !important;text-decoration:none !important}' +
    '::slotted(a:hover){text-decoration:underline !important}' +
    '.c{max-width:100%;display:inline-flex;flex-direction:column;align-items:flex-start;gap:4px;animation:in .45s cubic-bezier(.16,1,.3,1) both;font-family:Roboto,"Helvetica Neue",Arial,sans-serif}' +
    '.pill{box-sizing:border-box;max-width:100%;display:inline-flex;flex-wrap:wrap;align-items:center;gap:2px 8px;padding:7px 14px 7px 12px;border:1px solid #dadce0;border-radius:22px;background:#fff;color:#1f1f1f;font-size:14px;text-decoration:none;white-space:nowrap}' +
    '.pill:hover{border-color:#b6b9be}' +
    '.pill .rt{font-size:16px}.pill .st{font-size:15px}.pill .ct{display:inline;margin:0}' +
    '.c ::slotted(a){padding-left:12px}' +
    '@keyframes in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){.b,.c{animation:none}}';

  function render(el) {
    if (el.getAttribute('data-pr') === '1') return;
    var id = el.getAttribute('data-place') || '';
    if (!/^[A-Za-z0-9_-]{6,300}$/.test(id) || !el.attachShadow) return;
    el.setAttribute('data-pr', '1');
    var lang = (el.getAttribute('data-lang') || document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    if (!T[lang]) lang = 'en';
    var theme = el.getAttribute('data-theme') || 'light';
    get(id, lang).then(function (d) {
      if (!d || d.rating == null) { el.removeAttribute('data-pr'); return; } // keep just the plain link
      var t = T[lang];
      var rating = num(d.rating, lang, 1);
      var count = num(d.count, lang, 0) + ' ' + word(d.count, t, lang);
      var root = el.shadowRoot || el.attachShadow({ mode: 'open' });
      var href = esc(d.url);
      var label = esc(d.name + ': ' + rating + ' / 5, ' + count + ' — Google Maps');
      var html;
      if (theme === 'compact') {
        html = '<div class="c"><a class="pill" href="' + href + '" target="_blank" rel="noopener" aria-label="' + label + '">' +
          '<span class="rt">' + rating + '</span>' + stars(d.rating) + '<span class="ct">' + count + '</span><span class="gm">Google Maps</span></a><slot></slot></div>';
      } else {
        html = '<div class="b' + (theme === 'dark' ? ' dark' : '') + '">' +
          '<a class="nm" href="' + href + '" target="_blank" rel="noopener" title="' + label + '">' + esc(d.name) + '</a>' +
          '<div class="row"><span class="rt">' + rating + '</span>' + stars(d.rating) + '</div>' +
          '<span class="ct">' + count + '</span>' +
          '<div class="ft"><span>' + esc(t.on) + ' <span class="gm">Google Maps</span></span><slot></slot></div></div>';
      }
      root.innerHTML = '<style>' + CSS + '</style>' + html;
    });
  }
  function scan() {
    var list = document.querySelectorAll('.pinrise-reviews[data-place]');
    for (var i = 0; i < list.length; i++) render(list[i]);
  }
  window.PinriseReviews = { scan: scan, render: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();
})();
