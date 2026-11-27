const fs = require('fs');
const path = require('path');

const LESSONS_DIR = path.resolve(__dirname, '../src/lessons');
const files = fs.readdirSync(LESSONS_DIR).filter(f => f.endsWith('.ts'));

const BASE_URL = 'https://algolab.dev';

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${BASE_URL}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${BASE_URL}/cheatsheet</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${BASE_URL}/complexity</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${BASE_URL}/achievements</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${BASE_URL}/code</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
`;

files.forEach(f => {
  const id = f.replace('.ts', '');
  xml += `  <url>
    <loc>${BASE_URL}/learn/${id}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
`;
});

xml += `</urlset>`;

fs.writeFileSync(path.resolve(__dirname, '../public/sitemap.xml'), xml, 'utf8');
console.log(`Generated sitemap.xml with ${files.length + 5} URLs.`);
