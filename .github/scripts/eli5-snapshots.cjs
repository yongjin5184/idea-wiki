#!/usr/bin/env node
// ELI5 HTML의 특정 장면을 PNG로 떠서 GitHub 웹에서도 보이게 하고, HTML과 PNG의 동기화를 검사한다.
//
//   node .github/scripts/eli5-snapshots.cjs check    # 원본이 바뀌었는데 PNG가 그대로면 실패 (의존성 없음)
//   node .github/scripts/eli5-snapshots.cjs render   # PNG를 다시 뜨고 해시를 갱신 (Playwright 필요)
//
// 목록은 wiki/assets/snapshots.json 이다. target 이 body 면 HTML 전체를 해시한다. 그 밖에는 해시를 "HTML의 <style> 전체 + 대상 요소 마크업 + 렌더 설정"으로
// 계산한다. 대상 장면이나 스타일이 바뀌면 해시가 달라져 check 가 실패한다. 다른 장면만 고친 경우는 통과한다.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..', '..');
const ASSETS = path.join(ROOT, 'wiki', 'assets');
const MANIFEST = path.join(ASSETS, 'snapshots.json');

function loadManifest() {
  return JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
}

function saveManifest(entries) {
  fs.writeFileSync(MANIFEST, JSON.stringify(entries, null, 2) + '\n');
}

// target 은 "body"(페이지 전체), "#id", "#id svg" 세 형태만 허용한다.
function parseTarget(target) {
  if (target === 'body') return { whole: true };
  const m = target.match(/^#([\w-]+)(?:\s+(svg))?$/);
  if (!m) throw new Error(`지원하지 않는 target: ${target} ("body", "#id", "#id svg")`);
  return { id: m[1], svgOnly: Boolean(m[2]) };
}

// 같은 이름의 태그가 중첩되어 있어도(<div> 안의 <div>) 짝이 맞는 닫는 태그까지 잘라낸다.
function sliceElement(html, start, tag) {
  const re = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
  re.lastIndex = start;
  let depth = 0;
  let m;
  while ((m = re.exec(html))) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(start, m.index + m[0].length);
  }
  throw new Error(`<${tag}> 의 닫는 태그를 찾지 못함`);
}

function extractSource(html, target) {
  const t = parseTarget(target);
  if (t.whole) return html;
  const styles = [...html.matchAll(/<style[^>]*>[\s\S]*?<\/style>/g)].map((m) => m[0]).join('\n');
  const open = html.search(new RegExp(`<([a-z]+)[^>]*\\sid="${t.id}"[^>]*>`));
  if (open < 0) throw new Error(`id="${t.id}" 요소를 찾지 못함`);
  const tag = html.slice(open).match(/^<([a-z]+)/)[1];
  let element = sliceElement(html, open, tag);
  if (t.svgOnly) {
    const s = element.indexOf('<svg');
    if (s < 0) throw new Error(`#${t.id} 안에서 <svg>를 찾지 못함`);
    element = sliceElement(element, s, 'svg');
  }
  return styles + '\n' + element;
}

function sourceHash(entry) {
  const html = fs.readFileSync(path.join(ASSETS, entry.html), 'utf8');
  const src = extractSource(html, entry.target);
  const settings = JSON.stringify({ width: entry.width, scale: entry.scale });
  return crypto.createHash('sha256').update(src).update(settings).digest('hex');
}

function check() {
  const problems = [];
  for (const entry of loadManifest()) {
    const png = path.join(ASSETS, entry.png);
    if (!fs.existsSync(png)) problems.push(`${entry.png}: PNG 파일 없음`);
    const now = sourceHash(entry);
    if (now !== entry.source_hash) problems.push(`${entry.png}: 원본(${entry.html} ${entry.target})이 바뀌었는데 PNG가 갱신되지 않음`);
  }
  if (problems.length) {
    console.error('ELI5 스냅샷 동기화 실패:\n- ' + problems.join('\n- '));
    console.error('\n해결: node .github/scripts/eli5-snapshots.cjs render 를 실행하고 PNG와 snapshots.json 을 함께 커밋한다.');
    process.exit(1);
  }
  console.log(`ELI5 스냅샷 ${loadManifest().length}개 모두 최신`);
}

// Playwright는 저장소 의존성으로 두지 않는다. 일반 require가 실패하면 npx 캐시에서 찾는다.
function loadPlaywright() {
  try {
    return require('playwright');
  } catch (_) {
    const npx = path.join(require('os').homedir(), '.npm', '_npx');
    const candidates = fs.existsSync(npx)
      ? fs.readdirSync(npx).map((d) => path.join(npx, d, 'node_modules', 'playwright')).filter((p) => fs.existsSync(p))
      : [];
    for (const p of candidates) {
      try {
        return require(p);
      } catch (_) { /* 다음 후보 */ }
    }
    throw new Error('Playwright를 찾지 못함. `npx playwright --version` 으로 한 번 받아 두거나 `npm i -g playwright` 후 다시 실행');
  }
}

async function launch(chromium) {
  try {
    return await chromium.launch();
  } catch (_) {
    return await chromium.launch({ channel: 'chrome' }); // 번들 브라우저가 없으면 설치된 Chrome
  }
}

async function render() {
  const { chromium } = loadPlaywright();
  const browser = await launch(chromium);
  const entries = loadManifest();
  try {
    for (const entry of entries) {
      const page = await browser.newPage({ viewport: { width: entry.width, height: 1000 }, deviceScaleFactor: entry.scale });
      await page.goto('file://' + path.join(ASSETS, entry.html), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts && document.fonts.ready);
      await page.waitForTimeout(500); // iframe 안 스크립트 그림이 그려질 시간
      const out = path.join(ASSETS, entry.png);
      if (entry.target === 'body') await page.screenshot({ path: out, fullPage: true });
      else await page.locator(entry.target).first().screenshot({ path: out });
      await page.close();
      entry.source_hash = sourceHash(entry);
      console.log(`렌더: ${entry.png}`);
    }
  } finally {
    await browser.close();
  }
  saveManifest(entries);
}

const cmd = process.argv[2];
if (cmd === 'check') check();
else if (cmd === 'render') render().catch((e) => { console.error(e.message); process.exit(1); });
else {
  console.error('사용법: node .github/scripts/eli5-snapshots.cjs <check|render>');
  process.exit(2);
}
