/**
 * `npm run excel` – generates dist/java-evolution-checklist.xlsx from content/.
 * The workbook is derived output: edit content/, never the spreadsheet.
 */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import ExcelJS from 'exceljs';
import { PRIORITY_LABEL, SCOPE_LABEL } from '../src/model/labels';
import { STATUS_LABEL } from '../src/model/stages';
import type { FeatureMeta } from '../src/model/types';
import { loadContent, ROOT } from './lib/content';

const FONT = { name: 'Arial', size: 10 };
const HEAD_FILL: ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F3864' } };
const PRIO_FILL: Record<string, string> = { high: 'FFF8CBAD', medium: 'FFFFE699', low: 'FFE2EFDA' };

function header(ws: ExcelJS.Worksheet, cols: { header: string; key: string; width: number }[]) {
  ws.columns = cols;
  const row = ws.getRow(1);
  row.font = { ...FONT, bold: true, color: { argb: 'FFFFFFFF' } };
  row.fill = HEAD_FILL;
  row.alignment = { vertical: 'middle', wrapText: true };
  row.height = 28;
  ws.views = [{ state: 'frozen', ySplit: 1 }];
}

const stagesText = (f: FeatureMeta) =>
  f.stages
    .map(
      (s) => `${s.version}: ${STATUS_LABEL[s.status]}${s.jep ? ` (JEP ${s.jep})` : ''}${s.note ? ` – ${s.note}` : ''}`,
    )
    .join('\n');
const strip = (s = '') => s.replace(/`/g, '');

export async function buildExcel(outDir = join(ROOT, 'dist')): Promise<string> {
  const { content, problems } = loadContent();
  if (problems.length) throw new Error(`${problems.length} vấn đề trong content/ – chạy npm run validate`);
  const track = new Map(content.tracks.map((t) => [t.id, t]));
  const group = new Map(content.groups.map((g) => [g.id, g]));
  const features = content.features.map((f) => f.meta);
  const wb = new ExcelJS.Workbook();
  wb.creator = 'java-evolution-map';

  // 1. Readme
  const info = wb.addWorksheet('Đọc trước');
  info.getColumn(1).width = 110;
  [
    'Java 8 → 25: checklist & tra cứu (file sinh tự động từ content/ – đừng sửa trực tiếp)',
    '',
    'Checklist nâng cấp: các việc phải làm theo từng chặng LTS. Cột "Tiến độ" và "Ghi chú" là ô để bạn điền.',
    'Tất cả thay đổi: bảng phẳng mọi tính năng, có AutoFilter.',
    'Phiên bản: ngày GA, LTS, class file version.',
    `Tổng: ${features.length} tính năng, ${features.filter((f) => f.migration.impact === 'adjust').length} cần điều chỉnh khi migrate.`,
    'Nguồn: https://github.com/QuyNguyenn/java-evolution-map',
  ].forEach((t, i) => {
    const c = info.getCell(i + 1, 1);
    c.value = t;
    c.font = i === 0 ? { ...FONT, bold: true, size: 14 } : FONT;
  });

  // 2. Checklist per LTS hop
  const cl = wb.addWorksheet('Checklist nâng cấp');
  header(cl, [
    { header: 'Chặng', key: 'hop', width: 10 },
    { header: 'Java', key: 'at', width: 8 },
    { header: 'ID', key: 'id', width: 26 },
    { header: 'Thay đổi', key: 'title', width: 42 },
    { header: 'Nhóm', key: 'track', width: 22 },
    { header: 'Phạm vi', key: 'scope', width: 18 },
    { header: 'Ưu tiên', key: 'prio', width: 11 },
    { header: 'Cần làm gì', key: 'action', width: 70 },
    { header: 'Tiến độ', key: 'status', width: 14 },
    { header: 'Ghi chú', key: 'notes', width: 30 },
  ]);
  const lts = content.versions
    .filter((v) => v.lts)
    .map((v) => v.id)
    .sort((a, b) => a - b);
  const prioOrder = { high: 0, medium: 1, low: 2 };
  for (let i = 1; i < lts.length; i++) {
    const [from, to] = [lts[i - 1], lts[i]];
    const items = features
      .flatMap((f) => (f.migration.at ?? []).filter((v) => v > from && v <= to).map((v) => ({ f, v })))
      .sort((a, b) => prioOrder[a.f.migration.priority] - prioOrder[b.f.migration.priority] || a.v - b.v);
    for (const { f, v } of items) {
      const row = cl.addRow({
        hop: `${from} → ${to}`,
        at: v,
        id: f.id,
        title: strip(f.title),
        track: track.get(f.track)?.title,
        scope: SCOPE_LABEL[f.migration.scope!],
        prio: PRIORITY_LABEL[f.migration.priority],
        action: strip(f.migration.action),
        status: 'Chưa làm',
      });
      row.getCell('prio').fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: PRIO_FILL[f.migration.priority] },
      };
      for (const k of ['status', 'notes'])
        row.getCell(k).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF2CC' } };
      row.getCell('status').dataValidation = {
        type: 'list',
        allowBlank: true,
        formulae: ['"Chưa làm,Đang làm,Xong,Không áp dụng"'],
      };
    }
  }
  cl.autoFilter = { from: 'A1', to: 'J1' };

  // 3. All changes
  const all = wb.addWorksheet('Tất cả thay đổi');
  header(all, [
    { header: 'ID', key: 'id', width: 26 },
    { header: 'Nhóm', key: 'group', width: 20 },
    { header: 'Track', key: 'track', width: 24 },
    { header: 'Thay đổi', key: 'title', width: 42 },
    { header: 'Tóm tắt', key: 'summary', width: 60 },
    { header: 'Các giai đoạn', key: 'stages', width: 40 },
    { header: 'Tác động', key: 'impact', width: 15 },
    { header: 'Phạm vi', key: 'scope', width: 18 },
    { header: 'Ưu tiên', key: 'prio', width: 11 },
    { header: 'Cần làm gì / lưu ý', key: 'action', width: 60 },
  ]);
  for (const f of features) {
    const t = track.get(f.track)!;
    all.addRow({
      id: f.id,
      group: group.get(t.group)?.title,
      track: t.title,
      title: strip(f.title),
      summary: strip(f.summary),
      stages: stagesText(f),
      impact: f.migration.impact === 'adjust' ? 'Cần điều chỉnh' : 'Chỉ cần aware',
      scope: f.migration.scope ? SCOPE_LABEL[f.migration.scope] : '',
      prio: PRIORITY_LABEL[f.migration.priority],
      action: strip(f.migration.action ?? f.migration.note ?? ''),
    });
  }
  all.autoFilter = { from: 'A1', to: 'J1' };

  // 4. Versions
  const vs = wb.addWorksheet('Phiên bản');
  header(vs, [
    { header: 'Java', key: 'id', width: 8 },
    { header: 'GA', key: 'ga', width: 12 },
    { header: 'LTS', key: 'lts', width: 7 },
    { header: 'Class file', key: 'cf', width: 10 },
    { header: 'Trạng thái', key: 'status', width: 12 },
    { header: 'Điểm nổi bật', key: 'hl', width: 90 },
  ]);
  for (const v of content.versions)
    vs.addRow({
      id: v.id,
      ga: v.ga,
      lts: v.lts ? 'LTS' : '',
      cf: v.classFile,
      status: v.status === 'released' ? 'Đã phát hành' : 'Dự kiến',
      hl: v.highlights,
    });

  for (const ws of wb.worksheets)
    ws.eachRow((row, n) => {
      if (n === 1 && ws.name !== 'Đọc trước') return;
      row.eachCell((c) => {
        c.font = { ...FONT, ...(c.font?.bold ? { bold: true } : {}), ...(c.font?.size ? { size: c.font.size } : {}) };
        c.alignment = { vertical: 'top', wrapText: true };
      });
    });

  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, 'java-evolution-checklist.xlsx');
  await wb.xlsx.writeFile(file);
  return file;
}

if (process.argv[1]?.endsWith('excel.ts')) {
  buildExcel()
    .then((f) => console.log(`✓ ${f}`))
    .catch((e: Error) => {
      console.error(`✗ ${e.message}`);
      process.exit(1);
    });
}
