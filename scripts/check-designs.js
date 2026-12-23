// Run against the static export. The gallery is the only source of preview links.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');

const output = path.join(__dirname, '../out');
const gallery = path.join(output, 'compare/index.html');
const concepts = path.join(output, 'concepts');

function pageData(file) {
  const html = fs.readFileSync(file, 'utf8');
  const data = html.match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s);
  assert(data, 'Missing Next page data');
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  return JSON.parse(data[1]).props.pageProps;
}

function checkPreview() {
  const { ada, claude, article } = pageData(gallery);
  assert(ada.length >= 6 && claude.length > 0, 'Both design series must be available');
  const options = [...ada, ...claude];
  assert.equal(new Set(options.map(option => option.code)).size, options.length);
  assert.equal(new Set(options.map(option => option.href)).size, options.length);
  assert(article, 'The series need a common article');

  for (const { href, code } of options) {
    for (const page of ['', 'blog/', `blog/${article}/`]) {
      assert(fs.existsSync(path.join(output, href, page, 'index.html')), `Missing ${code} ${page}`);
    }
  }

  const source = path.join(__dirname, '../content/blog');
  const published = fs.readdirSync(source).filter(file => file.endsWith('.md') &&
    matter(fs.readFileSync(path.join(source, file), 'utf8')).data.publish_status !== 'draft')
    .map(file => file.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '')).sort();

  for (const { href } of ada) {
    const blog = path.join(output, href, 'blog');
    const { content } = pageData(path.join(blog, 'index.html'));
    assert.deepEqual(content.posts.map(post => post.slug).sort(), published);
    const files = fs.readdirSync(blog, { withFileTypes: true }).filter(file => file.isDirectory());
    assert.deepEqual(files.map(file => file.name).sort(), published);
    for (const section of ['about', 'events', 'moments', 'contact', ...published.map(slug => 'blog/' + slug)]) {
      assert(fs.existsSync(path.join(output, href, section, 'index.html')), `Missing ${section}`);
    }
  }
  console.log(`Verified ${ada.length} Ada and ${claude.length} Claude entries, three shared views and ${published.length} published articles per Ada design.`);
}

assert(fs.existsSync(path.join(output, 'index.html')), 'Run npm run build first');
if (process.argv.includes('--production')) {
  for (const file of [gallery, concepts, path.join(output, 'design')]) {
    assert(!fs.existsSync(file), 'A design preview was included in the production export');
  }
  console.log('Verified that the production export excludes all design previews.');
} else {
  checkPreview();
}
