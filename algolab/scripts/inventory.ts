import fs from 'fs';
import path from 'path';
import { CHAPTERS } from '../src/data/chapters';
import type { LessonDef } from '../src/types';

interface LessonAudit {
  chapterId: number;
  chapterTitle: string;
  lessonId: string;
  lessonIdx: number;
  title: string;
  stepCount: number;
  hasPseudocode: boolean;
  hasDiagram: boolean;
  hasInsight: boolean;
  emptyFields: string[];
  placeholderIssues: string[];
  isCopiedFrom?: string;
  isIncomplete: boolean;
  reasons: string[];
}

async function runInventory() {
  const lessonsDir = path.resolve(process.cwd(), 'src/lessons');
  const audits: LessonAudit[] = [];
  const bodyTextHashes = new Map<string, string>(); // hash/fingerprint -> lessonId

  for (const chapter of CHAPTERS) {
    for (let idx = 0; idx < chapter.lessons.length; idx++) {
      const item = chapter.lessons[idx];
      const lessonPath = path.join(lessonsDir, `${item.id}.ts`);

      if (!fs.existsSync(lessonPath)) {
        audits.push({
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          lessonId: item.id,
          lessonIdx: idx + 1,
          title: item.title,
          stepCount: 0,
          hasPseudocode: false,
          hasDiagram: false,
          hasInsight: false,
          emptyFields: ['file missing'],
          placeholderIssues: [],
          isIncomplete: true,
          reasons: ['File missing'],
        });
        continue;
      }

      // Dynamic import of the lesson module
      const mod = await import(`file://${lessonPath}`);
      const lesson: LessonDef = mod.default;

      const emptyFields: string[] = [];
      const placeholderIssues: string[] = [];
      const reasons: string[] = [];

      if (!lesson.title || lesson.title.trim() === '') {
        emptyFields.push('title');
      }

      const hasPseudocode = Array.isArray(lesson.pseudocode) && lesson.pseudocode.length > 0;
      if (!hasPseudocode) {
        reasons.push('No pseudocode');
      }

      let allStepsHaveDiagram = true;
      let hasInsight = false;

      if (!lesson.steps || lesson.steps.length === 0) {
        reasons.push('No steps');
      } else {
        lesson.steps.forEach((s, sIdx) => {
          if (!s.title || s.title.trim() === '') emptyFields.push(`step[${sIdx}].title`);
          if (!s.body || s.body.length === 0 || s.body.some(b => !b || b.trim() === '')) {
            emptyFields.push(`step[${sIdx}].body`);
          }
          if (!s.diagramState || !s.diagramState.type) {
            allStepsHaveDiagram = false;
          }
          if (s.insightValues && s.insightValues.length > 0) {
            hasInsight = true;
          }

          // Check for placeholder keywords
          const textToCheck = `${s.title} ${s.body ? s.body.join(' ') : ''}`.toLowerCase();
          const placeholders = ['todo', 'placeholder', 'tbd', 'coming soon', 'lorem ipsum', 'sample text'];
          for (const ph of placeholders) {
            if (textToCheck.includes(ph)) {
              placeholderIssues.push(`step[${sIdx}] contains "${ph}"`);
            }
          }
        });
      }

      if (!allStepsHaveDiagram) {
        reasons.push('Missing diagram on some steps');
      }

      const stepCount = lesson.steps ? lesson.steps.length : 0;
      if (stepCount < 6) {
        reasons.push(`Fewer than 6 steps (${stepCount})`);
      }

      if (emptyFields.length > 0) {
        reasons.push(`Empty fields: ${emptyFields.join(', ')}`);
      }
      if (placeholderIssues.length > 0) {
        reasons.push(`Placeholder text: ${placeholderIssues.join(', ')}`);
      }

      // Check for copied content
      const fullText = lesson.steps ? lesson.steps.map(s => s.body.join(' ')).join(' ') : '';
      let isCopiedFrom: string | undefined;
      if (fullText.length > 50) {
        if (bodyTextHashes.has(fullText)) {
          isCopiedFrom = bodyTextHashes.get(fullText);
          reasons.push(`Duplicate content of ${isCopiedFrom}`);
        } else {
          bodyTextHashes.set(fullText, item.id);
        }
      }

      const isIncomplete = reasons.length > 0;

      audits.push({
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        lessonId: item.id,
        lessonIdx: idx + 1,
        title: item.title,
        stepCount,
        hasPseudocode,
        hasDiagram: allStepsHaveDiagram,
        hasInsight,
        emptyFields,
        placeholderIssues,
        isCopiedFrom,
        isIncomplete,
        reasons,
      });
    }
  }

  // Summary per chapter
  const chapterSummary = CHAPTERS.map((ch) => {
    const chAudits = audits.filter(a => a.chapterId === ch.id);
    const incomplete = chAudits.filter(a => a.isIncomplete).length;
    const complete = chAudits.length - incomplete;
    return {
      chapterId: ch.id,
      title: ch.title,
      total: chAudits.length,
      complete,
      incomplete,
    };
  });

  const totalLessons = audits.length;
  const totalIncomplete = audits.filter(a => a.isIncomplete).length;
  const totalComplete = totalLessons - totalIncomplete;

  // Generate markdown table
  let md = `# Algo Lab — Lesson Inventory\n\n`;
  md += `Generated on: ${new Date().toISOString()}\n\n`;
  md += `## 1. Overall Curriculum Status\n\n`;
  md += `- **Total Chapters**: 14\n`;
  md += `- **Total Lessons**: ${totalLessons}\n`;
  md += `- **Complete Lessons (>= 6 steps, diagram, pseudocode, verified)**: ${totalComplete}\n`;
  md += `- **Incomplete Lessons (< 6 steps or missing criteria)**: ${totalIncomplete}\n\n`;

  md += `## 2. Chapter Summary\n\n`;
  md += `| Chapter # | Chapter Name | Total Lessons | Complete | Incomplete | Status |\n`;
  md += `| :---: | :--- | :---: | :---: | :---: | :---: |\n`;
  for (const cs of chapterSummary) {
    const status = cs.incomplete === 0 ? 'COMPLETE' : `${cs.incomplete} Incomplete`;
    md += `| ${String(cs.chapterId).padStart(2, '0')} | ${cs.title} | ${cs.total} | ${cs.complete} | ${cs.incomplete} | ${status} |\n`;
  }
  md += `| **Total** | | **${totalLessons}** | **${totalComplete}** | **${totalIncomplete}** | **${totalIncomplete === 0 ? 'COMPLETE' : 'IN PROGRESS'}** |\n\n`;

  md += `## 3. Detailed Lesson Inventory\n\n`;
  md += `| Ch | # | Title | Steps | Pseudocode | Diagram | Insight | Issues / Reasons | Status |\n`;
  md += `| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- | :---: |\n`;

  for (const a of audits) {
    const chStr = String(a.chapterId).padStart(2, '0');
    const pseudoIcon = a.hasPseudocode ? 'Yes' : 'No';
    const diagIcon = a.hasDiagram ? 'Yes' : 'No';
    const insightIcon = a.hasInsight ? 'Yes' : 'No';
    const status = a.isIncomplete ? 'INCOMPLETE' : 'COMPLETE';
    const issues = a.reasons.length > 0 ? a.reasons.join('; ') : 'None';

    md += `| ${chStr} | ${a.lessonIdx} | **${a.title}** (\`${a.lessonId}\`) | ${a.stepCount} | ${pseudoIcon} | ${diagIcon} | ${insightIcon} | ${issues} | **${status}** |\n`;
  }

  const outputPath = path.resolve(process.cwd(), 'LESSON_INVENTORY.md');
  fs.writeFileSync(outputPath, md, 'utf-8');
  console.log(`Saved LESSON_INVENTORY.md successfully.`);

  // Print summary to stdout
  console.log('\n================ CHAPTER INVENTORY SUMMARY ================');
  for (const cs of chapterSummary) {
    console.log(`Chapter ${String(cs.chapterId).padStart(2, '0')}: ${cs.title.padEnd(24)} | Total: ${cs.total} | Complete: ${cs.complete} | Incomplete: ${cs.incomplete}`);
  }
  console.log(`TOTAL: ${totalLessons} lessons | ${totalComplete} complete | ${totalIncomplete} incomplete`);
}

runInventory().catch((err) => {
  console.error('Inventory error:', err);
  process.exit(1);
});
