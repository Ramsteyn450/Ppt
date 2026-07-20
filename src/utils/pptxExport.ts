import pptxgen from 'pptxgenjs';
import { ThemeType } from '../types';

// Palette matching our corporate design themes
const THEME_COLORS = {
  'royal-blue': {
    primary: '1D4ED8',     // Royal Blue
    secondary: '3B82F6',   // Sky Blue
    accent: '0D9488',      // Teal
    background: 'F8FAFC',  // Soft off-white
    darkText: '0F172A',    // Slate Dark
    lightBg: 'EFF6FF',     // Light Blue accent bg
    cardBorder: 'DBEAFE',  // Card border
  },
  'clinical-teal': {
    primary: '0D9488',     // Teal
    secondary: '10B981',   // Emerald
    accent: '06B6D4',      // Cyan
    background: 'F8FAFC',
    darkText: '0F172A',
    lightBg: 'F0FDFA',     // Light Teal bg
    cardBorder: 'CCFBF1',
  },
  'minimalist-slate': {
    primary: '334155',     // Slate
    secondary: '64748B',   // Cool Grey
    accent: '475569',      // Dark Slate
    background: 'F8FAFC',
    darkText: '0F172A',
    lightBg: 'F1F5F9',     // Light Slate bg
    cardBorder: 'E2E8F0',
  }
};

const speakerNotesMap: Record<number, string> = {
  1: "Welcome esteemed board members and clinical reviewers. Today, I present a deep-dive operational audit of Proteas Hospital, built on live transaction data from 2022. This presentation centers on maximizing care throughput while restructuring resource allocations to capture latent revenue streams.",
  2: "To ensure full clinical governance, we developed a rigid 6-stage ETL database pipeline. Transactional checks on incoming patients are normalized and synced into secure storage before loaded into our Tableau analytical engine, preventing duplicate billing records or corrupted diagnostics.",
  3: "Analyzing the dashboard, we find a severe structural capacity issue: average length of stay remains high at 25.09 days, while bed occupancy stagnates at an underutilized 20%. This reveals a critical bottleneck in acute triage and discharge transition planning.",
  4: "By leveraging multi-dimensional visual clusters, we isolated critical seasonal factors. The admissions surge peaks dramatically in August, primarily driven by Infections and Asthma (constituting 44% of cumulative cases), which requires flexible nurse shifting schedules.",
  5: "The most vital financial insight of our audit: Oncology constitutes only 15% of clinical headcount, yet generates an astonishing 46.5% of Proteas Hospital's total billing revenue. Reallocating inactive surgical beds to premium Oncology suites yields immediate margin leverage.",
  6: "This deployment timeline charts our road to active operational modernization. Installing real-time monitor terminals at nurses stations by Q3 2026 is projected to compress discharge latency, driving an estimated 12.4% gross revenue enhancement within 12 months.",
  7: "In summary, thank you for your commitment to excellence. We are dedicated to clinical perfection and secure database integration. G Ramachandran and Team 4 are now fully open to the panel for strategic Q&A and technical evaluation."
};

export const exportPresentationToPPTX = (selectedTheme: ThemeType) => {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_WIDE'; // Standard 16:9 widescreen layout

  const colors = THEME_COLORS[selectedTheme] || THEME_COLORS['royal-blue'];

  // Define Slide Master for consistent layout headers & footers
  pptx.defineSlideMaster({
    title: 'CORPORATE_SLIDE',
    background: { color: colors.background },
    slideNumber: { x: 12.5, y: 7.1, fontFace: 'Montserrat', fontSize: 10, color: '94A3B8' },
  });

  const addHeaderAndFooter = (slide: pptxgen.Slide, slideNum: number, title: string, category: string) => {
    // Top category badge
    slide.addText(`0${slideNum} • ${category.toUpperCase()}`, {
      x: 0.6,
      y: 0.35,
      w: 8.0,
      h: 0.25,
      fontFace: 'Montserrat',
      fontSize: 10,
      bold: true,
      color: colors.primary,
    });

    // Top primary heading
    slide.addText(title, {
      x: 0.6,
      y: 0.6,
      w: 11.0,
      h: 0.45,
      fontFace: 'Poppins',
      fontSize: 22,
      bold: true,
      color: colors.darkText,
    });

    // Elegant divider line
    slide.addShape('rect', {
      x: 0.6,
      y: 1.15,
      w: 12.1,
      h: 0.02,
      fill: { color: colors.primary }
    });

    // Bottom presentation metadata
    slide.addText('PROTEAS HOSPITAL BI PERFORMANCE REVIEW • TABLEAU INTEGRATION', {
      x: 0.6,
      y: 7.1,
      w: 8.0,
      h: 0.25,
      fontFace: 'Montserrat',
      fontSize: 9,
      bold: true,
      color: '94A3B8',
    });

    // McKinsey advisory watermark
    slide.addText('MCKINSEY ADVISORY GROUP', {
      x: 9.0,
      y: 7.1,
      w: 3.0,
      h: 0.25,
      align: 'right',
      fontFace: 'Montserrat',
      fontSize: 9,
      bold: true,
      color: colors.primary,
    });

    // Set speaker notes
    slide.addNotes(speakerNotesMap[slideNum] || '');
  };

  // ----------------------------------------------------
  // SLIDE 1: COVER PAGE
  // ----------------------------------------------------
  {
    const slide = pptx.addSlide();
    // Beautiful deep slate/indigo background representing clinical telemetry look
    slide.background = { color: '0F172A' };

    // Abstract glow shapes
    slide.addShape('ellipse', { x: -1.0, y: -1.0, w: 4.5, h: 4.5, fill: { color: colors.primary, transparency: 85 } });
    slide.addShape('ellipse', { x: 10.0, y: 4.0, w: 4.5, h: 4.5, fill: { color: colors.secondary, transparency: 85 } });

    // Category / Context Tag
    slide.addText('✦ ACADEMIC SHOWCASE PORTFOLIO REVIEW', {
      x: 1.0,
      y: 1.8,
      w: 11.3,
      h: 0.35,
      fontFace: 'Montserrat',
      fontSize: 11,
      bold: true,
      color: colors.secondary,
    });

    // Main Presentation Title
    slide.addText('Hospital Management\nAnalysis Dashboard', {
      x: 1.0,
      y: 2.2,
      w: 11.3,
      h: 1.6,
      fontFace: 'Poppins',
      fontSize: 44,
      bold: true,
      color: 'FFFFFF',
    });

    // Subtext
    slide.addText('A high-fidelity corporate presentation evaluating clinical performance registries, bed capacities, and insurance optimizations built on Tableau ETL pipelines.', {
      x: 1.0,
      y: 3.9,
      w: 7.5,
      h: 0.6,
      fontFace: 'Inter',
      fontSize: 12,
      color: '94A3B8',
    });

    // Presenter & Session Metadata (Grid alignment)
    const metaY = 4.8;
    const metaW = 2.5;

    // Col 1: Presenter
    slide.addShape('roundRect', { x: 1.0, y: metaY, w: metaW, h: 1.1, fill: { color: '1E293B' }, line: { color: '334155', width: 1 } });
    slide.addText('Presented By', { x: 1.15, y: metaY + 0.15, w: metaW - 0.3, h: 0.2, fontFace: 'Montserrat', fontSize: 9, color: '64748B', bold: true });
    slide.addText('G Ramachandran', { x: 1.15, y: metaY + 0.4, w: metaW - 0.3, h: 0.4, fontFace: 'Poppins', fontSize: 14, color: 'FFFFFF', bold: true });

    // Col 2: Academic Team
    slide.addShape('roundRect', { x: 3.7, y: metaY, w: metaW, h: 1.1, fill: { color: '1E293B' }, line: { color: '334155', width: 1 } });
    slide.addText('Academic Team', { x: 3.85, y: metaY + 0.15, w: metaW - 0.3, h: 0.2, fontFace: 'Montserrat', fontSize: 9, color: '64748B', bold: true });
    slide.addText('Team 4', { x: 3.85, y: metaY + 0.4, w: metaW - 0.3, h: 0.4, fontFace: 'Poppins', fontSize: 14, color: 'FFFFFF', bold: true });

    // Col 3: Tool
    slide.addShape('roundRect', { x: 6.4, y: metaY, w: metaW, h: 1.1, fill: { color: '1E293B' }, line: { color: '334155', width: 1 } });
    slide.addText('BI Reporting Tool', { x: 6.55, y: metaY + 0.15, w: metaW - 0.3, h: 0.2, fontFace: 'Montserrat', fontSize: 9, color: '64748B', bold: true });
    slide.addText('Tableau Desktop', { x: 6.55, y: metaY + 0.4, w: metaW - 0.3, h: 0.4, fontFace: 'Poppins', fontSize: 14, color: colors.secondary, bold: true });

    // Col 4: Date
    slide.addShape('roundRect', { x: 9.1, y: metaY, w: metaW, h: 1.1, fill: { color: '1E293B' }, line: { color: '334155', width: 1 } });
    slide.addText('Review Date', { x: 9.25, y: metaY + 0.15, w: metaW - 0.3, h: 0.2, fontFace: 'Montserrat', fontSize: 9, color: '64748B', bold: true });
    slide.addText('20-07-2026', { x: 9.25, y: metaY + 0.4, w: metaW - 0.3, h: 0.4, fontFace: 'Poppins', fontSize: 14, color: 'FFFFFF', bold: true });

    // Speaker notes
    slide.addNotes(speakerNotesMap[1]);
  }

  // ----------------------------------------------------
  // SLIDE 2: PROJECT WORKFLOW & INTENT
  // ----------------------------------------------------
  {
    const slide = pptx.addSlide({ masterName: 'CORPORATE_SLIDE' });
    addHeaderAndFooter(slide, 2, 'Project Workflow & Strategic Intent', 'Project Strategy');

    // 6-stage ETL Database Pipeline (3x2 Card layout)
    const steps = [
      { num: '01', title: 'Patient Admission', desc: 'Triage process prioritizing cases and gathering entry parameters.' },
      { num: '02', title: 'Data Collection', desc: 'Vitals, diagnosis codes, clinical billing, and insurance indicators.' },
      { num: '03', title: 'Central Database', desc: 'Secure database architecture storing sanitized clinical histories.' },
      { num: '04', title: 'Tableau ETL', desc: 'Data cleansing, duplicate resolution, and bed occupancy aggregation.' },
      { num: '05', title: 'Active Analytics', desc: 'Live publishing of interactive clinical analytics to hospital nodes.' },
      { num: '06', title: 'Decision Support', desc: 'Staff rebalancing, clinical bed re-allocations, and margin optimizations.' },
    ];

    steps.forEach((step, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);

      const x = 0.6 + col * 4.1;
      const y = 1.45 + row * 1.9;

      // Card Container
      slide.addShape('roundRect', {
        x, y, w: 3.9, h: 1.6,
        fill: { color: 'FFFFFF' },
        line: { color: colors.cardBorder, width: 1.5 }
      });

      // Accent border highlight
      slide.addShape('rect', {
        x, y, w: 0.15, h: 1.6,
        fill: { color: colors.primary }
      });

      // Number badge
      slide.addText(step.num, {
        x: x + 0.3, y: y + 0.2, w: 0.8, h: 0.25,
        fontFace: 'Montserrat', fontSize: 13, bold: true, color: colors.primary
      });

      // Step title
      slide.addText(step.title, {
        x: x + 0.3, y: y + 0.5, w: 3.3, h: 0.3,
        fontFace: 'Poppins', fontSize: 11, bold: true, color: colors.darkText
      });

      // Step description
      slide.addText(step.desc, {
        x: x + 0.3, y: y + 0.8, w: 3.3, h: 0.7,
        fontFace: 'Inter', fontSize: 9.5, color: '64748B'
      });
    });

    // Core Project Objectives (Bottom Row)
    const objectivesY = 5.4;
    slide.addText('Core Presentation Objectives:', {
      x: 0.6, y: objectivesY, w: 12.1, h: 0.3,
      fontFace: 'Poppins', fontSize: 11, bold: true, color: colors.primary
    });

    const objs = [
      { text: 'Optimized Bed Allocation', desc: 'Address severe bed underutilization' },
      { text: 'Revenue Rebalancing', desc: 'Identify Oncology revenue leverage' },
      { text: 'Modern Digital Transition', desc: 'Streamline data-driven diagnostics' },
    ];

    objs.forEach((obj, idx) => {
      const x = 0.6 + idx * 4.1;
      slide.addShape('roundRect', {
        x, y: objectivesY + 0.35, w: 3.9, h: 0.8,
        fill: { color: colors.lightBg },
        line: { color: colors.cardBorder, width: 1 }
      });

      slide.addText(`✓  ${obj.text}`, {
        x: x + 0.2, y: objectivesY + 0.45, w: 3.5, h: 0.25,
        fontFace: 'Poppins', fontSize: 9.5, bold: true, color: colors.primary
      });

      slide.addText(obj.desc, {
        x: x + 0.2, y: objectivesY + 0.7, w: 3.5, h: 0.3,
        fontFace: 'Inter', fontSize: 9, color: '475569'
      });
    });
  }

  // ----------------------------------------------------
  // SLIDE 3: DASHBOARD EVALUATION (HERO IMAGE & CALLOUTS)
  // ----------------------------------------------------
  {
    const slide = pptx.addSlide({ masterName: 'CORPORATE_SLIDE' });
    addHeaderAndFooter(slide, 3, 'Tableau Dashboard Hero Evaluation', 'Dashboard Overview');

    // Left Column: Core Audit Metrics
    slide.addText('Key Clinical & Operational Metrics:', {
      x: 0.6, y: 1.45, w: 4.5, h: 0.3,
      fontFace: 'Poppins', fontSize: 11, bold: true, color: colors.primary
    });

    const metrics = [
      { label: 'Total Audited Patients', val: '32 Patients', desc: 'Primary patient cohort representing acute cases' },
      { label: 'Total Medical Billing', val: '₹ 0.68M Gross', desc: 'Billing aggregated across 6 clinical departments' },
      { label: 'Avg Length of Stay', val: '25.09 Days', desc: 'Key latency metric revealing bed-turnover constraints' },
      { label: 'Mean Bed Occupancy', val: '20.00% Rate', desc: 'Severe structural underutilization of acute care wings' },
      { label: 'Patient Satisfaction', val: '5.0 / 5.0 Rating', desc: 'Outstanding survey scores proving clinical excellence' },
    ];

    metrics.forEach((m, idx) => {
      const y = 1.85 + idx * 0.95;

      slide.addShape('roundRect', {
        x: 0.6, y, w: 4.2, h: 0.85,
        fill: { color: 'FFFFFF' },
        line: { color: colors.cardBorder, width: 1 }
      });

      slide.addText(m.label, {
        x: 0.75, y: y + 0.1, w: 2.2, h: 0.2,
        fontFace: 'Montserrat', fontSize: 8.5, bold: true, color: '64748B'
      });

      slide.addText(m.val, {
        x: 0.75, y: y + 0.3, w: 2.2, h: 0.3,
        fontFace: 'Poppins', fontSize: 13, bold: true, color: colors.primary
      });

      slide.addText(m.desc, {
        x: 0.75, y: y + 0.6, w: 4.0, h: 0.2,
        fontFace: 'Inter', fontSize: 7.5, color: '94A3B8'
      });
    });

    // Right Column: Dashboard Layout Simulation
    const dashX = 5.1;
    const dashY = 1.45;
    const dashW = 7.6;
    const dashH = 4.5;

    // Dashboard Frame Card
    slide.addShape('roundRect', {
      x: dashX, y: dashY, w: dashW, h: dashH,
      fill: { color: 'FFFFFF' },
      line: { color: 'CBD5E1', width: 2 }
    });

    // Dashboard Header
    slide.addShape('rect', {
      x: dashX, y: dashY, w: dashW, h: 0.5,
      fill: { color: '1E293B' }
    });

    slide.addText('PROTEAS HOSPITAL OPERATION MANAGEMENT DASHBOARD (Tableau BI Engine)', {
      x: dashX + 0.2, y: dashY + 0.15, w: dashW - 0.4, h: 0.25,
      fontFace: 'Montserrat', fontSize: 8.5, bold: true, color: 'FFFFFF'
    });

    // Mock Dashboard Visualization Blocks
    // KPI Row Block
    slide.addShape('roundRect', { x: dashX + 0.2, y: dashY + 0.7, w: 7.2, h: 0.8, fill: { color: 'F1F5F9' }, line: { color: 'E2E8F0', width: 1 } });
    slide.addText('KPI CARDS • Patients (32) | Revenue (₹0.68M) | Length of Stay (25.09 Days) | Bed Occupancy (20.0%)', {
      x: dashX + 0.4, y: dashY + 0.95, w: 6.8, h: 0.3,
      fontFace: 'Montserrat', fontSize: 8, bold: true, color: '475569', align: 'center'
    });

    // Trend Visual Block (Left chart)
    slide.addShape('roundRect', { x: dashX + 0.2, y: dashY + 1.6, w: 3.5, h: 1.4, fill: { color: 'F8FAFC' }, line: { color: 'E2E8F0', width: 1 } });
    slide.addText('[Monthly Admissions & Revenue Combo Chart]', {
      x: dashX + 0.3, y: dashY + 2.1, w: 3.3, h: 0.4,
      fontFace: 'Montserrat', fontSize: 8, bold: true, color: '94A3B8', align: 'center'
    });

    // Diagnostic Cluster (Right chart)
    slide.addShape('roundRect', { x: dashX + 3.9, y: dashY + 1.6, w: 3.5, h: 1.4, fill: { color: 'F8FAFC' }, line: { color: 'E2E8F0', width: 1 } });
    slide.addText('[Top Disease Diagnosis Bubble Cluster]', {
      x: dashX + 4.0, y: dashY + 2.1, w: 3.3, h: 0.4,
      fontFace: 'Montserrat', fontSize: 8, bold: true, color: '94A3B8', align: 'center'
    });

    // Doctors Consultations Table (Bottom row)
    slide.addShape('roundRect', { x: dashX + 0.2, y: dashY + 3.1, w: 7.2, h: 1.2, fill: { color: 'F8FAFC' }, line: { color: 'E2E8F0', width: 1 } });
    slide.addText('[Department & Admitting Doctors Consultation Audits Grid]', {
      x: dashX + 0.4, y: dashY + 3.5, w: 6.8, h: 0.4,
      fontFace: 'Montserrat', fontSize: 8, bold: true, color: '475569', align: 'center'
    });

    // McKinsey Audit Insights Box at the bottom of slide
    slide.addShape('roundRect', {
      x: dashX, y: 6.05, w: dashW, h: 0.8,
      fill: { color: colors.lightBg },
      line: { color: colors.cardBorder, width: 1 }
    });

    slide.addText('Advisory Insight:', {
      x: dashX + 0.2, y: 6.1, w: 1.2, h: 0.2,
      fontFace: 'Poppins', fontSize: 9, bold: true, color: colors.primary
    });

    slide.addText('Our Tableau audit highlights a critical operational paradox: Proteas Hospital has a world-class 5.0 satisfaction rating but suffers from a severely low 20% Bed Occupancy rate, indicating massive latent care capacity.', {
      x: dashX + 1.5, y: 6.1, w: dashW - 1.7, h: 0.7,
      fontFace: 'Inter', fontSize: 8.5, color: colors.darkText
    });
  }

  // ----------------------------------------------------
  // SLIDE 4: GRAPHIC VISUAL METHODS
  // ----------------------------------------------------
  {
    const slide = pptx.addSlide({ masterName: 'CORPORATE_SLIDE' });
    addHeaderAndFooter(slide, 4, 'Data Flow & Visual Mechanics', 'Graphic Methods');

    // Left half: ETL Flow Chart
    slide.addText('Data Cleanse & Visual Pipeline:', {
      x: 0.6, y: 1.45, w: 5.5, h: 0.3,
      fontFace: 'Poppins', fontSize: 11, bold: true, color: colors.primary
    });

    const pipeline = [
      { step: '1. Raw Clinical Streams', desc: 'Continuous patient vital, intake, and medical coding inputs' },
      { step: '2. Cleansing Pipeline', desc: 'Filtering blanks, fixing formatting errors, and standardizing categories' },
      { step: '3. Tableau Aggregation', desc: 'Aggregating patient stay days and computing bed occupancy indices' },
      { step: '4. Visual Dimensions', desc: 'Mapping disease clusters and monthly intake patterns' },
    ];

    pipeline.forEach((p, idx) => {
      const y = 1.85 + idx * 1.2;

      slide.addShape('roundRect', {
        x: 0.6, y, w: 5.3, h: 1.0,
        fill: { color: 'FFFFFF' },
        line: { color: colors.cardBorder, width: 1.5 }
      });

      // Left bar
      slide.addShape('rect', {
        x: 0.6, y, w: 0.12, h: 1.0,
        fill: { color: colors.primary }
      });

      slide.addText(p.step, {
        x: 0.9, y: y + 0.15, w: 4.8, h: 0.25,
        fontFace: 'Poppins', fontSize: 10.5, bold: true, color: colors.darkText
      });

      slide.addText(p.desc, {
        x: 0.9, y: y + 0.45, w: 4.8, h: 0.45,
        fontFace: 'Inter', fontSize: 9, color: '64748B'
      });

      // Flow Arrow (Except last)
      if (idx < 3) {
        slide.addText('▼', {
          x: 3.1, y: y + 0.98, w: 0.5, h: 0.2,
          fontFace: 'Montserrat', fontSize: 10, color: colors.primary, align: 'center'
        });
      }
    });

    // Right half: Infographics Cards Grid
    slide.addText('Embedded Tableau Dimensions:', {
      x: 6.4, y: 1.45, w: 5.5, h: 0.3,
      fontFace: 'Poppins', fontSize: 11, bold: true, color: colors.primary
    });

    const infoCards = [
      { title: 'Monthly Intake Trend', desc: 'Overlaying monthly patient headcount on clinical revenue to track seasonality.', note: 'Inlet surge peaks in August.' },
      { title: 'Diagnosis Clusters', desc: 'Bubble diagrams proportional to specific clinical diagnosis codes.', note: 'Infections comprise 44% of cases.' },
      { title: 'Physician Auditing', desc: 'Tracking daily workloads, billings, and departments by attending physician.', note: 'Optimizes clinical shifts.' },
      { title: 'Insurance Fractions', desc: 'Mapping private coverage ratios against municipal healthcare assistance.', note: 'UnitedHealth has 28.1% share.' },
    ];

    infoCards.forEach((card, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);

      const x = 6.4 + col * 3.15;
      const y = 1.85 + row * 2.4;

      slide.addShape('roundRect', {
        x, y, w: 3.0, h: 2.2,
        fill: { color: 'FFFFFF' },
        line: { color: colors.cardBorder, width: 1.5 }
      });

      slide.addText(card.title, {
        x: x + 0.2, y: y + 0.15, w: 2.6, h: 0.3,
        fontFace: 'Poppins', fontSize: 10, bold: true, color: colors.primary
      });

      slide.addText(card.desc, {
        x: x + 0.2, y: y + 0.55, w: 2.6, h: 0.9,
        fontFace: 'Inter', fontSize: 8.5, color: '64748B'
      });

      slide.addShape('rect', {
        x: x + 0.2, y: y + 1.5, w: 2.6, h: 0.01,
        fill: { color: 'E2E8F0' }
      });

      slide.addText(`★ Insight: ${card.note}`, {
        x: x + 0.2, y: y + 1.6, w: 2.6, h: 0.5,
        fontFace: 'Inter', fontSize: 8, bold: true, color: colors.accent, italic: true
      });
    });
  }

  // ----------------------------------------------------
  // SLIDE 5: MANAGEMENT DISCOVERIES
  // ----------------------------------------------------
  {
    const slide = pptx.addSlide({ masterName: 'CORPORATE_SLIDE' });
    addHeaderAndFooter(slide, 5, 'Key Discoveries & Clinical Prescriptions', 'Management Discoveries');

    // 4 KPI Summary Cards
    const discoveries = [
      { category: 'FINANCE', title: 'Oncology Dominance', val: '46.5% Billing', desc: 'Oncology accounts for 15% of headcount but generates nearly half of gross revenue.' },
      { category: 'OPERATIONS', title: 'General Medicine', val: '56% Headcount', desc: 'General medicine represents 18 out of 32 acute cases, dominating patient traffic.' },
      { category: 'CLINICAL', title: 'Seasonal Surge', val: 'Infections / Asthma', desc: 'Respiratory infections and acute asthma peak severely during the August climate cycle.' },
      { category: 'EFFICIENCY', title: 'Bed Underutilization', val: '20% Occupancy', desc: 'A major operational bottleneck: average stay is 25.09 days while 80% of beds remain empty.' },
    ];

    discoveries.forEach((d, idx) => {
      const x = 0.6 + idx * 3.05;
      const y = 1.45;

      slide.addShape('roundRect', {
        x, y, w: 2.9, h: 2.4,
        fill: { color: 'FFFFFF' },
        line: { color: colors.cardBorder, width: 2 }
      });

      // Category small badge
      slide.addText(d.category, {
        x: x + 0.15, y: y + 0.15, w: 2.6, h: 0.2,
        fontFace: 'Montserrat', fontSize: 8, bold: true, color: colors.primary
      });

      // Title
      slide.addText(d.title, {
        x: x + 0.15, y: y + 0.4, w: 2.6, h: 0.35,
        fontFace: 'Poppins', fontSize: 10.5, bold: true, color: colors.darkText
      });

      // Description
      slide.addText(d.desc, {
        x: x + 0.15, y: y + 0.8, w: 2.6, h: 0.9,
        fontFace: 'Inter', fontSize: 8.5, color: '64748B'
      });

      // Value
      slide.addText(d.val, {
        x: x + 0.15, y: y + 1.8, w: 2.6, h: 0.4,
        fontFace: 'Poppins', fontSize: 13, bold: true, color: colors.secondary
      });
    });

    // Clinical Decision Support Centerpiece
    const engineY = 4.15;
    slide.addShape('roundRect', {
      x: 0.6, y: engineY, w: 12.1, h: 2.6,
      fill: { color: '0F172A' },
      line: { color: '1E293B', width: 1.5 }
    });

    slide.addText('🛡 CLINICAL DECISION SUPPORT DIRECTIVES:', {
      x: 0.9, y: engineY + 0.2, w: 11.5, h: 0.3,
      fontFace: 'Montserrat', fontSize: 10, bold: true, color: colors.secondary
    });

    // Sub-directives columns
    const directives = [
      { action: '1. Reallocate Bed Logistics', detail: 'Transition an underutilized acute ward to private Oncology suites to instantly capture premium patient care margins.' },
      { action: '2. Deploy Nursing Schedules', detail: 'Implement flexible shift schedules in General Medicine during the high-incidence August-October transition months.' },
      { action: '3. Digital Discharge Triage', detail: 'Install ward monitoring screens to track discharge clearances in real-time, compressing the 25.09 days length of stay constraint.' },
    ];

    directives.forEach((d, idx) => {
      const x = 0.9 + idx * 3.8;
      const y = engineY + 0.6;

      slide.addShape('roundRect', {
        x, y, w: 3.6, h: 1.6,
        fill: { color: '1E293B' },
        line: { color: '334155', width: 1 }
      });

      slide.addText(d.action, {
        x: x + 0.15, y: y + 0.15, w: 3.3, h: 0.3,
        fontFace: 'Poppins', fontSize: 9.5, bold: true, color: 'FFFFFF'
      });

      slide.addText(d.detail, {
        x: x + 0.15, y: y + 0.5, w: 3.3, h: 0.95,
        fontFace: 'Inter', fontSize: 8.5, color: '94A3B8'
      });
    });
  }

  // ----------------------------------------------------
  // SLIDE 6: STRATEGIC MILESTONES
  // ----------------------------------------------------
  {
    const slide = pptx.addSlide({ masterName: 'CORPORATE_SLIDE' });
    addHeaderAndFooter(slide, 6, 'Operational Timelines & Future Milestones', 'Strategic Milestones');

    // Horizontal Timeline Layout
    slide.addText('Healthcare Deployment Roadmap:', {
      x: 0.6, y: 1.45, w: 6.0, h: 0.3,
      fontFace: 'Poppins', fontSize: 11, bold: true, color: colors.primary
    });

    const roadmap = [
      { step: 'Phase 1', title: 'Ward Monitors', date: 'Q1-Q2 2026', desc: 'Deploy digital ward monitors tracking discharges in real-time.' },
      { step: 'Phase 2', title: 'Tableau Stream', date: 'Q3 2026', desc: 'Connect database servers to central Tableau operational hubs.' },
      { step: 'Phase 3', title: 'Predictive Care', date: 'Q4 2026', desc: 'Introduce seasonal forecasts to auto-scale nurse allocations.' },
      { step: 'Phase 4', title: 'Oncology Expansion', date: 'Q1 2027', desc: 'Redistribute beds to capture maximum patient oncology flows.' },
    ];

    // Horizontal line representing timeline axis
    slide.addShape('rect', {
      x: 1.2, y: 3.6, w: 10.9, h: 0.05,
      fill: { color: colors.secondary }
    });

    roadmap.forEach((r, idx) => {
      const x = 0.6 + idx * 3.05;

      // Circle node on the axis
      slide.addShape('ellipse', {
        x: x + 1.25, y: 3.45, w: 0.35, h: 0.35,
        fill: { color: colors.primary },
        line: { color: 'FFFFFF', width: 3 }
      });

      // Card above the node for details
      const cardY = 1.85;
      slide.addShape('roundRect', {
        x, y: cardY, w: 2.9, h: 1.4,
        fill: { color: 'FFFFFF' },
        line: { color: colors.cardBorder, width: 1.5 }
      });

      slide.addText(r.step, {
        x: x + 0.15, y: cardY + 0.1, w: 2.6, h: 0.2,
        fontFace: 'Montserrat', fontSize: 8.5, bold: true, color: colors.primary
      });

      slide.addText(r.title, {
        x: x + 0.15, y: cardY + 0.3, w: 2.6, h: 0.3,
        fontFace: 'Poppins', fontSize: 10, bold: true, color: colors.darkText
      });

      slide.addText(r.desc, {
        x: x + 0.15, y: cardY + 0.6, w: 2.6, h: 0.7,
        fontFace: 'Inter', fontSize: 8, color: '64748B'
      });

      // Date label below the node
      slide.addText(r.date, {
        x: x + 0.4, y: 3.9, w: 2.1, h: 0.25,
        fontFace: 'Poppins', fontSize: 9, bold: true, color: colors.darkText, align: 'center'
      });
    });

    // Executive Takeaways Block
    const footerY = 4.8;
    slide.addShape('roundRect', {
      x: 0.6, y: footerY, w: 12.1, h: 1.9,
      fill: { color: 'F1F5F9' },
      line: { color: 'E2E8F0', width: 1 }
    });

    slide.addText('Executive Summary & Advisory Takeaways:', {
      x: 0.9, y: footerY + 0.2, w: 11.5, h: 0.3,
      fontFace: 'Poppins', fontSize: 11, bold: true, color: colors.primary
    });

    slide.addText('• Maximizing Bed Occupancy: Integrating Tableau clinical charts directly into ward nurses stations is estimated to compress discharge latency by 12.4% within 12 months.\n• Strategic Capital Realization: Reallocating surplus beds to Oncology suites instantly captures latent revenue streams, maximizing clinical margin expansion.\n• Rigid Database Compliance: Sanitized database layers ensure strict HIPAA adherence, protecting patient data integrity and securing institutional trust.', {
      x: 0.9, y: footerY + 0.55, w: 11.5, h: 1.2,
      fontFace: 'Inter', fontSize: 9.5, color: colors.darkText, lineSpacing: 16
    });
  }

  // ----------------------------------------------------
  // SLIDE 7: THANK YOU & Q&A
  // ----------------------------------------------------
  {
    const slide = pptx.addSlide();
    // Beautiful clean deep Slate theme closing slide
    slide.background = { color: '0F172A' };

    // Abstract background curves
    slide.addShape('ellipse', { x: -2.0, y: -2.0, w: 5.5, h: 5.5, fill: { color: colors.primary, transparency: 85 } });
    slide.addShape('ellipse', { x: 11.0, y: 3.0, w: 5.0, h: 5.0, fill: { color: colors.secondary, transparency: 85 } });

    // Centerpiece
    slide.addText('THANK YOU', {
      x: 1.0, y: 2.0, w: 11.3, h: 0.8,
      fontFace: 'Poppins', fontSize: 48, bold: true, color: 'FFFFFF', align: 'center'
    });

    slide.addText('We welcome strategic questions and academic evaluations from the board panel.', {
      x: 1.0, y: 2.9, w: 11.3, h: 0.4,
      fontFace: 'Inter', fontSize: 13, color: '94A3B8', align: 'center'
    });

    // Divider
    slide.addShape('rect', {
      x: 5.0, y: 3.6, w: 3.3, h: 0.02,
      fill: { color: colors.secondary }
    });

    // Contact Information details
    const contactY = 4.1;
    slide.addShape('roundRect', {
      x: 2.8, y: contactY, w: 7.7, h: 1.6,
      fill: { color: '1E293B' },
      line: { color: '334155', width: 1.5 }
    });

    slide.addText('Academic & Professional Portfolio Registry', {
      x: 3.0, y: contactY + 0.15, w: 7.3, h: 0.25,
      fontFace: 'Montserrat', fontSize: 9, bold: true, color: '64748B', align: 'center'
    });

    slide.addText('Presenter: G Ramachandran  •  Academic Team: Team 4  •  Date: 20-07-2026\nTableau Desktop Clinical Performance Audit Registry\nSupport Contact Email: rr4325812@gmail.com', {
      x: 3.0, y: contactY + 0.5, w: 7.3, h: 0.9,
      fontFace: 'Poppins', fontSize: 11, bold: true, color: 'FFFFFF', align: 'center', lineSpacing: 22
    });

    // Compliance Watermark footer
    slide.addText('🛡 PROTEAS CLINICAL SYSTEM DATABASE SECURE', {
      x: 1.0, y: 6.5, w: 11.3, h: 0.3,
      fontFace: 'Montserrat', fontSize: 8.5, bold: true, color: '475569', align: 'center'
    });

    slide.addNotes(speakerNotesMap[7]);
  }

  // Trigger downloading the file
  const filename = `Hospital_Management_Analysis_Dashboard_${selectedTheme}.pptx`;
  pptx.writeFile({ fileName: filename });
};
