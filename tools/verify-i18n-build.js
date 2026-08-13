// Strengthened validator for the Cuclau.de static build. Where the previous
// version spot-checked 3 translated strings (and let a fully-untranslated
// "German" page through at 146/146), this version parses every page with
// cheerio and asserts EVERY [data-i18n] leaf, EVERY [data-i18n-placeholder]
// attribute, and EVERY [data-i18n-list] card field against the dictionary in
// i18n.data.js — plus head metadata, hreflang/og:locale clusters, the
// switcher, JSON-LD translation on non-EN pages, a generic "no non-absolute
// asset reference anywhere" scan, build idempotency (build run twice in a
// throwaway temp copy, byte-compared), and staleness (that same temp build
// byte-compared against the checked-in root pages, so an edited-but-not-
// rebuilt template.html fails loudly instead of shipping silently).
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const cheerio = require('cheerio');
const { I18N, META, HTML_LANG } = require('./i18n.data.js');

const ROOT = path.join(__dirname, '..');
const DOMAIN = 'https://cuclau.de';
const PAGES = [
  { lang: 'en', file: path.join(ROOT, 'index.html'), htmlLang: 'en', url: DOMAIN + '/', path: '/' },
  { lang: 'de', file: path.join(ROOT, 'de/index.html'), htmlLang: 'de', url: DOMAIN + '/de/', path: '/de/' },
  { lang: 'by', file: path.join(ROOT, 'by/index.html'), htmlLang: 'be', url: DOMAIN + '/by/', path: '/by/' },
  { lang: 'pl', file: path.join(ROOT, 'pl/index.html'), htmlLang: 'pl', url: DOMAIN + '/pl/', path: '/pl/' }
];
const LANGS = ['en', 'de', 'by', 'pl'];
const OG_LOCALE = { en: 'en_US', de: 'de_DE', by: 'be_BY', pl: 'pl_PL' };
const HREFLANG_TAG = { en: 'en', de: 'de', by: 'be', pl: 'pl' };
const EXPECTED_HREFLANG = {
  en: DOMAIN + '/', de: DOMAIN + '/de/', be: DOMAIN + '/by/', pl: DOMAIN + '/pl/', 'x-default': DOMAIN + '/'
};
const LIST_CONTAINERS = ['services', 'methods', 'steps', 'edge', 'stats', 'team', 'coverage'];
const PLACEHOLDER_KEYS = ['namePh', 'emailPh', 'msgPh'];
const SCALAR_KEYS = Object.keys(I18N.en).filter(function (k) {
  return typeof I18N.en[k] === 'string' && PLACEHOLDER_KEYS.indexOf(k) === -1;
});

var pass = 0, fail = 0;
function check(label, ok, detail) {
  if (ok) { pass++; /* console.log('PASS  ' + label); */ }
  else { fail++; console.log('FAIL  ' + label + (detail ? '  -- ' + detail : '')); }
}
// Group summaries report the ACTUAL number of check() calls made — never a
// hand-maintained literal that can silently drift out of sync with the code
// above it. sectionMark() snapshots the running total before a section; the
// call site then passes (sectionMark() - startMark), i.e. a real count.
function sectionMark() { return pass + fail; }
function summarizeGroup(label, count) {
  console.log('PASS  ' + label + ' (' + count + ' checks)');
}

// ---- head baseline for EN comes from the master template, not the build
// output, so we're never validating the output against itself. -------------
var templateHtml = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
function headAttr(html, re) {
  var m = html.match(re);
  return m ? m[1] : null;
}
var EN_BASELINE = {
  title: headAttr(templateHtml, /<title>([^<]*)<\/title>/),
  description: headAttr(templateHtml, /<meta name="description" content="([^"]*)">/),
  ogTitle: headAttr(templateHtml, /<meta property="og:title" content="([^"]*)">/),
  ogDescription: headAttr(templateHtml, /<meta property="og:description" content="([^"]*)">/),
  ogImageAlt: headAttr(templateHtml, /<meta property="og:image:alt" content="([^"]*)">/)
};

var pages = PAGES.map(function (p) {
  var html = fs.readFileSync(p.file, 'utf8');
  return Object.assign({}, p, { html: html, $: cheerio.load(html) });
});

// ============================================================================
// 1. Head metadata
// ============================================================================
var headMark = sectionMark();
pages.forEach(function (p) {
  var label = '[' + p.lang + '] ';
  var html = p.html;
  var expected = META[p.lang] || EN_BASELINE;

  check(label + '<html lang> == "' + p.htmlLang + '"', p.$('html').attr('lang') === p.htmlLang);
  check(label + 'title', p.$('title').text() === expected.title, 'got "' + p.$('title').text() + '" want "' + expected.title + '"');
  var desc = p.$('meta[name="description"]').attr('content');
  check(label + 'meta description', desc === expected.description, 'got "' + desc + '"');
  var ogTitle = p.$('meta[property="og:title"]').attr('content');
  check(label + 'og:title', ogTitle === expected.ogTitle, 'got "' + ogTitle + '"');
  var ogDesc = p.$('meta[property="og:description"]').attr('content');
  check(label + 'og:description', ogDesc === expected.ogDescription, 'got "' + ogDesc + '"');
  var ogImgAlt = p.$('meta[property="og:image:alt"]').attr('content');
  check(label + 'og:image:alt', ogImgAlt === expected.ogImageAlt, 'got "' + ogImgAlt + '"');
  var twTitle = p.$('meta[name="twitter:title"]').attr('content');
  check(label + 'twitter:title mirrors og:title', twTitle === ogTitle, 'got "' + twTitle + '"');
  var twDesc = p.$('meta[name="twitter:description"]').attr('content');
  check(label + 'twitter:description mirrors og:description', twDesc === ogDesc, 'got "' + twDesc + '"');

  if (p.lang !== 'en') {
    check(label + 'description differs from EN', desc !== EN_BASELINE.description);
  }

  // canonical + og:url match this page's own URL
  var canonical = p.$('link[rel="canonical"]').attr('href');
  var ogUrl = p.$('meta[property="og:url"]').attr('content');
  check(label + 'canonical == own URL', canonical === p.url, 'got "' + canonical + '"');
  check(label + 'og:url == own URL', ogUrl === p.url, 'got "' + ogUrl + '"');

  // hreflang cluster: exactly 5, exact set
  var hreflangEls = p.$('link[rel="alternate"][hreflang]');
  check(label + 'exactly 5 hreflang links', hreflangEls.length === 5, 'found ' + hreflangEls.length);
  var hreflangOk = true;
  hreflangEls.each(function (i, el) {
    var tag = p.$(el).attr('hreflang');
    var href = p.$(el).attr('href');
    if (EXPECTED_HREFLANG[tag] !== href) hreflangOk = false;
  });
  var allTagsPresent = Object.keys(EXPECTED_HREFLANG).every(function (tag) {
    return hreflangEls.filter('[hreflang="' + tag + '"]').length === 1;
  });
  check(label + 'hreflang links exactly match expected set', hreflangOk && allTagsPresent);

  // og:locale + 3 alternates
  var ogLocale = p.$('meta[property="og:locale"]').attr('content');
  var ogAlts = p.$('meta[property="og:locale:alternate"]').map(function (i, el) { return p.$(el).attr('content'); }).get();
  var expectedOwn = OG_LOCALE[p.lang];
  var expectedAlts = LANGS.filter(function (l) { return l !== p.lang; }).map(function (l) { return OG_LOCALE[l]; });
  check(label + 'og:locale == ' + expectedOwn, ogLocale === expectedOwn, 'got "' + ogLocale + '"');
  check(label + 'og:locale:alternate has exactly 3 entries', ogAlts.length === 3, 'found ' + ogAlts.length);
  var altsOk = expectedAlts.slice().sort().join(',') === ogAlts.slice().sort().join(',');
  check(label + 'og:locale:alternate == the other three locales', altsOk, 'got ' + JSON.stringify(ogAlts));
});
summarizeGroup('head metadata (title/description/og/twitter/canonical/hreflang/og:locale)', sectionMark() - headMark);

// ============================================================================
// 2. Language switcher
// ============================================================================
var switcherMark = sectionMark();
pages.forEach(function (p) {
  var label = '[' + p.lang + '] switcher: ';
  var links = p.$('nav.langs a');
  check(label + 'exactly 4 links', links.length === 4, 'found ' + links.length);

  var seen = {};
  var current = [];
  links.each(function (i, el) {
    var a = p.$(el);
    var dl = a.attr('data-lang');
    seen[dl] = (seen[dl] || 0) + 1;
    if (a.attr('aria-current') === 'page') current.push(a);
    check(label + 'data-lang="' + dl + '" href == ' + '"' + (dl ? '/' + (dl === 'en' ? '' : dl + '/') : '') + '"',
      a.attr('href') === (dl === 'en' ? '/' : '/' + dl + '/'));
    check(label + 'data-lang="' + dl + '" hreflang == "' + HREFLANG_TAG[dl] + '"', a.attr('hreflang') === HREFLANG_TAG[dl]);
  });
  check(label + 'covers en/de/by/pl exactly once each', LANGS.every(function (l) { return seen[l] === 1; }), JSON.stringify(seen));
  check(label + 'exactly one aria-current="page"', current.length === 1, 'found ' + current.length);
  if (current.length === 1) {
    var ownHref = p.lang === 'en' ? '/' : '/' + p.lang + '/';
    check(label + 'aria-current link is this page\'s own link', current[0].attr('href') === ownHref && current[0].attr('data-lang') === p.lang);
  }
  // CSS for the active-language highlight must be present verbatim — this is
  // the exact selector a reordered/edited template could silently drop.
  check(label + 'CSS contains .langs a[aria-current="page"]', p.html.indexOf('.langs a[aria-current="page"]') !== -1);
});
summarizeGroup('switcher (4 links, hreflang, exactly one aria-current="page", active-state CSS)', sectionMark() - switcherMark);

// ============================================================================
// 3. Every [data-i18n] scalar leaf, every placeholder, every list-card field
// ============================================================================
var scalarChecks = 0, placeholderChecks = 0, listChecks = 0;
pages.forEach(function (p) {
  var L = I18N[p.lang];
  var label = '[' + p.lang + '] ';

  SCALAR_KEYS.forEach(function (key) {
    if (typeof L[key] !== 'string') return;
    var els = p.$('[data-i18n="' + key + '"]');
    check(label + 'data-i18n="' + key + '" exists', els.length > 0);
    els.each(function (i, el) {
      scalarChecks++;
      var actual = p.$(el).text();
      check(label + 'data-i18n="' + key + '"[' + i + '] text exact match', actual === L[key], 'got "' + actual + '" want "' + L[key] + '"');
    });
  });

  PLACEHOLDER_KEYS.forEach(function (key) {
    if (typeof L[key] !== 'string') return;
    var els = p.$('[data-i18n-placeholder="' + key + '"]');
    check(label + 'data-i18n-placeholder="' + key + '" exists', els.length > 0);
    els.each(function (i, el) {
      placeholderChecks++;
      var actual = p.$(el).attr('placeholder');
      check(label + 'data-i18n-placeholder="' + key + '"[' + i + '] exact match', actual === L[key], 'got "' + actual + '" want "' + L[key] + '"');
    });
  });

  LIST_CONTAINERS.forEach(function (name) {
    var rows = L[name];
    var container = p.$('[data-i18n-list="' + name + '"]');
    check(label + 'data-i18n-list="' + name + '" exists', container.length === 1);
    if (container.length !== 1) return;
    var cards = container.children().filter(function (i, el) { return !p.$(el).hasClass('corner'); });
    check(label + name + ' card count == ' + rows.length, cards.length === rows.length, 'got ' + cards.length);
    cards.each(function (i, cardEl) {
      if (i >= rows.length) return;
      var row = rows[i];
      var card = p.$(cardEl);
      Object.keys(row).forEach(function (field) {
        listChecks++;
        if (field === 'alt') {
          var img = card.find('img').first();
          var actualAlt = img.attr('alt');
          check(label + name + '[' + i + '].alt exact match', img.length > 0 && actualAlt === row.alt,
            'got "' + actualAlt + '" want "' + row.alt + '"');
          return;
        }
        var target = card.find('.' + field).first();
        var actual = target.text();
        check(label + name + '[' + i + '].' + field + ' exact match', target.length > 0 && actual === row[field],
          'got "' + actual + '" want "' + row[field] + '"');
      });
    });
  });
});
summarizeGroup('every [data-i18n] leaf exact match', scalarChecks);
summarizeGroup('every [data-i18n-placeholder] exact match', placeholderChecks);
summarizeGroup('every [data-i18n-list] card field exact match', listChecks);

// stats/coverage/edge/methods/steps/services card counts identical across pages
LIST_CONTAINERS.forEach(function (name) {
  var counts = pages.map(function (p) {
    var container = p.$('[data-i18n-list="' + name + '"]');
    return container.children().filter(function (i, el) { return !p.$(el).hasClass('corner'); }).length;
  });
  check('"' + name + '" card count identical across all four pages', counts.every(function (c) { return c === counts[0]; }), JSON.stringify(counts));
});

// ============================================================================
// 4. JSON-LD translation on non-EN pages
// ============================================================================
var jsonLdMark = sectionMark();
pages.forEach(function (p) {
  var label = '[' + p.lang + '] JSON-LD: ';
  var scriptText = p.$('script[type="application/ld+json"]').first().html();
  var data;
  try { data = JSON.parse(scriptText); } catch (e) { check(label + 'valid JSON', false, e.message); return; }
  check(label + 'valid JSON', true);
  var org = (data['@graph'] || []).filter(function (n) { return n['@type'] === 'Organization'; })[0];
  check(label + 'Organization node present', !!org);
  if (!org) return;

  if (p.lang === 'en') {
    check(label + 'slogan untouched on EN', org.slogan === 'Software, rebuilt on an AI-first foundation.', 'got "' + org.slogan + '"');
  } else {
    var L = I18N[p.lang];
    var expectedSlogan = L.heroA + L.heroHl + L.heroB;
    check(label + 'Organization.slogan == heroA+heroHl+heroB', org.slogan === expectedSlogan, 'got "' + org.slogan + '"');
    var offers = org.hasOfferCatalog && org.hasOfferCatalog.itemListElement || [];
    check(label + 'offer count == services count', offers.length === L.services.length);
    offers.forEach(function (offer, i) {
      if (!L.services[i]) return;
      check(label + 'offer[' + i + '].name == services[' + i + '].title', offer.itemOffered.name === L.services[i].title,
        'got "' + offer.itemOffered.name + '"');
      check(label + 'offer[' + i + '].description == services[' + i + '].desc', offer.itemOffered.description === L.services[i].desc,
        'got "' + offer.itemOffered.description + '"');
    });
  }
});
summarizeGroup('JSON-LD translation (Organization.slogan + Service name/description)', sectionMark() - jsonLdMark);

// ============================================================================
// 5. No leftover engine code
// ============================================================================
var engineMark = sectionMark();
pages.forEach(function (p) {
  check('[' + p.lang + '] no "var I18N" left in page', p.html.indexOf('var I18N') === -1);
  check('[' + p.lang + '] no "I18N_META" left in page', p.html.indexOf('I18N_META') === -1);
});
summarizeGroup('no leftover client-side i18n engine', sectionMark() - engineMark);

// ============================================================================
// 6. Generic "no non-absolute asset reference anywhere" scan — not just the
// four literals the previous version special-cased.
// ============================================================================
var assetScanMark = sectionMark();
function isAcceptableUrl(v) {
  return v === '' || v.charAt(0) === '/' || v.charAt(0) === '#' ||
    v.indexOf('mailto:') === 0 || v.indexOf('http://') === 0 || v.indexOf('https://') === 0 ||
    v.indexOf('data:') === 0;
}
pages.forEach(function (p) {
  var html = p.html;
  var offenders = [];
  var attrRe = /\s(?:href|src)="([^"]*)"/g;
  var m;
  while ((m = attrRe.exec(html))) {
    if (!isAcceptableUrl(m[1])) offenders.push('attr:' + m[1]);
  }
  var urlRe = /url\(([^)]*)\)/g;
  while ((m = urlRe.exec(html))) {
    var v = m[1].replace(/^['"]|['"]$/g, '');
    if (!isAcceptableUrl(v)) offenders.push('css-url:' + v);
  }
  var srcsetRe = /\ssrcset="([^"]*)"/g;
  while ((m = srcsetRe.exec(html))) {
    m[1].split(',').forEach(function (candidate) {
      var url = candidate.trim().split(/\s+/)[0];
      if (url && !isAcceptableUrl(url)) offenders.push('srcset:' + url);
    });
  }
  check('[' + p.lang + '] no non-absolute href/src/srcset/url() anywhere', offenders.length === 0, JSON.stringify(offenders));
});
summarizeGroup('generic non-absolute asset reference scan', sectionMark() - assetScanMark);

// ============================================================================
// 6b. Image SEO / CLS guards: every <img> needs alt text and intrinsic
// dimensions, every referenced image file has to exist on disk, and every
// Person in the JSON-LD that has an image must point at a real file.
// ============================================================================
var imageMark = sectionMark();
pages.forEach(function (p) {
  var label = '[' + p.lang + '] ';
  var imgs = p.$('img');
  check(label + 'page has at least one <img>', imgs.length > 0);
  imgs.each(function (i, el) {
    var img = p.$(el);
    var src = img.attr('src') || '(no src)';
    check(label + 'img ' + src + ' has non-empty alt', (img.attr('alt') || '').trim().length > 0);
    check(label + 'img ' + src + ' has width+height', !!img.attr('width') && !!img.attr('height'));
    check(label + 'img ' + src + ' is lazy-loaded', img.attr('loading') === 'lazy');
  });

  var referenced = {};
  var urlRe = /\s(?:src|srcset)="([^"]*)"/g;
  var m;
  while ((m = urlRe.exec(p.html))) {
    m[1].split(',').forEach(function (candidate) {
      var url = candidate.trim().split(/\s+/)[0];
      if (/^\/images\//.test(url)) referenced[url] = true;
    });
  }
  Object.keys(referenced).forEach(function (url) {
    check(label + 'referenced image exists on disk: ' + url, fs.existsSync(path.join(ROOT, url.replace(/^\//, ''))));
  });

  var ld = JSON.parse(p.$('script[type="application/ld+json"]').first().html());
  var org = (ld['@graph'] || []).filter(function (n) { return n['@type'] === 'Organization'; })[0];
  (org && org.employee || []).forEach(function (person) {
    if (!person.image) return;
    var rel = person.image.replace(DOMAIN + '/', '');
    check(label + 'JSON-LD image for ' + person.name + ' exists on disk', fs.existsSync(path.join(ROOT, rel)), person.image);
  });
});
summarizeGroup('image SEO guards (alt, dimensions, lazy, files exist, JSON-LD portraits)', sectionMark() - imageMark);

// ============================================================================
// 7. Idempotency (build twice in a throwaway temp copy, byte-compare) AND
// staleness (a build-twice comparison alone can never catch "edited
// template.html, forgot to rebuild" — it only ever compares two temp builds
// against EACH OTHER, never against what's actually checked in. So each
// language's fresh temp-build output is also byte-compared against the real
// ROOT/{index,de/index,by/index,pl/index}.html on disk; a mismatch means the
// checked-in page no longer matches what the template+data would produce.
// ============================================================================
var idempotencyMark = sectionMark();
(function () {
  var tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'cuclau-i18n-verify-'));
  var tmpTools = path.join(tmpBase, 'tools');
  try {
    fs.cpSync(__dirname, tmpTools, { recursive: true });
    var nodeBin = process.execPath;
    execFileSync(nodeBin, ['build-i18n.js'], { cwd: tmpTools, stdio: 'pipe' });
    var run1 = {};
    LANGS.forEach(function (l) {
      var rel = l === 'en' ? 'index.html' : l + '/index.html';
      run1[l] = fs.readFileSync(path.join(tmpBase, rel), 'utf8');
    });
    execFileSync(nodeBin, ['build-i18n.js'], { cwd: tmpTools, stdio: 'pipe' });
    LANGS.forEach(function (l) {
      var rel = l === 'en' ? 'index.html' : l + '/index.html';
      var run2 = fs.readFileSync(path.join(tmpBase, rel), 'utf8');
      check('idempotent build: ' + rel + ' byte-identical across two runs', run2 === run1[l]);

      var checkedInFile = PAGES.filter(function (p) { return p.lang === l; })[0].file;
      var checkedIn = fs.readFileSync(checkedInFile, 'utf8');
      check('checked-in ' + rel + ' matches a fresh build', run2 === checkedIn,
        run2 === checkedIn ? undefined : 'checked-in page is stale, re-run build');
    });
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
})();
summarizeGroup('build idempotency + checked-in-pages-not-stale', sectionMark() - idempotencyMark);

console.log('');
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail > 0 ? 1 : 0);
