// Generates the project cards and the stack image used by README.md, in light and dark variants.
// GitHub shows SVGs as plain images, so every icon is embedded and only system fonts are used.
// Needs simple-icons, devicon and lucide-static to be
// resolvable from the directory it is run in:  node <repo>/scripts/generate.mjs
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(join(process.cwd(), 'package.json'));
const load = async (name) => {
  const loaded = await import(pathToFileURL(require.resolve(name)).href);
  return loaded.siRust ? loaded : loaded.default;
};
const si = await load('simple-icons');
const raw = (name) => readFileSync(require.resolve(name), 'utf8');
const assets = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');

const themes = {
  light: { ink: '#1f2328', muted: '#59636e', dot: '#9aa3ad', rule: '#d1d9e0' },
  dark: { ink: '#f0f6fc', muted: '#9198a1', dot: '#59636e', rule: '#3d444d' },
};
const SANS = `-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif`;
const SERIF = `Georgia,'Times New Roman',serif`;

const simple = (icon) => ({ viewBox: '0 0 24 24', body: `<path d="${icon.path}"/>` });
const file = (source, line = false) => ({
  viewBox: /viewBox="([^"]+)"/.exec(source)[1],
  body: source
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/\s(fill|stroke)="(?!none)[^"]*"/g, ''),
  line,
});
const icons = {
  Python: simple(si.siPython),
  PyTorch: simple(si.siPytorch),
  NumPy: simple(si.siNumpy),
  LLMs: file(raw('lucide-static/icons/brain-circuit.svg'), true),
  RAG: file(raw('lucide-static/icons/file-search.svg'), true),
  'Fine-tuning': file(raw('lucide-static/icons/sliders-horizontal.svg'), true),
  MCP: simple(si.siModelcontextprotocol),
  'C++': simple(si.siCplusplus),
  Lua: simple(si.siLua),
  Rust: simple(si.siRust),
  'C#': file(raw('devicon/icons/csharp/csharp-plain.svg')),
  '.NET': simple(si.siDotnet),
  TypeScript: simple(si.siTypescript),
  PostgreSQL: simple(si.siPostgresql),
  Docker: simple(si.siDocker),
  Linux: simple(si.siLinux),
};
const drawIcon = (icon, x, y, size, color) => {
  const paint = icon.line
    ? `fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`
    : `fill="${color}"`;
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${icon.viewBox}" ${paint}>${icon.body}</svg>`;
};
const png = (name) => `data:image/png;base64,${readFileSync(join(assets, 'icons', name)).toString('base64')}`;
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const cards = [
  {
    id: 'nanachi',
    image: 'nanachi.png',
    kicker: 'AI agents · open source',
    title: 'Nanachi Remote',
    lines: ['Control coding agents on a PC from a phone,', 'with permissions, voice and memory kept local.'],
    tech: 'TypeScript · React · Go · ACP · MCP · Whisper',
  },
  {
    id: 'opendecompile',
    image: 'opendecompile.png',
    kicker: 'AI datasets · open source',
    title: 'OpenDecompile-Reasoning',
    lines: ['Verified datasets for decompilation reasoning,', 'checked by differential fuzzing.'],
    tech: 'Python · Ghidra · C · C++ · Rust · Zig',
  },
  {
    id: 'whsp',
    image: 'whsp.png',
    kicker: 'Speech recognition · private',
    title: 'whsp.js',
    lines: ['Whisper speech recognition that runs entirely', 'in the browser, on WebGPU and WebAssembly.'],
    tech: 'TypeScript · Rust · WebGPU · WGSL · WebAssembly',
  },
  {
    id: 'carbide',
    image: 'carbide.png',
    kicker: 'Languages · private',
    title: 'Carbide',
    lines: ['A language and tools with TypeScript-like syntax,', 'static analysis and compilation to C23.'],
    tech: 'Rust · C23 · LSP',
  },
  {
    id: 'rusty-terminal',
    image: 'rusty.png',
    kicker: 'Systems · public alpha',
    title: 'Rusty',
    lines: ['A native Windows terminal that fits in under 1 MB,', 'with tabs and splits, on hand-written Win32.'],
    tech: 'Rust · Win32 · GDI',
  },
];

const card = (item, c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 204" role="img" aria-label="${esc(item.title)}">
  <defs>
    <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="${c.dot}"/></pattern>
    <radialGradient id="fade" cx="600" cy="204" r="230" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="corner"><rect width="600" height="204" fill="url(#fade)"/></mask>
    <clipPath id="frame"><rect x="1" y="1" width="598" height="202" rx="12"/></clipPath>
  </defs>
  <rect width="600" height="204" fill="url(#dots)" mask="url(#corner)" clip-path="url(#frame)"/>
  <rect x="1" y="1" width="598" height="202" rx="12" fill="none" stroke="${c.rule}" stroke-width="1.5"/>
  ${item.image ? `<image x="30" y="30" width="48" height="48" href="${png(item.image)}"/>` : drawIcon(icons[item.mark], 32, 32, 44, c.ink)}
  <text x="96" y="46" font-family="${SANS}" font-size="14" letter-spacing="1.3" fill="${c.muted}">${esc(item.kicker.toUpperCase())}</text>
  <text x="96" y="77" font-family="${SERIF}" font-size="29" fill="${c.ink}">${esc(item.title)}</text>
  ${item.lines.map((line, i) => `<text x="30" y="${118 + i * 27}" font-family="${SANS}" font-size="19" fill="${c.ink}">${esc(line)}</text>`).join('\n  ')}
  <text x="30" y="180" font-family="${SANS}" font-size="15.5" fill="${c.muted}">${esc(item.tech)}</text>
</svg>
`;

const groups = [
  { label: 'AI & machine learning', items: ['Python', 'PyTorch', 'NumPy', 'LLMs', 'RAG', 'Fine-tuning', 'MCP'] },
  { label: 'Systems & backend', items: ['Rust', 'C++', 'C#', '.NET', 'TypeScript', 'Lua', 'PostgreSQL', 'Docker', 'Linux'] },
];
const stack = (c) => {
  const column = 1200 / groups.length, cell = 180, row = 42, top = 62;
  const perRow = Math.floor((column - 24) / cell);
  const height = top + Math.max(...groups.map((g) => Math.ceil(g.items.length / perRow))) * row + 4;
  const body = groups.map((group, g) => {
    const x0 = g * column + (g ? 24 : 0);
    const items = group.items.map((name, i) => {
      const x = x0 + (i % perRow) * cell, y = top + Math.floor(i / perRow) * row;
      return `${drawIcon(icons[name], x, y, 24, c.ink)}<text x="${x + 36}" y="${y + 19}" font-family="${SANS}" font-size="20" fill="${c.ink}">${esc(name)}</text>`;
    });
    return `<text x="${x0}" y="20" font-family="${SANS}" font-size="14.5" letter-spacing="1.3" fill="${c.muted}">${esc(group.label.toUpperCase())}</text>
  <line x1="${x0}" y1="36" x2="${x0 + column - 40}" y2="36" stroke="${c.rule}" stroke-width="1.5"/>
  ${items.join('\n  ')}`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 ${height}" role="img" aria-label="Stack">
  ${body.join('\n  ')}
</svg>
`;
};

for (const [name, colors] of Object.entries(themes)) {
  for (const item of cards) writeFileSync(join(assets, `card-${item.id}-${name}.svg`), card(item, colors));
  writeFileSync(join(assets, `stack-${name}.svg`), stack(colors));
}
