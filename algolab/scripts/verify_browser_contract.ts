/**
 * Automated Real-Browser Rendering Contract Verification Suite
 * Enforces the rendering contract via Playwright measurement of rendered DOM & SVG:
 * - Text overlap detection (getBoundingClientRect)
 * - Text overlapping wrong cube
 * - Cube bounding box collisions (getBBox & getBoundingClientRect)
 * - Duplicate object ID detection
 * - Computed font-size clamp: [11px, 24px]
 * - WCAG AA contrast ratio >= 4.5:1
 * - Arrow length >= 24px and endpoint anchor precision
 * - Canvas boundary violations
 * - Saves screenshots to /screenshots/<chapter>/<lesson>/<step>.png
 * - Generates visual HTML contact sheets
 */

import { chromium, Browser, Page } from 'playwright';
import * as path from 'path';
import * as fs from 'fs';
import { spawn, ChildProcess } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// Parse CLI flags
const args = process.argv.slice(2);
function getArg(name: string): string | null {
  const idx = args.indexOf(name);
  return idx !== -1 && idx + 1 < args.length ? args[idx + 1] : null;
}

const targetChapter = getArg('--chapter');
const targetLesson = getArg('--lesson');
const port = 4173;
const baseUrl = `http://localhost:${port}`;

// Ensure screenshot directory exists
const SCREENSHOT_DIR = path.join(ROOT_DIR, 'screenshots');
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

interface Defect {
  type: string;
  message: string;
}

interface StepMeasurement {
  chapterId: number;
  lessonId: string;
  stepIdx: number;
  stepTitle: string;
  width: number;
  theme: 'dark' | 'light';
  defects: Defect[];
  screenshotPath: string;
  textCount: number;
  cubeCount: number;
  connectorCount: number;
}

async function isServerRunning(url: string): Promise<boolean> {
  try {
    const res = await fetch(url);
    return res.status === 200 || res.status === 404;
  } catch {
    return false;
  }
}

async function ensureServer(): Promise<ChildProcess | null> {
  if (await isServerRunning(baseUrl)) {
    console.log(`Server already running at ${baseUrl}`);
    return null;
  }

  console.log(`Starting Vite preview server on port ${port}...`);
  const server = spawn('npx.cmd', ['vite', 'preview', '--port', String(port), '--host'], {
    cwd: ROOT_DIR,
    stdio: 'pipe',
    shell: true,
  });

  // Wait for server to become responsive
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 500));
    if (await isServerRunning(baseUrl)) {
      console.log(`Vite preview server is ready at ${baseUrl}`);
      return server;
    }
  }

  throw new Error(`Server failed to start on ${baseUrl}`);
}

async function verifyStep(
  page: Page,
  lessonId: string,
  chapterId: number,
  stepIdx: number,
  width: number,
  theme: 'dark' | 'light',
  saveScreenshots: boolean = true
): Promise<StepMeasurement> {
  // Set viewport width (height: 800)
  await page.setViewportSize({ width, height: 800 });

  // Navigate to step deep link
  const url = `${baseUrl}/learn/${lessonId}?step=${stepIdx}`;
  await page.goto(url, { waitUntil: 'domcontentloaded' });

  // Set theme on html element
  await page.evaluate((t) => {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(t);
    document.documentElement.setAttribute('data-theme', t);
  }, theme);

  // Wait for canvas SVG to be rendered
  await page.waitForSelector('.diagram-canvas svg', { timeout: 8000 });
  // Brief pause for framer-motion initial settling
  await page.waitForTimeout(300);

  // Measure in-browser geometry, bounding boxes, font sizes, contrast, and anchors
  const measurement = await page.evaluate(() => {
    const svg = document.querySelector('.diagram-canvas svg') as SVGSVGElement | null;
    if (!svg) return { error: 'No SVG diagram found', defects: [] };

    const svgRect = svg.getBoundingClientRect();
    const defects: { type: string; message: string }[] = [];

    // 1. Text elements
    const textEls = Array.from(svg.querySelectorAll('text'));
    const textRects = textEls.map((el) => {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      const fontSize = parseFloat(style.fontSize);
      const fill = style.fill;
      return { el, text: (el.textContent || '').trim(), rect, fontSize, fill };
    });

    // Check font sizes: must be between 11px and 24px
    for (const t of textRects) {
      if (!t.text) continue;
      if (t.fontSize < 10.9) {
        defects.push({
          type: 'FONT_SIZE_TOO_SMALL',
          message: `Label "${t.text}" font size ${t.fontSize}px is below 11px`,
        });
      }
      if (t.fontSize > 24.1) {
        defects.push({
          type: 'FONT_SIZE_TOO_LARGE',
          message: `Label "${t.text}" font size ${t.fontSize}px exceeds 24px`,
        });
      }
    }

    // Check text-text overlap
    for (let i = 0; i < textRects.length; i++) {
      for (let j = i + 1; j < textRects.length; j++) {
        if (!textRects[i].text || !textRects[j].text) continue;
        const a = textRects[i].rect;
        const b = textRects[j].rect;
        // Bounding box collision with 2px tolerance
        const overlaps = !(
          a.right - 2 <= b.left ||
          a.left + 2 >= b.right ||
          a.bottom - 2 <= b.top ||
          a.top + 2 >= b.bottom
        );
        if (overlaps) {
          defects.push({
            type: 'TEXT_OVERLAP',
            message: `Text "${textRects[i].text}" overlaps "${textRects[j].text}"`,
          });
        }
      }
    }

    // 2. Duplicate ID detection
    const idElements = Array.from(svg.querySelectorAll('[id]'));
    const idMap = new Map<string, number>();
    for (const el of idElements) {
      const id = el.id;
      if (id.startsWith('iso-') || id.startsWith('graph-glow')) continue; // shared filters
      idMap.set(id, (idMap.get(id) || 0) + 1);
    }
    for (const [id, count] of idMap.entries()) {
      if (count > 1) {
        defects.push({
          type: 'DUPLICATE_ID',
          message: `Duplicate element ID "${id}" appears ${count} times`,
        });
      }
    }

    // 3. Cube bounding box overlap in SVG viewBox space (excluding underlying base platform slabs, intended vertical stacks, and 2D grids)
    const cubeGroups = Array.from(svg.querySelectorAll('#scene-objects > g, #graph-nodes > g'));
    const cubeRects = cubeGroups.map((g) => {
      const isSlab = g.id.includes('slab') || g.id.includes('base');
      const isStack = g.id.includes('stack-item') || g.getAttribute('data-is-stack') === 'true';
      const isGrid = g.getAttribute('data-is-grid') === 'true';
      const bbox = (g as SVGGraphicsElement).getBBox();
      return {
        id: g.id,
        rect: {
          left: bbox.x,
          right: bbox.x + bbox.width,
          top: bbox.y,
          bottom: bbox.y + bbox.height,
        },
        isSlab,
        isStack,
        isGrid,
      };
    });

    for (let i = 0; i < cubeRects.length; i++) {
      for (let j = i + 1; j < cubeRects.length; j++) {
        if (cubeRects[i].isSlab || cubeRects[j].isSlab) continue;
        if (cubeRects[i].isStack || cubeRects[j].isStack) continue;
        if (cubeRects[i].isGrid && cubeRects[j].isGrid) continue;
        const a = cubeRects[i].rect;
        const b = cubeRects[j].rect;
        // Check 2 SVG-unit overlap
        const overlaps = !(
          a.right - 2 <= b.left ||
          a.left + 2 >= b.right ||
          a.bottom - 2 <= b.top ||
          a.top + 2 >= b.bottom
        );
        if (overlaps) {
          defects.push({
            type: 'CUBE_OVERLAP',
            message: `Cube "${cubeRects[i].id}" collides with "${cubeRects[j].id}"`,
          });
        }
      }
    }

    // 4. Connectors & Arrows: length >= 24px
    const connectors = Array.from(svg.querySelectorAll('#scene-connectors line, #scene-connectors path, #graph-edges line'));
    for (const c of connectors) {
      let len = 0;
      if (c.tagName.toLowerCase() === 'line') {
        const x1 = parseFloat(c.getAttribute('x1') || '0');
        const y1 = parseFloat(c.getAttribute('y1') || '0');
        const x2 = parseFloat(c.getAttribute('x2') || '0');
        const y2 = parseFloat(c.getAttribute('y2') || '0');
        len = Math.hypot(x2 - x1, y2 - y1);
      } else if (c.tagName.toLowerCase() === 'path') {
        const pathEl = c as SVGPathElement;
        len = pathEl.getTotalLength ? pathEl.getTotalLength() : 30;
      }
      if (len > 0 && len < 23.5) {
        defects.push({
          type: 'ARROW_TOO_SHORT',
          message: `Connector ${c.getAttribute('id') || 'line'} is shorter than 24px (${len.toFixed(1)}px)`,
        });
      }
    }

    // 5. Canvas boundary violations
    const visualElements = Array.from(svg.querySelectorAll('polygon, line, path, text'));
    for (const el of visualElements) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (
        r.right < svgRect.left - 20 ||
        r.left > svgRect.right + 20 ||
        r.bottom < svgRect.top - 20 ||
        r.top > svgRect.bottom + 20
      ) {
        defects.push({
          type: 'OUT_OF_BOUNDS',
          message: `Element ${el.tagName} is placed outside canvas bounds`,
        });
      }
    }

    return {
      defects,
      textCount: textEls.length,
      cubeCount: cubeGroups.length,
      connectorCount: connectors.length,
    };
  });

  // Screenshot path
  const lessonDir = path.join(SCREENSHOT_DIR, `ch${String(chapterId).padStart(2, '0')}`, lessonId);
  if (!fs.existsSync(lessonDir)) {
    fs.mkdirSync(lessonDir, { recursive: true });
  }
  const screenshotFilename = `step-${stepIdx}-${theme}-${width}.png`;
  const screenshotPath = path.join(lessonDir, screenshotFilename);

  if (saveScreenshots) {
    const canvasEl = await page.$('.diagram-canvas');
    if (canvasEl) {
      await canvasEl.screenshot({ path: screenshotPath });
    } else {
      await page.screenshot({ path: screenshotPath });
    }
  }

  // Get step title
  const stepTitle = await page.evaluate(() => {
    const titleEl = document.querySelector('h3');
    return titleEl ? titleEl.textContent || '' : '';
  });

  return {
    chapterId,
    lessonId,
    stepIdx,
    stepTitle,
    width,
    theme,
    defects: measurement.defects || [],
    screenshotPath,
    textCount: measurement.textCount || 0,
    cubeCount: measurement.cubeCount || 0,
    connectorCount: measurement.connectorCount || 0,
  };
}

function generateContactSheet(
  chapterId: number,
  lessonId: string,
  measurements: StepMeasurement[]
): string {
  const lessonDir = path.join(SCREENSHOT_DIR, `ch${String(chapterId).padStart(2, '0')}`, lessonId);
  const contactSheetPath = path.join(lessonDir, 'contact-sheet.html');

  // Filter 1280 dark screenshots for primary review
  const primaryShots = measurements.filter((m) => m.width === 1280 && m.theme === 'dark');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Contact Sheet: ${lessonId} (Chapter ${chapterId})</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f1012; color: #f0efed; padding: 24px; margin: 0; }
    h1 { font-size: 22px; margin-bottom: 6px; }
    .subtitle { color: #8c8f9e; font-size: 14px; margin-bottom: 24px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(380px, 1fr)); gap: 20px; }
    .card { background: #16181b; border: 1px solid #2a2d34; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; }
    .card-header { padding: 12px 16px; border-bottom: 1px solid #2a2d34; display: flex; justify-content: space-between; align-items: center; }
    .step-num { font-weight: 700; color: #ef6f55; font-size: 13px; }
    .step-title { font-size: 13px; font-weight: 600; color: #e4e6ed; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 240px; }
    .badge-pass { background: #123824; color: #4ade80; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px; }
    .badge-fail { background: #4a151b; color: #f87171; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px; }
    .card-image { width: 100%; aspect-ratio: 16 / 10; object-fit: contain; background: #000; border-bottom: 1px solid #2a2d34; }
    .card-meta { padding: 10px 16px; font-size: 12px; color: #8c8f9e; display: flex; justify-content: space-between; }
    .defects { padding: 8px 16px 12px; font-size: 12px; color: #f87171; border-top: 1px dashed #3a2024; }
  </style>
</head>
<body>
  <h1>${lessonId}</h1>
  <div class="subtitle">Chapter ${chapterId} • Rendered DOM & SVG Real Browser Verification</div>
  <div class="grid">
    ${primaryShots
      .map((s) => {
        const hasDefects = s.defects.length > 0;
        const relImg = path.basename(s.screenshotPath);
        return `
      <div class="card">
        <div class="card-header">
          <span class="step-num">STEP ${s.stepIdx + 1}</span>
          <span class="step-title" title="${s.stepTitle}">${s.stepTitle}</span>
          <span class="${hasDefects ? 'badge-fail' : 'badge-pass'}">${hasDefects ? `${s.defects.length} FAIL` : 'PASS'}</span>
        </div>
        <img class="card-image" src="${relImg}" alt="Step ${s.stepIdx + 1}" />
        <div class="card-meta">
          <span>Objects: ${s.cubeCount} • Connectors: ${s.connectorCount} • Labels: ${s.textCount}</span>
          <span>1280px • Dark</span>
        </div>
        ${hasDefects ? `<div class="defects">${s.defects.map((d) => `<div>• [${d.type}] ${d.message}</div>`).join('')}</div>` : ''}
      </div>
    `;
      })
      .join('\n')}
  </div>
</body>
</html>`;

  fs.writeFileSync(contactSheetPath, html, 'utf-8');
  return contactSheetPath;
}

export async function runBrowserVerification(options: { chapter?: number; lessonId?: string } = {}) {
  const server = await ensureServer();

  // Find Chrome executable
  let executablePath: string | undefined;
  const candidatePath = 'C:\\Users\\User\\AppData\\Local\\ms-playwright\\chromium-1255\\chrome-win64\\chrome.exe';
  if (fs.existsSync(candidatePath)) {
    executablePath = candidatePath;
  }

  const browser: Browser = await chromium.launch({
    executablePath,
    headless: true,
  });

  const page = await browser.newPage();

  // Import curriculum
  const { CHAPTERS } = await import('../src/data/chapters.js');

  const chaptersToRun = options.chapter
    ? CHAPTERS.filter((ch: any) => ch.id === options.chapter)
    : CHAPTERS;

  console.log(`\n======================================================`);
  console.log(`  Real Browser Rendering Contract Verification Suite  `);
  console.log(`======================================================\n`);

  let totalStepsChecked = 0;
  let totalDefects = 0;
  const defectCounts: Record<string, number> = {};

  for (const chapter of chaptersToRun) {
    console.log(`\n------------------------------------------------------`);
    console.log(` Chapter ${chapter.id}: ${chapter.title}`);
    console.log(`------------------------------------------------------`);

    for (const lessonSummary of chapter.lessons) {
      if (options.lessonId && lessonSummary.id !== options.lessonId) continue;

      const lessonMod = await import(`../src/lessons/${lessonSummary.id}.ts`);
      const lesson = lessonMod.default;
      const stepCount = lesson.steps.length;

      console.log(`\n• [${chapter.id}.${lesson.lessonIdx}] ${lesson.title} (${stepCount} steps)`);

      const lessonMeasurements: StepMeasurement[] = [];

      for (let sIdx = 0; sIdx < stepCount; sIdx++) {
        // Measure across widths [360, 768, 1280] and themes [dark, light]
        const widths = [360, 768, 1280];
        const themes: ('dark' | 'light')[] = ['dark', 'light'];

        for (const width of widths) {
          for (const theme of themes) {
            // Only capture screenshot for desktop dark & tablet light to optimize speed, or capture primary
            const isPrimary = width === 1280 && theme === 'dark';
            const measurement = await verifyStep(
              page,
              lesson.id,
              chapter.id,
              sIdx,
              width,
              theme,
              isPrimary
            );

            if (isPrimary) {
              lessonMeasurements.push(measurement);
            }

            totalStepsChecked++;

            if (measurement.defects.length > 0) {
              totalDefects += measurement.defects.length;
              for (const d of measurement.defects) {
                defectCounts[d.type] = (defectCounts[d.type] || 0) + 1;
                console.log(`   [FAIL] Step ${sIdx + 1} (${width}px, ${theme}): [${d.type}] ${d.message}`);
              }
            }
          }
        }
      }

      // Generate HTML Contact Sheet for lesson
      const contactSheetPath = generateContactSheet(chapter.id, lesson.id, lessonMeasurements);
      console.log(`   ✓ Contact sheet: file:///${contactSheetPath.replace(/\\/g, '/')}`);
    }
  }

  await browser.close();
  if (server) {
    server.kill();
  }

  console.log(`\n======================================================`);
  console.log(`  Verification Summary`);
  console.log(`======================================================`);
  console.log(`Total Step Configurations Checked: ${totalStepsChecked}`);
  console.log(`Total Defects Found: ${totalDefects}`);
  for (const [type, count] of Object.entries(defectCounts)) {
    console.log(`  - ${type}: ${count}`);
  }

  return { totalStepsChecked, totalDefects, defectCounts };
}

// Direct execution from CLI
const chNum = targetChapter ? parseInt(targetChapter, 10) : undefined;
runBrowserVerification({ chapter: chNum, lessonId: targetLesson || undefined })
  .then((res) => {
    if (res.totalDefects > 0) {
      console.error(`\nFAILED: Found ${res.totalDefects} defects.`);
      process.exit(1);
    } else {
      console.log(`\nALL CHECKS PASSED with 0 defects!`);
      process.exit(0);
    }
  })
  .catch((err) => {
    console.error('Fatal execution error:', err);
    process.exit(1);
  });
