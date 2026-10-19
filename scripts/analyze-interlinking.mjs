import fs from 'node:fs';
import path from 'node:path';

const postsDir = path.resolve('content/posts');
const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));

const categoryMap = new Map();

for (const file of files) {
  const content = fs.readFileSync(path.join(postsDir, file), 'utf-8');
  const catMatch = content.match(/^category:\s*["']?([^"'\r\n]+)["']?/m);
  const slugMatch = content.match(/^slug:\s*["']?([^"'\r\n]+)["']?/m);
  const titleMatch = content.match(/^title:\s*["']?([^"'\r\n]+)["']?/m);
  
  const category = catMatch ? catMatch[1].trim() : 'General';
  const slug = slugMatch ? slugMatch[1].trim() : file.replace('.md', '');
  const title = titleMatch ? titleMatch[1].trim() : slug;
  
  const internalLinks = (content.match(/\[([^\]]+)\]\(\/posts\/([^\)]+)\)/g) || []);
  
  if (!categoryMap.has(category)) categoryMap.set(category, []);
  categoryMap.get(category).push({ file, slug, title, linkCount: internalLinks.length, links: internalLinks });
}

for (const [cat, list] of categoryMap.entries()) {
  console.log(`\n=== Category: ${cat} (${list.length} posts) ===`);
  for (const p of list) {
    console.log(`  - [${p.linkCount} links] ${p.slug}`);
    if (p.links.length > 0) {
      console.log(`      Existing: ${p.links.join(', ')}`);
    }
  }
}
