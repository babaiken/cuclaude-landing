// Builds the per-language static pages (/, /de/, /by/, /pl/) from the single
// English master template, tools/template.html. Translation strings live in
// tools/i18n.data.js (moved verbatim out of the old client-side i18n engine
// that used to run inline in index.html).
//
// tools/template.html is the ONLY hand-maintained copy of the page; index.html
// at the repo root is a pure build artifact (the "EN build") produced by the
// exact same head/asset/switcher/JSON-LD passes as de/by/pl, so a bad run can
// never destroy the master — just re-run the build from template.html.
//
// This script does string-level surgery rather than a full-document DOM
// re-serialization, so parts of the page we aren't asked to touch stay
// byte-identical — a full cheerio round-trip on the whole document normalizes
// things like <!DOCTYPE>/void elements/boolean attributes, which would show
// up as noise in every diff.
//
// cheerio IS used, but only on the six repeating "card list" containers
// (services/methods/steps/edge/stats/coverage): those fragments contain no
// void elements or bare boolean attributes, so a fragment-level round-trip
// through cheerio is byte-identical when nothing changed, and safe to run
// per-language for the field substitutions (num/tag/title/desc/value/label).
//
// Fail-loud: every substitution pass (scalars, placeholders, list rows/
// fields) counts its own matches and throws immediately, naming the exact
// key/row/field, if anything applied zero times. A silent no-op is exactly
// how a previous build shipped an English "German" page at 146/146 green.
//
// Idempotency: re-running the script reads the same template.html and i18n
// data every time, so output is deterministic; writeIfChanged() below also
// skips the actual file write when content is byte-identical to what's
// already on disk.
'use strict';

const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const { I18N, META, HTML_LANG } = require('./i18n.data.js');

const DOMAIN = 'https://cuclau.de';
const LANGS = ['en', 'de', 'by', 'pl']; // 'by' = Belarusian; URL dir stays /by/, hreflang tag is 'be'
const URL_PATH = { en: '/', de: '/de/', by: '/by/', pl: '/pl/' };
const OG_LOCALE = { en: 'en_US', de: 'de_DE', by: 'be_BY', pl: 'pl_PL' };
const HREFLANG_TAG = { en: 'en', de: 'de', by: 'be', pl: 'pl' };
// Output paths are relative to the repo root (one level up from tools/).
const OUTPUT_FILE = { en: '../index.html', de: '../de/index.html', by: '../by/index.html', pl: '../pl/index.html' };

const TEMPLATE_PATH = path.join(__dirname, 'template.html');

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(s) {
  return escapeHtml(s).replace(/"/g, '&quot;');
}
function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ---- generic tag-depth extractor ------------------------------------------
// Given the index of the '<' that opens an element, returns the full outer
// HTML of that element by counting nested opens/closes.
var VOID_ELEMENTS = {
  area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1,
  link: 1, meta: 1, param: 1, source: 1, track: 1, wbr: 1
};

function extractElement(html, startIdx) {
  var tagEnd = html.indexOf('>', startIdx);
  var depth = 1;
  var i = tagEnd + 1;
  while (depth > 0) {
    var lt = html.indexOf('<', i);
    if (lt === -1) throw new Error('extractElement: unbalanced markup from ' + startIdx);
    var isClose = html[lt + 1] === '/';
    var gt = html.indexOf('>', lt);
    if (gt === -1) throw new Error('extractElement: unterminated tag from ' + lt);
    var selfClose = html[gt - 1] === '/';
    var nameMatch = /^<\/?([a-zA-Z][a-zA-Z0-9]*)/.exec(html.slice(lt, gt + 1));
    var isVoid = nameMatch ? VOID_ELEMENTS[nameMatch[1].toLowerCase()] === 1 : false;
    if (isClose) depth--;
    else if (!selfClose && !isVoid) depth++;
    i = gt + 1;
  }
  return html.slice(startIdx, i);
}

// ---- data-i18n-list containers --------------------------------------------
const LIST_CONTAINERS = ['services', 'methods', 'steps', 'edge', 'stats', 'team', 'coverage'];

function applyListFragment(fragment, rows, listName, lang) {
  var $ = cheerio.load(fragment, { decodeEntities: false });
  // cheerio auto-wraps a fragment in <html><head></head><body>...; select the
  // container by its own identifying attribute rather than $.root(), which
  // would hand back that synthetic <html> wrapper instead of our element.
  var container = $('[data-i18n-list]').first();
  var cards = container.children().filter(function () {
    return !$(this).hasClass('corner');
  });
  if (cards.length < rows.length) {
    throw new Error('applyLists: "' + listName + '" (lang=' + lang + ') has ' + cards.length +
      ' card(s) in the markup but ' + rows.length + ' data row(s) — cannot align them');
  }
  cards.each(function (i, cardEl) {
    if (i >= rows.length) return;
    var row = rows[i];
    var card = $(cardEl);
    Object.keys(row).forEach(function (field) {
      if (field === 'alt') {
        var img = card.find('img').first();
        if (!img.length) {
          throw new Error('applyLists: "' + listName + '[' + i + '].alt" (lang=' + lang +
            ') — no <img> found inside card ' + i);
        }
        img.attr('alt', row.alt);
        return;
      }
      var target = card.find('.' + field).first();
      if (!target.length) {
        throw new Error('applyLists: "' + listName + '[' + i + '].' + field + '" (lang=' + lang +
          ') — no ".' + field + '" element found inside card ' + i);
      }
      target.text(row[field]);
    });
  });
  return $.html(container);
}

function applyLists(html, lang) {
  var L = I18N[lang];
  LIST_CONTAINERS.forEach(function (name) {
    var marker = 'data-i18n-list="' + name + '"';
    var markerIdx = html.indexOf(marker);
    if (markerIdx === -1) throw new Error('marker not found: ' + marker);
    var startIdx = html.lastIndexOf('<', markerIdx);
    var oldFragment = extractElement(html, startIdx);
    var newFragment = applyListFragment(oldFragment, L[name], name, lang);
    html = html.split(oldFragment).join(newFragment);
  });
  return html;
}

// ---- scalar [data-i18n] leaves ---------------------------------------------
// Match the WHOLE opening tag that carries data-i18n="key", wherever that
// attribute sits among the tag's other attributes (order-independent), then
// the text up to the matching close of the SAME tag name. Global + counted:
// every key must land at least once, or the build fails loudly naming it.
var PLACEHOLDER_KEYS = ['namePh', 'emailPh', 'msgPh'];
var SCALAR_KEYS = Object.keys(I18N.en).filter(function (k) {
  return typeof I18N.en[k] === 'string' && PLACEHOLDER_KEYS.indexOf(k) === -1;
});

function applyScalars(html, lang) {
  var L = I18N[lang];
  SCALAR_KEYS.forEach(function (key) {
    if (typeof L[key] !== 'string') return;
    var value = escapeHtml(L[key]);
    var re = new RegExp(
      '<([a-zA-Z][a-zA-Z0-9]*)\\b([^>]*\\bdata-i18n="' + escapeRegExp(key) + '"[^>]*)>([^<]*)<\\/\\1>',
      'g'
    );
    var count = 0;
    html = html.replace(re, function (m, tag, attrs) {
      count++;
      return '<' + tag + attrs + '>' + value + '</' + tag + '>';
    });
    if (count === 0) throw new Error('applyScalars: data-i18n="' + key + '" (lang=' + lang + ') matched 0 elements');
  });
  return html;
}

// ---- [data-i18n-placeholder] attributes ------------------------------------
function applyPlaceholders(html, lang) {
  var L = I18N[lang];
  PLACEHOLDER_KEYS.forEach(function (key) {
    if (typeof L[key] !== 'string') return;
    var value = escapeAttr(L[key]);
    var re = new RegExp(
      '<([a-zA-Z][a-zA-Z0-9]*)\\b[^>]*\\bdata-i18n-placeholder="' + escapeRegExp(key) + '"[^>]*>',
      'g'
    );
    var count = 0;
    html = html.replace(re, function (tagMatch) {
      if (!/placeholder="[^"]*"/.test(tagMatch)) {
        throw new Error('applyPlaceholders: tag with data-i18n-placeholder="' + key + '" has no placeholder attr');
      }
      count++;
      return tagMatch.replace(/placeholder="[^"]*"/, 'placeholder="' + value + '"');
    });
    if (count === 0) throw new Error('applyPlaceholders: data-i18n-placeholder="' + key + '" (lang=' + lang + ') matched 0 elements');
  });
  return html;
}

// ---- <head>: title/meta, canonical, og:url, og:locale(+alternates),
// hreflang cluster, <html lang> ---------------------------------------------
function applyHead(html, lang) {
  // og:locale + og:locale:alternate — re-anchored on the locale tags
  // themselves (not the og:site_name..og:title window), so any unrelated tag
  // that ever lands between site_name and title survives untouched.
  var ownLocale = OG_LOCALE[lang];
  var altLocales = LANGS.filter(function (l) { return l !== lang; }).map(function (l) { return OG_LOCALE[l]; });
  var localeBlock = '<meta property="og:locale" content="' + ownLocale + '">\n' +
    altLocales.map(function (loc) { return '<meta property="og:locale:alternate" content="' + loc + '">'; }).join('\n') +
    '\n';
  var localeRe = /<meta property="og:locale" content="[^"]*">\n(?:<meta property="og:locale:alternate" content="[^"]*">\n?)*/;
  if (!localeRe.test(html)) throw new Error('applyHead: og:locale block not found');
  html = html.replace(localeRe, localeBlock);

  // canonical + og:url
  var ownUrl = DOMAIN + URL_PATH[lang];
  html = html.replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + ownUrl + '">');
  html = html.replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + ownUrl + '">');

  // hreflang cluster — strip any existing set, then insert a fresh one right
  // after canonical. Identical on every page, including EN. Each anchor also
  // carries its own hreflang so the link doubles as a language hint.
  html = html.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">\n?/g, '');
  var hreflangLines = LANGS.map(function (l) {
    return '<link rel="alternate" hreflang="' + HREFLANG_TAG[l] + '" href="' + DOMAIN + URL_PATH[l] + '">';
  });
  hreflangLines.push('<link rel="alternate" hreflang="x-default" href="' + DOMAIN + '/">');
  var hreflangBlock = hreflangLines.join('\n') + '\n';
  html = html.replace(/(<link rel="canonical" href="[^"]*">\n)/, function (m, p1) { return p1 + hreflangBlock; });

  // translated title/meta — only when a META entry exists (de/by/pl); the
  // English master's own text stays untouched either way. og:title/
  // og:description feed twitter:title/twitter:description too.
  var m = META[lang];
  if (m) {
    html = html.replace(/<title>[^<]*<\/title>/, '<title>' + escapeHtml(m.title) + '</title>');
    html = html.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + escapeAttr(m.description) + '">');
    html = html.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + escapeAttr(m.ogTitle) + '">');
    html = html.replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + escapeAttr(m.ogDescription) + '">');
    html = html.replace(/<meta property="og:image:alt" content="[^"]*">/, '<meta property="og:image:alt" content="' + escapeAttr(m.ogImageAlt) + '">');
    html = html.replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + escapeAttr(m.ogTitle) + '">');
    html = html.replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + escapeAttr(m.ogDescription) + '">');
  }

  html = html.replace(/<html lang="[^"]*">/, '<html lang="' + HTML_LANG[lang] + '">');

  return html;
}

// ---- relative -> root-absolute asset URLs ----------------------------------
function applyAssetRewrites(html) {
  html = html.replace(/url\(fonts\//g, 'url(/fonts/');
  html = html.replace(/href="fonts\//g, 'href="/fonts/');
  html = html.split('href="favicon.ico"').join('href="/favicon.ico"');
  html = html.split('href="apple-touch-icon.png"').join('href="/apple-touch-icon.png"');
  return html;
}

// ---- language switcher: <button data-lang> -> <a href hreflang> -----------
function applySwitcher(html, lang) {
  return html.replace(
    /<(button|a)[^>]*data-lang="([a-z]{2})"[^>]*>([^<]*)<\/\1>/g,
    function (m, tag, dl, label) {
      var current = dl === lang ? ' aria-current="page"' : '';
      return '<a data-lang="' + dl + '" href="' + URL_PATH[dl] + '" hreflang="' + HREFLANG_TAG[dl] + '"' + current + '>' + label + '</a>';
    }
  );
}

// ---- remove the dead client-side i18n engine ------------------------------
function removeI18nEngine(html) {
  var startIdx = html.indexOf('// ---- i18n ----');
  if (startIdx === -1) return html; // already removed
  var endMarker = '// ---- contact form: no backend';
  var endIdx = html.indexOf(endMarker);
  if (endIdx === -1) throw new Error('contact-form marker not found; refusing to remove i18n block blindly');
  return html.slice(0, startIdx) + html.slice(endIdx);
}

// ---- JSON-LD: translate Service names/descriptions + Organization.slogan
// on non-EN pages only. Everything else in the graph (people, sameAs, ids)
// is language-neutral and stays exactly as authored. -------------------------
function applyJsonLd(html, lang) {
  if (lang === 'en') return html;
  var L = I18N[lang];
  var re = /(<script type="application\/ld\+json">\n)([\s\S]*?)(\n<\/script>)/;
  var m = html.match(re);
  if (!m) throw new Error('applyJsonLd: JSON-LD script block not found');
  var data = JSON.parse(m[2]);
  var graph = data['@graph'] || [];
  var org = graph.filter(function (n) { return n['@type'] === 'Organization'; })[0];
  if (!org) throw new Error('applyJsonLd: Organization node not found');

  org.slogan = L.heroA + L.heroHl + L.heroB;

  var offers = org.hasOfferCatalog && org.hasOfferCatalog.itemListElement;
  if (!offers) throw new Error('applyJsonLd: hasOfferCatalog.itemListElement not found');
  if (offers.length !== L.services.length) {
    throw new Error('applyJsonLd: offer count (' + offers.length + ') != services count (' + L.services.length + ') for lang=' + lang);
  }
  offers.forEach(function (offer, i) {
    offer.itemOffered.name = L.services[i].title;
    offer.itemOffered.description = L.services[i].desc;
  });

  var newJson = JSON.stringify(data, null, 2);
  return html.replace(re, function (full, p1, p2, p3) { return p1 + newJson + p3; });
}

function buildPage(lang, template) {
  var html = template;
  html = applyLists(html, lang);
  html = applyScalars(html, lang);
  html = applyPlaceholders(html, lang);
  html = applyHead(html, lang);
  html = applyAssetRewrites(html);
  html = applySwitcher(html, lang);
  html = removeI18nEngine(html);
  html = applyJsonLd(html, lang);
  return html;
}

function writeIfChanged(outPath, content) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  var existing = null;
  try { existing = fs.readFileSync(outPath, 'utf8'); } catch (e) { /* doesn't exist yet */ }
  if (existing === content) {
    console.log('unchanged ' + path.relative(path.join(__dirname, '..'), outPath));
    return;
  }
  fs.writeFileSync(outPath, content, 'utf8');
  console.log('wrote     ' + path.relative(path.join(__dirname, '..'), outPath));
}

function main() {
  var template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  LANGS.forEach(function (lang) {
    var out = buildPage(lang, template);
    var outPath = path.join(__dirname, OUTPUT_FILE[lang]);
    writeIfChanged(outPath, out);
  });
}

main();
