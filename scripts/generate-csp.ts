/*
 * Builds a strict Content Security Policy for the prerendered site.
 *
 * React Router puts small inline <script> tags into every page. Instead of
 * allowing all inline scripts ('unsafe-inline'), this allows exactly the ones
 * in the build by their SHA-256 hash, and writes the header as an nginx snippet.
 * Runs from the buildEnd hook in react-router.config.ts, after prerendering.
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const SCRIPT_TAG = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

/** CSP hash sources for every inline (non-src) script in an HTML document. */
export function inlineScriptHashes(html: string): string[] {
  const hashes: string[] = [];
  for (const [, attributes = '', content = ''] of html.matchAll(SCRIPT_TAG)) {
    if (/\bsrc\s*=/i.test(attributes) || content === '') continue;
    const digest = createHash('sha256').update(content, 'utf8').digest('base64');
    hashes.push(`'sha256-${digest}'`);
  }
  return hashes;
}

export function buildPolicy(scriptHashes: Iterable<string>): string {
  const hashes = [...new Set(scriptHashes)].sort();
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(' ')}`.trim(),
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
}

export function toNginxDirective(policy: string): string {
  return `add_header Content-Security-Policy "${policy}" always;\n`;
}

/** Hashes the inline scripts in every built page and writes the nginx CSP snippet. */
export async function generateCsp(clientDir: string, outputFile: string): Promise<void> {
  const htmlFiles = (await readdir(clientDir, { recursive: true })).filter((file) =>
    file.endsWith('.html'),
  );
  const hashes: string[] = [];
  for (const file of htmlFiles) {
    hashes.push(...inlineScriptHashes(await readFile(join(clientDir, file), 'utf8')));
  }
  await writeFile(outputFile, toNginxDirective(buildPolicy(hashes)));
  console.log(`CSP: ${new Set(hashes).size} inline script hashes from ${htmlFiles.length} pages`);
}
