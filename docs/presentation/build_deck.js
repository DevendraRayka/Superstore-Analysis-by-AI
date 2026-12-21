// Builds exports/pptx/Superstore_Analysis.pptx. 6-slide strategic review deck.
// Regenerate: node docs/presentation/build_deck.js
const path = require('path');
const pptxgen = require('pptxgenjs');
const { applyTheme } = require('C:/Users/vaish/AppData/Local/Claude-3p/local-agent-mode-sessions/skills-plugin/00000000-0000-4000-8000-000000000001/a1dc0667-d684-4a36-9e50-617d5acd037f/skills/pptx/scripts/apply_theme.js');

const THEME = {
  name: 'Midnight Executive',
  headFontFace: 'Cambria',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '1E2761', lt1: 'FFFFFF', dk2: '2F3C7E', lt2: 'CADCFC',
    accent1: 'CADCFC', accent2: '6C7FD8', accent3: 'B4C2F0',
    accent4: '0E7C66', accent5: 'C0392B', accent6: '8E9BCC',
    hlink: '5A71D9', folHlink: '9AA8E0',
  },
};

const OUT = path.join(__dirname, '..', '..', 'exports', 'pptx', 'Superstore_Analysis.pptx');

(async () => {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9'; // 10" x 5.625"
  pres.theme = { name: THEME.name, headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.author = 'DevendraRayka';
  pres.title = 'Superstore Strategic Analytics Review';
  const H = THEME.colors;

  pres.defineSlideMaster({
    title: 'Title', name: 'Title', background: { color: H.dk1 },
    objects: [
      { text: 'Data & Analytics Portfolio', options: { x: 0.5, y: 4.95, w: 4, h: 0.35, fontSize: 10, color: H.lt2, fontFace: '+mn-lt', align: 'left', isTextBox: true } },
    ],
  });
  pres.defineSlideMaster({
    title: 'Content', name: 'Content', background: { color: H.lt1 },
    objects: [
      { text: 'Superstore Strategic Analytics Review', options: { x: 0.5, y: 5.15, w: 5, h: 0.3, fontSize: 8, color: H.accent6, fontFace: '+mn-lt', align: 'left', isTextBox: true } },
      { slideNumber: { x: 9.2, y: 5.15, w: 0.3, h: 0.3, fontSize: 8, color: H.accent6, align: 'right' } },
    ],
  });
  pres.defineSlideMaster({
    title: 'Close', name: 'Close', background: { color: H.dk1 },
    objects: [
      { text: 'Superstore Strategic Analytics Review', options: { x: 0.5, y: 5.15, w: 5, h: 0.3, fontSize: 8, color: H.lt2, fontFace: '+mn-lt', align: 'left', isTextBox: true } },
      { slideNumber: { x: 9.2, y: 5.15, w: 0.3, h: 0.3, fontSize: 8, color: H.lt2, align: 'right' } },
    ],
  });

  // ---- 1. Title ----
  pres.addSection({ title: 'Opening' });
  let s = pres.addSlide({ masterName: 'Title' });
  s.addText('Superstore Strategic Analytics Review', { x: 0.5, y: 1.55, w: 9, h: 1.0, fontSize: 38, bold: true, color: H.lt1, fontFace: '+mj-lt', isTextBox: true });
  s.addText('Sales, profit and discount performance across 5,009 orders, four regions and three product categories', { x: 0.5, y: 2.6, w: 7.5, h: 0.6, fontSize: 15, color: H.lt2, fontFace: '+mn-lt', isTextBox: true });
  s.addText([
    { text: 'Prepared by Devendra Rayka    |    Dec 2026', options: { breakLine: true } },
    { text: 'Power BI · Python · SQL · Excel', options: {} },
  ], { x: 0.5, y: 3.5, w: 6, h: 0.8, fontSize: 12, color: H.lt2, fontFace: '+mn-lt', isTextBox: true });
  s.addNotes('Title slide. Scope: Superstore dataset, 5,009 orders, 2014 to 2017, 4 regions, 3 categories. Built with Power BI, Python, SQL and Excel.');

  // ---- 2. Executive Summary ----
  pres.addSection({ title: 'Executive Summary' });
  s = pres.addSlide({ masterName: 'Content' });
  s.addText('Executive Summary', { x: 0.5, y: 0.35, w: 9, h: 0.5, fontSize: 26, bold: true, color: H.dk1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
  const kpis = [
    ['Total Sales', '$2.30M', '2,297,201 total sales across 5,009 orders'],
    ['Total Profit', '$286.4K', '286,397 net profit (2014 to 2017)'],
    ['Orders', '5,009', 'order-level records, 4 regions, 3 categories'],
    ['Profit Margin', '12.5%', 'profit as a percentage of total sales'],
  ];
  kpis.forEach((k, i) => {
    const x = 0.5 + i * 2.3;
    s.addShape(pres.ShapeType.roundRect, { x, y: 1.15, w: 2.1, h: 1.5, fill: { color: H.lt2 }, rectRadius: 0.06, line: { type: 'none' }, shadow: { type: 'outer', color: H.dk2, opacity: 0.15, blur: 4, offset: 1, angle: 90 } });
    s.addText(k[0], { x: x + 0.15, y: 1.3, w: 1.8, h: 0.3, fontSize: 11, color: H.dk2, fontFace: '+mn-lt', isTextBox: true, margin: 0 });
    s.addText(k[1], { x: x + 0.15, y: 1.62, w: 1.8, h: 0.55, fontSize: 30, bold: true, color: H.dk1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
    s.addText(k[2], { x: x + 0.15, y: 2.2, w: 1.8, h: 0.4, fontSize: 9, color: H.dk2, fontFace: '+mn-lt', isTextBox: true, margin: 0 });
  });
  s.addText('Key trends', { x: 0.5, y: 3.0, w: 4, h: 0.3, fontSize: 13, bold: true, color: H.dk1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
  s.addText([
    { text: 'West is the profit engine: 32% of sales, 38% of profit.', options: { bullet: true, breakLine: true } },
    { text: 'Technology and Office Supplies earn ~17% margin; Furniture only 2.5%.', options: { bullet: true, breakLine: true } },
    { text: 'Every order discounted 30%+ loses money — roughly -135K of profit a year.', options: { bullet: true } },
  ], { x: 0.5, y: 3.35, w: 9, h: 1.5, fontSize: 12, color: H.dk2, fontFace: '+mn-lt', paraSpaceAfter: 6, isTextBox: true });
  s.addNotes('Headline numbers from the cleaned dataset: 2.30M sales, 286.4K profit, 5009 orders, 12.5% margin. Three trends drive the rest of the deck: West region, category margins, and discount losses.');

  // ---- 3. Regional Performance ----
  pres.addSection({ title: 'Regional Performance' });
  s = pres.addSlide({ masterName: 'Content' });
  s.addText('Regional Performance', { x: 0.5, y: 0.35, w: 9, h: 0.5, fontSize: 26, bold: true, color: H.dk1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
  s.addChart(pres.ChartType.bar, [
    { name: 'Sales', labels: ['Central', 'East', 'South', 'West'], values: [501.2, 678.8, 391.7, 725.5] },
    { name: 'Profit', labels: ['Central', 'East', 'South', 'West'], values: [39.7, 91.5, 46.7, 108.4] },
  ], {
    x: 0.5, y: 1.0, w: 5.6, h: 4.0, barDir: 'col', barGrouping: 'clustered',
    showTitle: true, title: 'Sales vs Profit by Region ($K)', titleFontFace: '+mn-lt', titleFontSize: 13, titleColor: H.dk1,
    chartColors: [H.dk1, H.accent2],
    catAxisLabelColor: H.dk2, valAxisLabelColor: H.dk2, catAxisLabelFontFace: '+mn-lt', valAxisLabelFontFace: '+mn-lt',
    catAxisLabelFontSize: 10, valAxisLabelFontSize: 10,
    catGridLine: { style: 'none' }, valGridLine: { color: H.lt2, size: 0.5 },
    showLegend: true, legendPos: 'b', legendFontSize: 10, legendColor: H.dk2, legendFontFace: '+mn-lt',
  });
  const cards3 = [
    ['West leads', '725.5K in sales and 108.4K in profit — 32% of sales, 38% of profit.'],
    ['Central lags', '501.2K in sales but only 39.7K in profit, the weakest region on both.'],
    ['Recommendation', 'Reinvest West demand and investigate Central margin drivers.'],
  ];
  cards3.forEach((c, i) => {
    const y = 1.0 + i * 1.4;
    s.addShape(pres.ShapeType.roundRect, { x: 6.3, y, w: 3.2, h: 1.25, fill: { color: i === 2 ? H.lt2 : 'FFFFFF' }, rectRadius: 0.05, line: i === 2 ? { type: 'none' } : { color: H.lt2, width: 1 } });
    s.addText(c[0], { x: 6.45, y: y + 0.1, w: 2.9, h: 0.3, fontSize: 12, bold: true, color: H.dk1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
    s.addText(c[1], { x: 6.45, y: y + 0.4, w: 2.9, h: 0.8, fontSize: 10, color: H.dk2, fontFace: '+mn-lt', isTextBox: true, margin: 0 });
  });
  s.addNotes('West drives 725.5K of sales and 108.4K of profit, the strongest region. Central is the weakest on both. East and South sit in between; East profit of 91.5K is the second strongest.');

  // ---- 4. Product Insights ----
  pres.addSection({ title: 'Product Insights' });
  s = pres.addSlide({ masterName: 'Content' });
  s.addText('Product Insights', { x: 0.5, y: 0.35, w: 9, h: 0.5, fontSize: 26, bold: true, color: H.dk1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
  const top10 = [
    ['Canon imageCLASS 2200 Advanced Copier', 61.6],
    ['Fellowes PB500 Electric Punch...', 27.5],
    ['Cisco TelePresence EX90...', 22.6],
    ['HON 5400 Task Chairs (Big & Tall)', 21.9],
    ['GBC DocuBind TL300 Electric', 19.8],
    ['GBC Ibimaster 500 Manual', 19.0],
    ['HP LaserJet 3310 Copier', 18.8],
    ['HP Designjet T520 Inkjet', 18.4],
    ['GBC DocuBind P400 Electric', 18.0],
    ['High Speed Automatic Letter Opener', 17.0],
  ];
  s.addChart(pres.ChartType.bar, [
    { name: 'Sales', labels: top10.map(t => t[0]), values: top10.map(t => t[1]) },
  ], {
    x: 0.5, y: 1.0, w: 5.6, h: 4.0, barDir: 'bar',
    showTitle: true, title: 'Top 10 Products by Sales ($K)', titleFontFace: '+mn-lt', titleFontSize: 13, titleColor: H.dk1,
    chartColors: [H.dk1],
    catAxisLabelColor: H.dk2, valAxisLabelColor: H.dk2, catAxisLabelFontFace: '+mn-lt', valAxisLabelFontFace: '+mn-lt',
    catAxisLabelFontSize: 9, valAxisLabelFontSize: 9,
    catGridLine: { style: 'none' }, valGridLine: { color: H.lt2, size: 0.5 },
    showLegend: false,
    showValue: true, dataLabelPosition: 'outEnd', dataLabelColor: H.dk2, dataLabelFontSize: 9, dataLabelFontFace: '+mn-lt',
  });
  const cats = [
    ['Technology', '836.2K in sales, 145.5K in profit, 17.4% margin'],
    ['Office Supplies', '719.0K in sales, 122.5K in profit, 17.0% margin'],
    ['Furniture', '742.0K in sales, 18.5K in profit, 2.5% margin'],
  ];
  cats.forEach((c, i) => {
    const y = 1.0 + i * 1.4;
    s.addShape(pres.ShapeType.roundRect, { x: 6.3, y, w: 3.2, h: 1.25, fill: { color: i === 2 ? H.lt2 : 'FFFFFF' }, rectRadius: 0.05, line: i === 2 ? { type: 'none' } : { color: H.lt2, width: 1 } });
    s.addText(c[0], { x: 6.45, y: y + 0.1, w: 2.9, h: 0.3, fontSize: 12, bold: true, color: H.dk1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
    s.addText(c[1], { x: 6.45, y: y + 0.4, w: 2.9, h: 0.8, fontSize: 10, color: H.dk2, fontFace: '+mn-lt', isTextBox: true, margin: 0 });
  });
  s.addText('Technology and Office Supplies drive nearly all profit; Furniture is high-revenue, low-margin.', { x: 6.3, y: 5.05, w: 3.2, h: 0.3, fontSize: 8, color: H.accent6, fontFace: '+mn-lt', italic: true, isTextBox: true, margin: 0 });
  s.addNotes('Top 10 products by sales: Canon imageCLASS 2200 leads at 61.6K, followed by Fellowes and Cisco products. Category margins: Technology 17.4%, Office Supplies 17.0%, Furniture 2.5%.');

  // ---- 5. Profit Drivers & Risk Factors ----
  pres.addSection({ title: 'Profit Drivers & Risk' });
  s = pres.addSlide({ masterName: 'Content' });
  s.addText('Profit Drivers & Risk Factors', { x: 0.5, y: 0.35, w: 9, h: 0.5, fontSize: 26, bold: true, color: H.dk1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
  s.addChart(pres.ChartType.bar, [
    { name: 'Profit', labels: ['0%', '10–20%', '30–40%', '50–60%', '70–80%'], values: [321.0, 100.8, -38.3, -26.5, -70.6] },
  ], {
    x: 0.5, y: 1.0, w: 5.6, h: 4.0, barDir: 'col',
    showTitle: true, title: 'Profit by Discount Band ($K)', titleFontFace: '+mn-lt', titleFontSize: 13, titleColor: H.dk1,
    chartColors: [H.dk1],
    catAxisLabelColor: H.dk2, valAxisLabelColor: H.dk2, catAxisLabelFontFace: '+mn-lt', valAxisLabelFontFace: '+mn-lt',
    catAxisLabelFontSize: 10, valAxisLabelFontSize: 10,
    catGridLine: { style: 'none' }, valGridLine: { color: H.lt2, size: 0.5 },
    showLegend: false,
    showValue: true, dataLabelPosition: 'outEnd', dataLabelColor: H.dk2, dataLabelFontSize: 9, dataLabelFontFace: '+mn-lt',
  });
  s.addText('Discounts above 30% never pay for themselves: about -135K in aggregate annual loss. Zero-discount orders carry 47% of all sales and 147% of total profit.', { x: 6.3, y: 1.0, w: 3.2, h: 1.5, fontSize: 12, color: H.dk2, fontFace: '+mn-lt', isTextBox: true, margin: 0 });
  s.addText('Shipment cost is a second-order drag: Standard Class is 59% of sales with 12.1% margin; First/Same-Day are small but pricier per unit.', { x: 6.3, y: 2.7, w: 3.2, h: 1.5, fontSize: 12, color: H.dk2, fontFace: '+mn-lt', isTextBox: true, margin: 0 });
  s.addText('Risk: heavy discounting on 30%+ bands, and Furniture margins of 2.5% erode any gains.', { x: 6.3, y: 4.4, w: 3.2, h: 0.8, fontSize: 11, color: H.dk2, bold: true, fontFace: '+mn-lt', isTextBox: true, margin: 0 });
  s.addNotes('Every order discounted 30% or more loses money: 30–40% costs about -38K, 50–60% about -26K, and 70–80% about -71K. Shipping: Standard Class carries most volume; First/Same Day are small but pricier. Total discount loss: ~ -135K.');

  // ---- 6. Recommendations ----
  pres.addSection({ title: 'Recommendations' });
  s = pres.addSlide({ masterName: 'Close' });
  s.addText('Recommendations', { x: 0.5, y: 0.5, w: 9, h: 0.6, fontSize: 28, bold: true, color: H.lt1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
  const recs = [
    ['1', 'Protect the zero-discount price band', 'It generates 422K of the 286K net profit. Keep list pricing firm on high-margin SKUs and cap promotional depth at 20%.'],
    ['2', 'Block 30%+ discounts in the merchandising workflow', 'About 135K of annual losses come from 30%+ bands. Require manager sign-off for discounts above 20%.'],
    ['3', 'Fix Furniture economics', 'Furniture is 32% of sales but earns only 2.5% margin. Renegotiate vendor pricing, reduce deep-discount clearance, or de-emphasize the category.'],
    ['4', 'Reinvest the West strength', 'West contributes 38% of profit. Grow technology distribution in West and investigate Central margin drivers.'],
  ];
  recs.forEach((r, i) => {
    const y = 1.3 + i * 1.05;
    s.addShape(pres.ShapeType.roundRect, { x: 0.5, y, w: 9, h: 0.9, fill: { color: H.dk2 }, rectRadius: 0.05, line: { type: 'none' } });
    s.addText(r[0], { x: 0.7, y: y + 0.05, w: 0.5, h: 0.8, fontSize: 26, bold: true, color: H.lt2, fontFace: '+mj-lt', align: 'center', isTextBox: true, margin: 0 });
    s.addText(r[1], { x: 1.35, y: y + 0.12, w: 7.8, h: 0.35, fontSize: 13, bold: true, color: H.lt1, fontFace: '+mj-lt', isTextBox: true, margin: 0 });
    s.addText(r[2], { x: 1.35, y: y + 0.45, w: 7.8, h: 0.4, fontSize: 10, color: H.lt2, fontFace: '+mn-lt', isTextBox: true, margin: 0 });
  });
  s.addNotes('Four actionable recommendations: 1) protect zero-discount, 2) cap discounts at 20%, 3) fix Furniture pricing, 4) reinvest in West. Each is a concrete, measurable next step.');

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('wrote', OUT);
})().catch((e) => { console.error(e); process.exit(1); });
