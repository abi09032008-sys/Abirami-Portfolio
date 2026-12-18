import { portfolioData } from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '–' || ch === '—') return '-';
      if (ch === '•' || ch === '·') return '-';
      if (ch === '’' || ch === '‘') return "'";
      if (ch === '“' || ch === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface DrawState {
  commands: string[];
  y: number;
}

const PAGE_WIDTH = 595.28; // A4 width in pt
const PAGE_HEIGHT = 841.89; // A4 height in pt
const MARGIN_X = 48;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

function addText(
  state: DrawState,
  text: string,
  x: number,
  font: 'F1' | 'F2',
  size: number,
  colorRgb: string,
  lineHeight: number
) {
  state.commands.push(
    `BT /${font} ${size} Tf ${colorRgb} rg 1 0 0 1 ${x.toFixed(2)} ${state.y.toFixed(2)} Tm (${escapePdfText(text)}) Tj ET`
  );
  state.y -= lineHeight;
}

function addSectionHeading(state: DrawState, title: string) {
  state.y -= 6;
  addText(state, title.toUpperCase(), MARGIN_X, 'F2', 10.5, '0.01 0.41 0.63', 14);
  const lineY = state.y + 10;
  state.commands.push(
    `0.82 0.87 0.92 RG 0.75 w ${MARGIN_X} ${lineY.toFixed(2)} m ${(PAGE_WIDTH - MARGIN_X).toFixed(2)} ${lineY.toFixed(2)} l S`
  );
  state.y -= 4;
}

function addWrappedParagraph(
  state: DrawState,
  text: string,
  font: 'F1' | 'F2' = 'F1',
  size = 9.5,
  colorRgb = '0.20 0.25 0.33',
  maxChars = 94,
  lineHeight = 13.5,
  indent = 0
) {
  const lines = wrapText(text, maxChars);
  for (const line of lines) {
    addText(state, line, MARGIN_X + indent, font, size, colorRgb, lineHeight);
  }
}

export function buildResumePdfBlob(links?: { linkedin?: string; github?: string }): Blob {
  const state: DrawState = {
    commands: [],
    y: PAGE_HEIGHT - 50,
  };

  // Header
  addText(state, portfolioData.profile.logoName, MARGIN_X, 'F2', 20, '0.04 0.09 0.19', 22);
  addText(
    state,
    'Second-Year B.E. Computer Science & Engineering Student | Aspiring Web Developer',
    MARGIN_X,
    'F1',
    10.5,
    '0.01 0.41 0.63',
    14
  );
  addText(
    state,
    `${portfolioData.profile.college}, ${portfolioData.profile.location}`,
    MARGIN_X,
    'F1',
    9.5,
    '0.30 0.36 0.45',
    13
  );

  const linkParts: string[] = [];
  if (links?.linkedin?.trim()) linkParts.push(`LinkedIn: ${links.linkedin.trim()}`);
  if (links?.github?.trim()) linkParts.push(`GitHub: ${links.github.trim()}`);
  if (linkParts.length > 0) {
    addText(state, linkParts.join('  |  '), MARGIN_X, 'F1', 8.5, '0.30 0.36 0.45', 12);
  }

  state.y -= 4;
  state.commands.push(
    `0.04 0.09 0.19 RG 1.2 w ${MARGIN_X} ${state.y.toFixed(2)} m ${(PAGE_WIDTH - MARGIN_X).toFixed(2)} ${state.y.toFixed(2)} l S`
  );
  state.y -= 10;

  // Professional Summary
  addSectionHeading(state, 'Professional Summary');
  addWrappedParagraph(state, portfolioData.resumeSummary);
  state.y -= 4;

  // Education
  addSectionHeading(state, 'Education');
  for (const edu of portfolioData.education) {
    const title = edu.department
      ? `${edu.degreeOrBoard} - ${edu.department}`
      : edu.degreeOrBoard;
    addText(state, title, MARGIN_X, 'F2', 10, '0.06 0.09 0.16', 13);
    const meta = [
      edu.institution,
      edu.location,
      edu.currentYear,
      edu.durationOrYear,
      `${edu.scoreLabel}: ${edu.scoreValue}`,
    ]
      .filter(Boolean)
      .join('  |  ');
    addWrappedParagraph(state, meta, 'F1', 9, '0.30 0.36 0.45', 96, 12.5);
    state.y -= 3;
  }

  // Technical & Web Design Skills
  addSectionHeading(state, 'Technical & Web Design Skills');
  const activeSkillCats = portfolioData.skillCategories.filter((c) => c.items.length > 0);
  for (const cat of activeSkillCats) {
    const line = `${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`;
    addWrappedParagraph(state, line, 'F1', 9.2, '0.15 0.20 0.28', 95, 13);
  }
  state.y -= 4;

  // Internship Experience
  addSectionHeading(state, 'Internship & Practical Training');
  for (const intern of portfolioData.internships) {
    addText(
      state,
      `${intern.role} - ${intern.organization} (${intern.duration})`,
      MARGIN_X,
      'F2',
      10,
      '0.06 0.09 0.16',
      13
    );
    addWrappedParagraph(
      state,
      `Technologies Used: ${intern.technologies.join(', ')}`,
      'F1',
      9,
      '0.01 0.41 0.63',
      95,
      12.5
    );
    addWrappedParagraph(
      state,
      `Responsibilities: ${intern.responsibilities}`,
      'F1',
      9.2,
      '0.20 0.25 0.33',
      95,
      13
    );
    addWrappedParagraph(
      state,
      `Key Outcomes: ${intern.outcomes}`,
      'F1',
      9.2,
      '0.20 0.25 0.33',
      95,
      13
    );
    state.y -= 3;
  }

  // Training & Hackathons
  addSectionHeading(state, 'Training & Hackathons');
  for (const tr of portfolioData.certificationsAndTraining) {
    addText(state, `- ${tr.title} (${tr.status})`, MARGIN_X, 'F1', 9.2, '0.20 0.25 0.33', 13);
  }
  for (const hk of portfolioData.hackathons) {
    addText(state, `- ${hk.category}: ${hk.topic}`, MARGIN_X, 'F1', 9.2, '0.20 0.25 0.33', 13);
  }
  state.y -= 4;

  // Projects Status
  addSectionHeading(state, 'Projects');
  if (portfolioData.projects.length === 0) {
    addWrappedParagraph(
      state,
      `Projects Completed: ${portfolioData.about.projectsCompletedCount}. Currently developing foundational web design and frontend practice pages as part of ongoing training at IDM Technology.`
    );
  } else {
    for (const proj of portfolioData.projects) {
      addText(state, proj.title, MARGIN_X, 'F2', 9.5, '0.06 0.09 0.16', 13);
      addWrappedParagraph(state, proj.summary, 'F1', 9, '0.20 0.25 0.33', 95, 12.5);
    }
  }

  // Assemble PDF 1.4 document
  const streamContent = state.commands.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH.toFixed(2)} ${PAGE_HEIGHT.toFixed(2)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadResumePdf(links?: { linkedin?: string; github?: string }) {
  const blob = buildResumePdfBlob(links);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'ABIRAMI_M_Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
