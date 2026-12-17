import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve('dist');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }
  return files;
}

async function isFile(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile();
  } catch {
    return false;
  }
}

const htmlFiles = await walk(distDir);
const missing = [];
let checked = 0;

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const pagePath = '/' + path.relative(distDir, file).split(path.sep).join('/');
  const pageURL = new URL(pagePath, 'https://local.test/');
  const refs = html.matchAll(/(?:href|src)=["']([^"']+)["']/g);

  for (const match of refs) {
    const raw = match[1].trim();
    if (
      !raw ||
      raw.startsWith('#') ||
      raw.startsWith('//') ||
      /^[a-z][a-z0-9+.-]*:/i.test(raw) ||
      /^https?:\/\//i.test(raw)
    ) {
      continue;
    }

    const withoutHashOrQuery = raw.split('#')[0].split('?')[0];
    if (!withoutHashOrQuery) continue;

    let targetPath;
    try {
      const resolved = new URL(withoutHashOrQuery, pageURL);
      if (resolved.origin !== pageURL.origin) continue;
      targetPath = decodeURIComponent(resolved.pathname);
    } catch {
      missing.push({ page: pagePath, ref: raw, reason: 'invalid URL' });
      continue;
    }

    const target = path.join(distDir, targetPath);
    const relative = path.relative(distDir, target);
    if (relative.startsWith('..') || path.isAbsolute(relative)) {
      missing.push({ page: pagePath, ref: raw, reason: 'outside dist' });
      continue;
    }

    checked += 1;

    const candidates = targetPath.endsWith('/')
      ? [path.join(target, 'index.html')]
      : [target, `${target}.html`, path.join(target, 'index.html')];

    let found = false;
    for (const candidate of candidates) {
      if (await isFile(candidate)) {
        found = true;
        break;
      }
    }

    if (!found) {
      missing.push({ page: pagePath, ref: raw, reason: 'target not found' });
    }
  }
}

if (missing.length > 0) {
  console.error(`Found ${missing.length} broken internal link(s):`);
  for (const item of missing) {
    console.error(`- ${item.page} -> ${item.ref} (${item.reason})`);
  }
  process.exit(1);
}

console.log(`Checked ${checked} internal links across ${htmlFiles.length} HTML files: all OK.`);
