// Create the static entries only after Create React App finishes bundling.
const fs = require('fs');
const { join } = require('path');
const { origin, pages, seo } = require('../src/seo');
const news = require('./news.json');
const out = join(__dirname, '../build');
const read = file => fs.readFileSync(file, 'utf8');
const base = read(join(out, 'index.html'));
const routes = Object.keys(pages);
const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
if (!base.includes('id="cadd9"') || !/<noscript>[^<]*<\/noscript>/.test(base) ||
    /rel="canonical"|application\/ld\+json/.test(base)) {
  throw Error('Expected a clean Cadd9 build');
}

const seen = new Set();
const topics = new Map();
const articles = news.map(({ title, href, date, edition, topic }) => {
  const longLink = /^https:\/\/mp\.weixin\.qq\.com\/s\?__biz=[A-Za-z0-9%]+&mid=\d+&idx=\d+&sn=[0-9a-f]{32}$/.test(href);
  const shortLink = /^https:\/\/mp\.weixin\.qq\.com\/s\/[a-zA-Z0-9_-]{22}$/.test(href);
  if ((!longLink && !shortLink) || seen.has(href) || !topic || !title ||
      !/^20\d\d-\d\d-\d\d$/.test(date) || !/^20\d\d-\d\d-\d\d-[1-9]\d*$/.test(edition)) {
    throw Error('Check news entry: ' + title);
  }
  seen.add(href);
  const text = esc(title);
  const time = '<time datetime="' + date + '">' + date + '</time>';
  const source = esc(href);
  const link = 'https://cadd9-archive.yzhou4.chatgpt.site/read/' + edition + '/';
  if (!topics.has(topic)) topics.set(topic, []);
  topics.get(topic).push('<li>' + time + '<a href="' + link + '">' + text +
    '</a><a href="' + source + '">微信原文 ↗</a></li>');
  return '<li>' + time + ' <a href="' + source + '">' + text +
    '</a> · <a href="' + link + '">整理版</a></li>';
}).join('\n');

const jump = [];
const sections = [];
Array.from(topics).forEach(([topic, rows], i) => {
  jump.push('<a href="#t' + i + '">' + esc(topic) + ' ↗</a>');
  sections.push('<section class="shelf" id="t' + i + '"><h2>' + esc(topic) +
    '　<small>' + rows.length + ' 篇</small></h2><ul class="list">\n' +
    rows.join('\n') + '\n</ul><a class="mini" href="#start">回到目录 ↑</a></section>');
});
const years = news.map(entry => entry.date.slice(0, 4)).sort();
const archive = read(join(__dirname, 'articles.html'))
  .replace(/{{COUNT}}/g, String(news.length))
  .replace(/{{SPAN}}/g, years[0] + ' — ' + years[years.length - 1])
  .replace('<!-- ARTICLE_LIST -->', () => '<div class="jump"><div class="parts">' +
    jump.join('\n') + '</div></div>\n' + sections.join('\n'));
fs.writeFileSync(join(out, 'guide/articles.html'), archive);

const nav = routes.map(p => '<a href="' + p + '">' + esc(pages[p][0]) + '</a>').join(' · ');
for (const path of routes) {
  const { title, description, url, og, ld } = seo(path);
  const tags = '<title>' + esc(title) + '</title>' +
    '<meta name="description" content="' + esc(description) + '" data-rh="true">' +
    '<link rel="canonical" href="' + url + '" data-rh="true">' +
    Object.entries(og).map(([k, v]) =>
      '<meta property="' + k + '" content="' + esc(v) + '" data-rh="true">').join('') +
    '<script type="application/ld+json" data-rh="true">' + ld + '</script>';
  const fallback = '<noscript><main lang="zh-CN"><h1>' + esc(title) + '</h1><p>' + esc(description) +
    '</p><nav>' + nav + '</nav><p><a href="/guide/">音乐留学申请指南</a> · ' +
    '<a href="/guide/music-study-abroad.html">音乐留学机构与服务介绍</a> · <a href="/guide/articles.html">公众号文章目录</a></p>' +
    (path === '/news' ? '<h2>往期文章选读</h2><ul>' + articles + '</ul>' : '') +
    '<p>启用 JavaScript 可浏览完整网站及互动内容。</p></main></noscript>';
  const html = base.replace(/<title>[^<]*<\/title>|<meta\b[^>]*name="description"[^>]*>/gi, '')
    .replace('</head>', () => tags + '</head>')
    .replace(/<noscript>[^<]*<\/noscript>/, () => fallback);
  const dir = join(out, path.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(join(dir, 'index.html'), html);
}
const targets = routes.concat(['/guide/', '/guide/articles.html', '/guide/berklee.html', '/guide/compare.html', '/guide/music-study-abroad.html']);
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  targets.map(p => '  <url><loc>' + origin + p + '</loc></url>').join('\n') + '\n</urlset>\n';
fs.writeFileSync(join(out, 'sitemap.xml'), sitemap);
