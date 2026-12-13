const path = require('path');
const pptxgen = require('pptxgenjs');

const F = 'Helvetica Neue';
const C = {
  main: '1F5E7A', dark: '0E3343', t1: '4E8199', t2: 'A9C6D3', t3: 'DCE9EF', t4: 'F2F7F9',
  ink: '1E2A30', grey: '66737A', line: 'C9D3D8', white: 'FFFFFF', bad: 'B9C2C7',
};
const IMG = (f) => path.join(__dirname, 'img', f);
const W = 13.333, H = 7.5, M = 0.7;

const p = new pptxgen();
p.layout = 'LAYOUT_WIDE';
p.theme = { headFontFace: F, bodyFontFace: F };

const t = (s, text, o) => s.addText(text, { fontFace: F, color: C.ink, margin: 0, valign: 'top', ...o });
const title = (s, text, o = {}) => t(s, text, { x: M, y: 0.55, w: W - 2 * M, h: 0.9, fontSize: 30, bold: true, color: C.dark, ...o });
const kicker = (s, text, color = C.main) => t(s, text.toUpperCase(), { x: M, y: 0.3, w: 8, h: 0.3, fontSize: 11, bold: true, charSpacing: 2, color });
const foot = (s, text = 'Larkfield Water · illustrative figures', color = C.grey) => t(s, text, { x: M, y: H - 0.45, w: 8, h: 0.25, fontSize: 9, color });
const box = (s, x, y, w, h, fill, line) => s.addShape(p.ShapeType.rect, { x, y, w, h, fill: { color: fill }, line: line ? { color: line, width: 0.75 } : { type: 'none' } });
const card = (s, x, y, w, h, head, body, o = {}) => {
  box(s, x, y, w, h, o.fill || C.t4, o.line);
  t(s, head, { x: x + 0.3, y: y + 0.3, w: w - 0.6, h: 0.5, fontSize: o.hs || 17, bold: true, color: C.dark });
  t(s, body, { x: x + 0.3, y: y + 0.85, w: w - 0.6, h: h - 1.1, fontSize: o.bs || 13, color: C.grey, paraSpaceAfter: 4 });
};
const bullets = (s, items, o) => t(s, items.map((x) => ({ text: x, options: { bullet: { indent: 18 } } })), { fontSize: 18, color: C.ink, paraSpaceAfter: 10, ...o });

let s;

s = p.addSlide();
kicker(s, 'Pilot plan');
title(s, 'Pilot timeline');
bullets(s, [
  'Q1: select two districts and brief the field teams',
  'Q2: fit readers to 2,400 meters in both districts',
  'Q3: run digital and paper readings side by side',
  'Q4: compare results and bring a decision to council',
], { x: M, y: 1.8, w: 9, h: 4 });
foot(s);

s = p.addSlide();
kicker(s, 'Pilot plan');
title(s, 'One year, two districts, one decision');
{
  const y = 3.45, xs = [1.6, 4.65, 7.7, 10.75];
  s.addShape(p.ShapeType.line, { x: M, y, w: W - 2 * M, h: 0, line: { color: C.main, width: 2, endArrowType: 'triangle' } });
  const q = [
    ['Q1', 'Select', 'Two districts chosen, field teams briefed'],
    ['Q2', 'Fit', 'Readers fitted to 2,400 meters'],
    ['Q3', 'Run', 'Digital and paper readings side by side'],
    ['Q4', 'Decide', 'Results compared, decision to council'],
  ];
  q.forEach(([k, h1, b], i) => {
    const x = xs[i];
    s.addShape(p.ShapeType.ellipse, { x: x - 0.22, y: y - 0.22, w: 0.44, h: 0.44, fill: { color: i === 3 ? C.main : C.white }, line: { color: C.main, width: 2 } });
    t(s, k, { x: x - 1.2, y: y - 1.25, w: 2.4, h: 0.4, fontSize: 13, bold: true, color: C.main, align: 'center' });
    t(s, h1, { x: x - 1.2, y: y - 0.9, w: 2.4, h: 0.5, fontSize: 22, bold: true, color: C.dark, align: 'center' });
    t(s, b, { x: x - 1.25, y: y + 0.5, w: 2.5, h: 1.2, fontSize: 13, color: C.grey, align: 'center' });
  });
}
foot(s);

s = p.addSlide();
kicker(s, 'Today');
title(s, 'Key facts about meter reading');
{
  const v = [['12,400', 'meters read by hand'], ['4', 'handoffs per reading'], ['9', 'days from meter to bill'], ['3%', 'readings re-keyed'], ['6', 'field staff']];
  const w = (W - 2 * M - 4 * 0.25) / 5;
  v.forEach(([n, l], i) => {
    const x = M + i * (w + 0.25);
    box(s, x, 2.3, w, 2.4, C.t4);
    t(s, n, { x: x + 0.2, y: 2.6, w: w - 0.4, h: 0.8, fontSize: 30, bold: true, color: C.main });
    t(s, l, { x: x + 0.2, y: 3.5, w: w - 0.4, h: 0.9, fontSize: 13, color: C.grey });
  });
}
foot(s);

s = p.addSlide();
s.background = { color: C.t4 };
kicker(s, 'Today');
t(s, '4', { x: M - 0.1, y: 1.0, w: 4, h: 4.4, fontSize: 300, bold: true, color: C.main, valign: 'middle' });
t(s, 'hands touch every meter reading before it becomes a bill.', { x: 5.0, y: 2.35, w: 7.4, h: 2.0, fontSize: 34, bold: true, color: C.dark, valign: 'middle' });
t(s, 'Reader, clipboard, office clerk, billing system. Each handoff is a chance to copy a number wrong.', { x: 5.0, y: 4.45, w: 7.0, h: 1.0, fontSize: 16, color: C.grey });
foot(s);

s = p.addSlide();
s.addImage({ path: IMG('workers.jpg'), x: 0, y: 0, w: W, h: H });
s.addShape(p.ShapeType.rect, { x: 0.8, y: 4.2, w: 8.2, h: 2.4, fill: { color: C.white, transparency: 30 }, line: { type: 'none' } });
t(s, 'Our pipes were laid to last a century.', { x: 1.1, y: 4.45, w: 7.6, h: 0.9, fontSize: 30, bold: true, color: C.dark });
t(s, 'Our readings still travel on paper.', { x: 1.1, y: 5.4, w: 7.6, h: 0.7, fontSize: 20, color: C.ink });

s = p.addSlide();
s.addImage({ path: IMG('workers-toned.jpg'), x: 0, y: 0, w: W, h: H });
t(s, 'Our pipes were laid\nto last a century.', { x: M, y: 3.6, w: 9, h: 1.9, fontSize: 44, bold: true, color: C.white, valign: 'bottom' });
t(s, 'Our readings still travel on paper.', { x: M, y: 5.65, w: 9, h: 0.6, fontSize: 22, color: C.t3 });
foot(s, 'Larkfield Water · photo: Seattle Municipal Archives, CC BY 2.0', C.t2);

s = p.addSlide();
kicker(s, 'Today');
title(s, 'Re-keying and e-billing');
s.addChart(p.ChartType.bar, [{ name: 'Share', labels: ['Readings re-keyed', 'Residents on e-bill'], values: [3, 41] }], {
  x: M, y: 1.7, w: 8.5, h: 4.8, barDir: 'bar', chartColors: [C.t1],
  catAxisLabelFontFace: F, valAxisLabelFontFace: F, catAxisLabelFontSize: 14, valAxisLabelFontSize: 12,
  valAxisMaxVal: 50, showValue: true, dataLabelFormatCode: '0"%"', dataLabelFontFace: F, dataLabelFontSize: 14,
  valGridLine: { color: C.line, size: 0.5 }, catGridLine: { style: 'none' },
});
foot(s);

s = p.addSlide();
kicker(s, 'Today');
title(s, 'Two numbers, two different questions');
{
  const pw = (W - 2 * M - 0.4) / 2, y = 1.85, ph = 4.7;
  [[M, 'Accuracy', '3%', 'of readings are typed in twice because the first copy was wrong.', 3, 10, '0', '10%'],
   [M + pw + 0.4, 'Reach', '41%', 'of residents already receive their bill by e-mail.', 41, 100, '0', '100%']].forEach(([x, k, n, l, v, max, a, b]) => {
    box(s, x, y, pw, ph, C.t4);
    t(s, k.toUpperCase(), { x: x + 0.4, y: y + 0.35, w: pw - 0.8, h: 0.3, fontSize: 11, bold: true, charSpacing: 2, color: C.main });
    t(s, n, { x: x + 0.4, y: y + 0.75, w: pw - 0.8, h: 1.3, fontSize: 64, bold: true, color: C.dark });
    t(s, l, { x: x + 0.4, y: y + 2.1, w: pw - 0.8, h: 0.9, fontSize: 16, color: C.ink });
    const bw = pw - 0.8, by = y + 3.45;
    box(s, x + 0.4, by, bw, 0.32, C.t3);
    box(s, x + 0.4, by, bw * v / max, 0.32, C.main);
    t(s, a, { x: x + 0.4, y: by + 0.42, w: 1, h: 0.3, fontSize: 10, color: C.grey });
    t(s, b, { x: x + 0.4 + bw - 1, y: by + 0.42, w: 1, h: 0.3, fontSize: 10, color: C.grey, align: 'right' });
  });
}
foot(s);

s = p.addSlide();
kicker(s, 'Pilot');
title(s, 'Results');
{
  const w = (W - 2 * M - 0.5) / 3;
  [['Disputes', 'Fewer billing disputes were recorded in the pilot districts compared to the previous year.'],
   ['Speed', 'Bills were issued sooner after the reading because no re-keying step was needed.'],
   ['Field time', 'Field staff spent less time on paperwork and more time on maintenance work.']].forEach(([h1, b], i) => card(s, M + i * (w + 0.25), 1.9, w, 3.6, h1, b));
}
foot(s);

s = p.addSlide();
kicker(s, 'Pilot');
title(s, 'Disputes fall when a reading is written once');
{
  const w = (W - 2 * M - 0.5) / 3;
  [['−38%', 'billing disputes in pilot districts'], ['2 days', 'from meter to bill, down from 9'], ['1,100 h', 'field hours returned to maintenance']].forEach(([n, l], i) => {
    const x = M + i * (w + 0.25);
    box(s, x, 1.9, w, 3.6, i === 0 ? C.main : C.t4);
    t(s, n, { x: x + 0.35, y: 2.3, w: w - 0.7, h: 1.2, fontSize: 48, bold: true, color: i === 0 ? C.white : C.main });
    t(s, l, { x: x + 0.35, y: 3.6, w: w - 0.7, h: 1.2, fontSize: 17, color: i === 0 ? C.t3 : C.ink });
  });
}
foot(s);

const district = (name, headline, xs, ys, ws) => {
  s = p.addSlide();
  kicker(s, 'Pilot districts');
  title(s, 'Each district gets the same set-up');
  [['Meters', '1,200 fitted'], ['Readings', 'Every 30 days'], ['Team', 'Three field staff']].forEach(([h1, b], i) => card(s, xs[i], ys[i], ws[i], 2.4, h1, b));
  foot(s);
};
district('District North', 'North: 1,200 meters', [0.7, 4.85, 9.0], [2.0, 2.0, 2.0], [3.9, 3.9, 3.6]);
district('District South', 'South: 1,200 meters', [0.9, 4.6, 8.4], [2.4, 2.4, 2.4], [3.4, 3.5, 4.2]);
{
  const w = (W - 2 * M - 0.5) / 3, xs = [0, 1, 2].map((i) => M + i * (w + 0.25));
  district('District North', 'North: 1,200 meters', xs, [2.0, 2.0, 2.0], [w, w, w]);
  district('District South', 'South: 1,200 meters', xs, [2.0, 2.0, 2.0], [w, w, w]);
}

s = p.addSlide();
kicker(s, 'How it works');
title(s, 'From meter to bill');
bullets(s, ['The reader scans the meter on site', 'The reading is written to the shared record', 'Billing reads the record directly'], { x: M, y: 1.8, w: 8, h: 3 });
foot(s);

s = p.addSlide();
kicker(s, 'How it works');
title(s, 'Written once, at the meter');
{
  const w = (W - 2 * M - 2 * 0.6) / 3;
  [['step-1.jpg', '1', 'Scan', 'The reader scans the meter on site.'], ['step-2.jpg', '2', 'Record', 'The reading lands in the shared record.'], ['step-3.jpg', '3', 'Bill', 'Billing reads the record directly.']].forEach(([img, n, h1, b], i) => {
    const x = M + i * (w + 0.6);
    s.addImage({ path: IMG(img), x, y: 1.75, w, h: w * 520 / 760 });
    if (i < 2) s.addShape(p.ShapeType.line, { x: x + w + 0.1, y: 1.75 + w * 260 / 760, w: 0.4, h: 0, line: { color: C.main, width: 1.5, dashType: 'dash', endArrowType: 'triangle' } });
    s.addShape(p.ShapeType.ellipse, { x, y: 4.95, w: 0.5, h: 0.5, fill: { color: C.main }, line: { type: 'none' } });
    t(s, n, { x, y: 4.95, w: 0.5, h: 0.5, fontSize: 15, bold: true, color: C.white, align: 'center', valign: 'middle' });
    t(s, h1, { x: x + 0.7, y: 4.98, w: w - 0.7, h: 0.5, fontSize: 20, bold: true, color: C.dark });
    t(s, b, { x, y: 5.65, w, h: 0.8, fontSize: 14, color: C.grey });
  });
}
foot(s, 'Larkfield Water · photos: CC0 / CC BY-SA 4.0 / CC BY 4.0, see CREDITS.md');

s = p.addSlide();
s.background = { color: C.main };
t(s, '02', { x: M, y: 2.4, w: 3, h: 0.6, fontSize: 16, bold: true, color: C.t2 });
t(s, 'How it works', { x: M, y: 2.95, w: 10, h: 1.4, fontSize: 54, bold: true, color: C.white });

s = p.addSlide();
s.addImage({ path: IMG('meters-half.jpg'), x: W / 2 + 0.2, y: 0, w: W / 2 - 0.2, h: H });
kicker(s, 'The idea');
t(s, 'One shared record, written once at the meter.', { x: M, y: 1.3, w: 5.6, h: 2.6, fontSize: 36, bold: true, color: C.dark });
t(s, 'Readers, billing and residents look at the same number. Nobody copies it.', { x: M, y: 4.1, w: 5.3, h: 1.2, fontSize: 17, color: C.grey });
foot(s);

p.writeFile({ fileName: path.join(__dirname, 'examples.pptx') }).then((f) => console.log(f));
