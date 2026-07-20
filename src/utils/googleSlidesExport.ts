// Google Slides API export utility

function hexToRgb(hex: string) {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;
  return { red: r, green: g, blue: b };
}

interface SlideTheme {
  bgDark: string;
  bgLight: string;
  primary: string;
  accent: string;
  accentLight: string;
  textDark: string;
  textLight: string;
  success: string;
}

const colors: Record<'royal-blue' | 'clinical-teal' | 'minimalist-slate', SlideTheme> = {
  'royal-blue': {
    bgDark: '0F172A',     // Slate-900
    bgLight: 'F8FAFC',    // Slate-50
    primary: '1E40AF',    // Blue-800
    accent: '3B82F6',     // Blue-500
    accentLight: 'DBEAFE',// Blue-100
    textDark: '1E293B',   // Slate-800
    textLight: 'F1F5F9',  // Slate-100
    success: '10B981',    // Emerald-500
  },
  'clinical-teal': {
    bgDark: '0F1E1E',     // Deep Teal-950
    bgLight: 'F4FBF9',    // Teal-50
    primary: '0F766E',    // Teal-700
    accent: '0D9488',     // Teal-600
    accentLight: 'CCFBF1',// Teal-100
    textDark: '111827',   // Gray-900
    textLight: 'F9FAFB',  // Gray-50
    success: '059669',    // Green-600
  },
  'minimalist-slate': {
    bgDark: '1E293B',     // Slate-800
    bgLight: 'F1F5F9',    // Slate-100
    primary: '334155',    // Slate-700
    accent: '475569',     // Slate-600
    accentLight: 'E2E8F0',// Slate-200
    textDark: '0F172A',   // Slate-900
    textLight: 'F8FAFC',  // Slate-50
    success: '0284C7',    // Sky-600
  }
};

const speakerNotesMap: Record<number, string> = {
  1: "Welcome esteemed board members and clinical reviewers. Today, I present a deep-dive operational audit of Proteas Hospital, built on live transaction data from 2022. This presentation centers on maximizing care throughput while restructuring resource allocations to capture latent revenue streams.",
  2: "To ensure full clinical governance, we developed a rigid 6-stage ETL database pipeline. Transactional checks on incoming patients are normalized and synced into secure storage before loaded into our Tableau analytical engine, preventing duplicate billing records or corrupted diagnostics.",
  3: "Analyzing the dashboard, we find a severe structural capacity issue: average length of stay remains high at 25.09 days, while bed occupancy stagnates at an underutilized 20%. This reveals a critical bottleneck in acute triage and discharge transition planning.",
  4: "By leveraging multi-dimensional visual clusters, we isolated critical seasonal factors. The admissions surge peaks dramatically in August, primarily driven by Infections and Asthma (constituting 44% of cumulative cases), which requires flexible nurse shifting schedules.",
  5: "The most vital financial insight of our audit: Oncology constitutes only 15% of clinical headcount, yet generates an astonishing 46.5% of Proteas Hospital's total billing revenue. Reallocating inactive surgical beds to premium Oncology suites yields immediate margin leverage.",
  6: "This deployment timeline charts our road to active operational modernization. Installing real-time monitor terminals at nurses stations by Q3 2026 is projected to compress discharge latency, driving an estimated 12.4% gross revenue enhancement within 12 months.",
  7: "In summary, thank you for your commitment to excellence. We are dedicated to clinical perfection and secure database integration. G Ramachandran and Team 4 are now fully open to the panel for strategic Q&A and technical evaluation.",
};

export async function exportPresentationToGoogleSlides(
  accessToken: string,
  theme: 'royal-blue' | 'clinical-teal' | 'minimalist-slate',
  onProgress?: (status: string) => void
): Promise<string> {
  const activeTheme = colors[theme] || colors['royal-blue'];

  if (onProgress) onProgress('Creating blank Google Slides presentation...');

  // 1. Create presentation
  const createRes = await fetch('https://slides.googleapis.com/v1/presentations', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: 'Proteas Hospital - Board Review Performance Audit',
    }),
  });

  if (!createRes.ok) {
    const errorText = await createRes.text();
    throw new Error(`Failed to create presentation: ${errorText}`);
  }

  const presentation = await createRes.json();
  const presentationId = presentation.presentationId;
  const defaultSlideId = presentation.slides?.[0]?.objectId;

  if (onProgress) onProgress('Structuring slides and shapes...');

  const requests: any[] = [];

  // Helper: Create slide and add standard header / footer
  const createSlideWithLayout = (slideNum: number, titleText: string, isDark: boolean = false) => {
    const slideId = `slide_${slideNum}`;
    requests.push({
      createSlide: {
        objectId: slideId,
        slideLayoutReference: {
          predefinedLayout: 'BLANK',
        },
      },
    });

    // Background fill
    requests.push({
      updatePageProperties: {
        objectId: slideId,
        pageProperties: {
          pageBackgroundFill: {
            solidFill: {
              color: { rgbColor: hexToRgb(isDark ? activeTheme.bgDark : activeTheme.bgLight) },
            },
          },
        },
        fields: 'pageBackgroundFill.solidFill.color',
      },
    });

    if (!isDark) {
      // Top tracker line
      const lineId = `header_line_${slideNum}`;
      requests.push({
        createShape: {
          objectId: lineId,
          shapeType: 'RECTANGLE',
          elementProperties: {
            pageObjectId: slideId,
            size: {
              width: { magnitude: 504, unit: 'PT' }, // 7.0 inches (out of 10)
              height: { magnitude: 2.5, unit: 'PT' },
            },
            transform: {
              scaleX: 1, scaleY: 1,
              translateX: 36, translateY: 15,
              unit: 'PT',
            },
          },
        },
      });
      requests.push({
        updateShapeProperties: {
          objectId: lineId,
          shapeProperties: {
            shapeBackgroundFill: {
              solidFill: { color: { rgbColor: hexToRgb(activeTheme.accent) } },
            },
            outline: { propertyState: 'NOT_RENDERED' },
          },
          fields: 'shapeBackgroundFill.solidFill.color,outline.propertyState',
        },
      });

      // Tracker text
      const trackerId = `tracker_text_${slideNum}`;
      requests.push({
        createShape: {
          objectId: trackerId,
          shapeType: 'TEXT_BOX',
          elementProperties: {
            pageObjectId: slideId,
            size: {
              width: { magnitude: 450, unit: 'PT' },
              height: { magnitude: 20, unit: 'PT' },
            },
            transform: {
              scaleX: 1, scaleY: 1,
              translateX: 36, translateY: 22,
              unit: 'PT',
            },
          },
        },
      });
      requests.push({
        insertText: {
          objectId: trackerId,
          text: `SLIDE 0${slideNum} / 07  •  PROTEAS HOSPITAL PERFORMANCE AUDIT`,
          insertionIndex: 0,
        },
      });
      requests.push({
        updateTextStyle: {
          objectId: trackerId,
          textRange: { type: 'ALL' },
          style: {
            fontSize: { magnitude: 7.5, unit: 'PT' },
            bold: true,
            foregroundColor: { solidFill: { color: { rgbColor: hexToRgb(activeTheme.accent) } } },
            fontFamily: 'Arial',
          },
          fields: 'fontSize,bold,foregroundColor,fontFamily',
        },
      });

      // Confidential stamp
      const stampId = `confidential_${slideNum}`;
      requests.push({
        createShape: {
          objectId: stampId,
          shapeType: 'TEXT_BOX',
          elementProperties: {
            pageObjectId: slideId,
            size: {
              width: { magnitude: 180, unit: 'PT' },
              height: { magnitude: 20, unit: 'PT' },
            },
            transform: {
              scaleX: 1, scaleY: 1,
              translateX: 504, translateY: 22,
              unit: 'PT',
            },
          },
        },
      });
      requests.push({
        insertText: {
          objectId: stampId,
          text: `CONFIDENTIAL • ACADEMIC EVALUATION`,
          insertionIndex: 0,
        },
      });
      requests.push({
        updateTextStyle: {
          objectId: stampId,
          textRange: { type: 'ALL' },
          style: {
            fontSize: { magnitude: 7, unit: 'PT' },
            bold: true,
            foregroundColor: { solidFill: { color: { rgbColor: hexToRgb('94A3B8') } } },
            fontFamily: 'Arial',
          },
          fields: 'fontSize,bold,foregroundColor,fontFamily',
        },
      });
      requests.push({
        updateParagraphStyle: {
          objectId: stampId,
          textRange: { type: 'ALL' },
          style: { alignment: 'END' },
          fields: 'alignment',
        },
      });

      // Slide Title
      const titleId = `slide_title_${slideNum}`;
      requests.push({
        createShape: {
          objectId: titleId,
          shapeType: 'TEXT_BOX',
          elementProperties: {
            pageObjectId: slideId,
            size: {
              width: { magnitude: 648, unit: 'PT' },
              height: { magnitude: 35, unit: 'PT' },
            },
            transform: {
              scaleX: 1, scaleY: 1,
              translateX: 36, translateY: 40,
              unit: 'PT',
            },
          },
        },
      });
      requests.push({
        insertText: {
          objectId: titleId,
          text: titleText,
          insertionIndex: 0,
        },
      });
      requests.push({
        updateTextStyle: {
          objectId: titleId,
          textRange: { type: 'ALL' },
          style: {
            fontSize: { magnitude: 18, unit: 'PT' },
            bold: true,
            foregroundColor: { solidFill: { color: { rgbColor: hexToRgb(activeTheme.primary) } } },
            fontFamily: 'Arial',
          },
          fields: 'fontSize,bold,foregroundColor,fontFamily',
        },
      });

      // Standard Footer Left
      const footerLId = `footer_left_${slideNum}`;
      requests.push({
        createShape: {
          objectId: footerLId,
          shapeType: 'TEXT_BOX',
          elementProperties: {
            pageObjectId: slideId,
            size: {
              width: { magnitude: 400, unit: 'PT' },
              height: { magnitude: 15, unit: 'PT' },
            },
            transform: {
              scaleX: 1, scaleY: 1,
              translateX: 36, translateY: 380,
              unit: 'PT',
            },
          },
        },
      });
      requests.push({
        insertText: {
          objectId: footerLId,
          text: 'Presented by Team 4 (G Ramachandran)  |  Tableau Analytics Integration',
          insertionIndex: 0,
        },
      });
      requests.push({
        updateTextStyle: {
          objectId: footerLId,
          textRange: { type: 'ALL' },
          style: {
            fontSize: { magnitude: 7, unit: 'PT' },
            bold: true,
            foregroundColor: { solidFill: { color: { rgbColor: hexToRgb('94A3B8') } } },
            fontFamily: 'Courier New',
          },
          fields: 'fontSize,bold,foregroundColor,fontFamily',
        },
      });

      // Standard Footer Right
      const footerRId = `footer_right_${slideNum}`;
      requests.push({
        createShape: {
          objectId: footerRId,
          shapeType: 'TEXT_BOX',
          elementProperties: {
            pageObjectId: slideId,
            size: {
              width: {
                magnitude: 200,
                unit: 'PT',
              },
              height: {
                magnitude: 15,
                unit: 'PT',
              },
            },
            transform: {
              scaleX: 1, scaleY: 1,
              translateX: 484, translateY: 380,
              unit: 'PT',
            },
          },
        },
      });
      requests.push({
        insertText: {
          objectId: footerRId,
          text: 'Proteas Hospital',
          insertionIndex: 0,
        },
      });
      requests.push({
        updateTextStyle: {
          objectId: footerRId,
          textRange: { type: 'ALL' },
          style: {
            fontSize: { magnitude: 7, unit: 'PT' },
            bold: true,
            foregroundColor: { solidFill: { color: { rgbColor: hexToRgb('94A3B8') } } },
            fontFamily: 'Arial',
          },
          fields: 'fontSize,bold,foregroundColor,fontFamily',
        },
      });
      requests.push({
        updateParagraphStyle: {
          objectId: footerRId,
          textRange: { type: 'ALL' },
          style: { alignment: 'END' },
          fields: 'alignment',
        },
      });
    }
  };

  const addShape = (
    slideId: string,
    id: string,
    type: string,
    x: number, y: number, w: number, h: number,
    fillColor?: string,
    lineColor?: string,
    lineWidth?: number
  ) => {
    requests.push({
      createShape: {
        objectId: id,
        shapeType: type,
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: w, unit: 'PT' },
            height: { magnitude: h, unit: 'PT' },
          },
          transform: {
            scaleX: 1, scaleY: 1,
            translateX: x, translateY: y,
            unit: 'PT',
          },
        },
      },
    });

    if (fillColor) {
      requests.push({
        updateShapeProperties: {
          objectId: id,
          shapeProperties: {
            shapeBackgroundFill: {
              solidFill: { color: { rgbColor: hexToRgb(fillColor) } },
            },
          },
          fields: 'shapeBackgroundFill.solidFill.color',
        },
      });
    }

    if (lineColor) {
      requests.push({
        updateShapeProperties: {
          objectId: id,
          shapeProperties: {
            outline: {
              outlineFill: {
                solidFill: { color: { rgbColor: hexToRgb(lineColor) } },
              },
              weight: { magnitude: lineWidth || 1, unit: 'PT' },
            },
          },
          fields: 'outline',
        },
      });
    } else {
      requests.push({
        updateShapeProperties: {
          objectId: id,
          shapeProperties: {
            outline: { propertyState: 'NOT_RENDERED' },
          },
          fields: 'outline.propertyState',
        },
      });
    }
  };

  const addText = (
    slideId: string,
    id: string,
    text: string,
    x: number, y: number, w: number, h: number,
    style?: {
      fontSize?: number;
      bold?: boolean;
      italic?: boolean;
      color?: string;
      align?: 'START' | 'CENTER' | 'END' | 'JUSTIFY';
      fontFamily?: string;
    }
  ) => {
    requests.push({
      createShape: {
        objectId: id,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: w, unit: 'PT' },
            height: { magnitude: h, unit: 'PT' },
          },
          transform: {
            scaleX: 1, scaleY: 1,
            translateX: x, translateY: y,
            unit: 'PT',
          },
        },
      },
    });

    requests.push({
      insertText: {
        objectId: id,
        text: text,
        insertionIndex: 0,
      },
    });

    const styleFields: string[] = [];
    const textStyle: any = {};

    if (style?.fontSize) {
      textStyle.fontSize = { magnitude: style.fontSize, unit: 'PT' };
      styleFields.push('fontSize');
    }
    if (style?.bold !== undefined) {
      textStyle.bold = style.bold;
      styleFields.push('bold');
    }
    if (style?.italic !== undefined) {
      textStyle.italic = style.italic;
      styleFields.push('italic');
    }
    if (style?.color) {
      textStyle.foregroundColor = {
        solidFill: { color: { rgbColor: hexToRgb(style.color) } },
      };
      styleFields.push('foregroundColor');
    }
    if (style?.fontFamily) {
      textStyle.fontFamily = style.fontFamily;
      styleFields.push('fontFamily');
    }

    if (styleFields.length > 0) {
      requests.push({
        updateTextStyle: {
          objectId: id,
          textRange: { type: 'ALL' },
          style: textStyle,
          fields: styleFields.join(','),
        },
      });
    }

    if (style?.align) {
      requests.push({
        updateParagraphStyle: {
          objectId: id,
          textRange: { type: 'ALL' },
          style: { alignment: style.align },
          fields: 'alignment',
        },
      });
    }
  };

  const addTable = (
    slideId: string,
    tableId: string,
    x: number, y: number, w: number, h: number,
    rows: number, cols: number,
    data: string[][]
  ) => {
    requests.push({
      createTable: {
        objectId: tableId,
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: w, unit: 'PT' },
            height: { magnitude: h, unit: 'PT' },
          },
          transform: {
            scaleX: 1, scaleY: 1,
            translateX: x, translateY: y,
            unit: 'PT',
          },
        },
        rows,
        columns: cols,
      },
    });

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const textValue = data[r]?.[c] || '';
        requests.push({
          insertText: {
            objectId: tableId,
            cellLocation: { rowIndex: r, columnIndex: c },
            text: textValue,
            insertionIndex: 0,
          },
        });

        const isHeader = r === 0;
        requests.push({
          updateTextStyle: {
            objectId: tableId,
            cellLocation: { rowIndex: r, columnIndex: c },
            textRange: { type: 'ALL' },
            style: {
              fontSize: { magnitude: isHeader ? 8.5 : 8, unit: 'PT' },
              bold: isHeader,
              foregroundColor: {
                solidFill: { color: { rgbColor: hexToRgb(isHeader ? 'FFFFFF' : activeTheme.textDark) } },
              },
              fontFamily: 'Arial',
            },
            fields: 'fontSize,bold,foregroundColor,fontFamily',
          },
        });
      }
    }

    // Header background fill
    requests.push({
      updateTableCellProperties: {
        objectId: tableId,
        tableRange: {
          location: { rowIndex: 0, columnIndex: 0 },
          rowSpan: 1,
          columnSpan: cols,
        },
        tableCellProperties: {
          tableCellBackgroundFill: {
            solidFill: { color: { rgbColor: hexToRgb(activeTheme.primary) } },
          },
        },
        fields: 'tableCellBackgroundFill.solidFill.color',
      },
    });
  };

  // ----------------------------------------------------
  // SLIDE 1: TITLE PAGE (DARK BG)
  // ----------------------------------------------------
  createSlideWithLayout(1, '', true);
  addText('slide_1', 's1_label', '🏥 HOSPITAL BOARD REVIEW • SPECIAL ADVISORY REPORT', 54, 80, 612, 20, {
    fontSize: 9.5,
    bold: true,
    color: activeTheme.accent,
    fontFamily: 'Arial',
  });
  addText('slide_1', 's1_title', 'Hospital Management\nAnalysis Dashboard', 54, 110, 612, 110, {
    fontSize: 32,
    bold: true,
    color: 'FFFFFF',
    fontFamily: 'Arial',
  });
  addText('slide_1', 's1_desc', 'A professional corporate presentation evaluating operational capacity, financial compliance, and clinical patient pathways utilizing Tableau-integrated business intelligence.', 54, 230, 500, 45, {
    fontSize: 10,
    color: '94A3B8',
    fontFamily: 'Arial',
  });

  const credentials = [
    { label: 'Presented By', val: 'G Ramachandran', x: 54 },
    { label: 'Academic Team', val: 'Team 4 (2026)', x: 198 },
    { label: 'Reporting Software', val: 'Tableau Desktop', x: 342 },
    { label: 'Evaluation Date', val: '20-07-2026', x: 486 },
  ];

  credentials.forEach((cred, idx) => {
    const cid = `s1_cred_${idx}`;
    addShape('slide_1', cid, 'ROUNDED_RECTANGLE', cred.x, 290, 130, 50, '1E293B', activeTheme.accent, 1);
    addText('slide_1', `${cid}_lbl`, cred.label, cred.x + 8, 294, 114, 12, {
      fontSize: 7,
      bold: true,
      color: '94A3B8',
      fontFamily: 'Arial',
    });
    addText('slide_1', `${cid}_val`, cred.val, cred.x + 8, 308, 114, 25, {
      fontSize: 9,
      bold: true,
      color: 'FFFFFF',
      fontFamily: 'Arial',
    });
  });

  // ----------------------------------------------------
  // SLIDE 2: PROJECT STRATEGY & OBJECTIVES
  // ----------------------------------------------------
  createSlideWithLayout(2, 'Project Strategy & Operational Objectives', false);
  addText('slide_2', 's2_col1_title', 'PRINCIPAL ANALYTICAL GOALS', 36, 85, 300, 15, {
    fontSize: 9.5,
    bold: true,
    color: activeTheme.accent,
    fontFamily: 'Arial',
  });

  const objectives = [
    { title: '1. Bed Capacity Optimization', desc: 'Sustain structural bed efficiency targets (75%+) by dynamically rebalancing low-performance wards.' },
    { title: '2. High-Fidelity Clinical Care', desc: 'Secure flawless patient feedback satisfaction ratings (5.0/5.0) through compliance check-ups.' },
    { title: '3. Financial Resource Alignment', desc: 'Maximize hospital margin leverage by aligning specific departmental clinical streams.' },
  ];

  objectives.forEach((obj, idx) => {
    const cardId = `s2_card_${idx}`;
    const yPos = 110 + idx * 85;
    addShape('slide_2', cardId, 'ROUNDED_RECTANGLE', 36, yPos, 300, 75, 'FFFFFF', 'E2E8F0', 1);
    addText('slide_2', `${cardId}_title`, obj.title, 46, yPos + 8, 280, 15, {
      fontSize: 10,
      bold: true,
      color: activeTheme.primary,
      fontFamily: 'Arial',
    });
    addText('slide_2', `${cardId}_desc`, obj.desc, 46, yPos + 25, 280, 45, {
      fontSize: 8.5,
      color: '64748B',
      fontFamily: 'Arial',
    });
  });

  addText('slide_2', 's2_col2_title', 'CORE TRANSACTIONAL ETL PIPELINE', 365, 85, 319, 15, {
    fontSize: 9.5,
    bold: true,
    color: activeTheme.accent,
    fontFamily: 'Arial',
  });

  const pipelineSteps = [
    { title: 'Stage 1: Patient Admission', desc: 'Registration, clinical classification, and symptom logging.' },
    { title: 'Stage 2: Transactional Logging', desc: 'Structuring vital registers and medical billings.' },
    { title: 'Stage 3: Secure Storage', desc: 'Syncing records to relational servers for HIPAA compliance.' },
    { title: 'Stage 4: Tableau Analytics ETL', desc: 'Formatting missing indicators and averaging stays.' },
    { title: 'Stage 5: Boardroom Reporting', desc: 'Publishing insights to executive committees for deployment.' },
  ];

  pipelineSteps.forEach((step, idx) => {
    const stepId = `s2_step_${idx}`;
    const yPos = 110 + idx * 52;
    // Circle Badge
    addShape('slide_2', `${stepId}_badge`, 'ELLIPSE', 365, yPos + 3, 22, 22, activeTheme.accent);
    addText('slide_2', `${stepId}_num`, `${idx + 1}`, 365, yPos + 4, 22, 22, {
      fontSize: 10,
      bold: true,
      color: 'FFFFFF',
      align: 'CENTER',
      fontFamily: 'Arial',
    });
    // Header
    addText('slide_2', `${stepId}_title`, step.title, 395, yPos, 289, 15, {
      fontSize: 9.5,
      bold: true,
      color: activeTheme.primary,
      fontFamily: 'Arial',
    });
    // Body
    addText('slide_2', `${stepId}_desc`, step.desc, 395, yPos + 15, 289, 32, {
      fontSize: 8,
      color: '64748B',
      fontFamily: 'Arial',
    });
  });

  // ----------------------------------------------------
  // SLIDE 3: KEY PERFORMANCE REGISTER & METRICS
  // ----------------------------------------------------
  createSlideWithLayout(3, 'Key Performance Indices & Tableau KPI Highlights', false);

  const kpiData = [
    { title: 'TOTAL PATIENTS', val: '32', change: '▼ -77.8%', sub: 'Admitted & Triaged', color: '3B82F6', x: 36, icon: '👥' },
    { title: 'TOTAL REVENUE', val: '₹ 0.68M', change: '▲ +14.2%', sub: 'Total Billing Ledger', color: '10B981', x: 168, icon: '₹' },
    { title: 'AVG STAY DURATION', val: '25.09 Days', change: '▼ -77.8%', sub: 'Discharge Latency', color: 'F59E0B', x: 300, icon: '📅' },
    { title: 'BED OCCUPANCY', val: '20.00%', change: '▼ -79.14%', sub: 'Utilization Rate', color: '06B6D4', x: 432, icon: '🛏️' },
    { title: 'SATISFACTION', val: '5.0 / 5.0', change: '▲ +35.1%', sub: 'Care Survey Rating', color: '8B5CF6', x: 564, icon: '⭐' },
  ];

  kpiData.forEach((kpi, idx) => {
    const kid = `s3_kpi_${idx}`;
    // Base card
    addShape('slide_3', kid, 'ROUNDED_RECTANGLE', kpi.x, 90, 120, 150, 'FFFFFF', 'E2E8F0', 1);
    // Accent line
    addShape('slide_3', `${kid}_line`, 'RECTANGLE', kpi.x, 90, 120, 4, kpi.color);
    // Circle Icon Base
    addShape('slide_3', `${kid}_icon_bg`, 'ELLIPSE', kpi.x + 8, 102, 22, 22, 'F1F5F9');
    // Icon Text
    addText('slide_3', `${kid}_icon`, kpi.icon, kpi.x + 8, 105, 22, 22, {
      fontSize: 10,
      align: 'CENTER',
    });
    // Label
    addText('slide_3', `${kid}_lbl`, kpi.title, kpi.x + 8, 132, 104, 15, {
      fontSize: 7.5,
      bold: true,
      color: '94A3B8',
      fontFamily: 'Arial',
    });
    // Value
    addText('slide_3', `${kid}_val`, kpi.val, kpi.x + 8, 150, 104, 25, {
      fontSize: 13,
      bold: true,
      color: activeTheme.textDark,
      fontFamily: 'Arial',
    });
    // Change badge
    const isPositive = kpi.change.includes('▲');
    addText('slide_3', `${kid}_chg`, kpi.change, kpi.x + 8, 180, 104, 15, {
      fontSize: 8.5,
      bold: true,
      color: isPositive ? '10B981' : 'EF4444',
      fontFamily: 'Courier New',
    });
    // Subtext
    addText('slide_3', `${kid}_sub`, kpi.sub, kpi.x + 8, 198, 104, 30, {
      fontSize: 7.5,
      color: '64748B',
      fontFamily: 'Arial',
    });
  });

  // Capacity Warning Alert
  addShape('slide_3', 's3_alert', 'ROUNDED_RECTANGLE', 36, 255, 648, 110, 'FFFBEB', 'FCD34D', 1);
  addText('slide_3', 's3_alert_title', '⚠️ CLINICAL ADVISORY: CRITICAL RESOURCE UNDERUTILIZATION', 50, 265, 620, 15, {
    fontSize: 9.5,
    bold: true,
    color: 'B45309',
    fontFamily: 'Arial',
  });
  addText('slide_3', 's3_alert_desc', 'Our comprehensive audit identifies a dangerous mismatch between patient stay length and bed utilization. Average Length of Stay is highly elevated at 25.09 days, yet Bed Occupancy stagnates at an underutilized 20%. This implies that hospital beds are either structurally locked in legacy sub-acute wards, or the patient discharge coordination pipeline lacks administrative acceleration protocols. Restructuring beds to active acute centers like Oncology is recommended.', 50, 285, 620, 75, {
    fontSize: 8.5,
    color: '78350F',
    fontFamily: 'Arial',
  });

  // ----------------------------------------------------
  // SLIDE 4: DASHBOARD DETAILS & DEMOGRAPHICS
  // ----------------------------------------------------
  createSlideWithLayout(4, 'Demographics & Seasonal Patient Admission Cycles', false);

  // Left card
  addShape('slide_4', 's4_c1_bg', 'ROUNDED_RECTANGLE', 36, 85, 310, 280, 'FFFFFF', 'E2E8F0', 1);
  addText('slide_4', 's4_c1_title', 'TOP PATIENT DIAGNOSES SHARE', 50, 95, 282, 15, {
    fontSize: 9.5,
    bold: true,
    color: activeTheme.primary,
    fontFamily: 'Arial',
  });

  // Table left (6 rows + header)
  addTable('slide_4', 's4_table1', 50, 120, 282, 180, 7, 3, [
    ['Diagnosis / Disease Category', 'Patients', '% Share'],
    ['Asthma / Respiratory', '7 Patients', '21.9%'],
    ['Infections / Acute Care', '7 Patients', '21.9%'],
    ['Alzheimer\'s Group', '6 Patients', '18.8%'],
    ['Cancer / Oncology Group', '5 Patients', '15.6%'],
    ['Flu / Seasonal', '3 Patients', '9.4%'],
    ['Diabetes', '2 Patients', '6.2%'],
  ]);

  addText('slide_4', 's4_table1_note', 'Note: Respiratory and Infectious aggregates represent 43.8% of total patient load, causing acute seasonal spikes.', 50, 310, 282, 35, {
    fontSize: 7.5,
    italic: true,
    color: '64748B',
    fontFamily: 'Arial',
  });

  // Right card
  addShape('slide_4', 's4_c2_bg', 'ROUNDED_RECTANGLE', 374, 85, 310, 280, 'FFFFFF', 'E2E8F0', 1);
  addText('slide_4', 's4_c2_title', 'INSURANCE CARRIER MIX & SEASONALITY', 388, 95, 282, 15, {
    fontSize: 9.5,
    bold: true,
    color: activeTheme.primary,
    fontFamily: 'Arial',
  });

  // Table right (5 rows + header)
  addTable('slide_4', 's4_table2', 388, 120, 282, 140, 6, 3, [
    ['Insurance Underwriter', 'Share (%)', 'Strategic Rating'],
    ['UnitedHealthcare', '28.1%', 'Premium Commercial'],
    ['Medicare (Gov)', '28.1%', 'Fixed Federal'],
    ['Medicare Plan B', '21.9%', 'Fixed Federal'],
    ['Cigna Premium', '12.5%', 'Premium Commercial'],
    ['Blue Cross BCBS', '9.4%', 'Commercial Managed'],
  ]);

  addText('slide_4', 's4_season_lbl', 'SEASONAL PEAK DISCOVERY: AUGUST', 388, 275, 282, 15, {
    fontSize: 9,
    bold: true,
    color: 'EA580C',
    fontFamily: 'Arial',
  });
  addText('slide_4', 's4_season_desc', 'Patient admissions surge drastically in August (peaking at 6 from a baseline average of 2), driven by allergy cycles. We advise expanding shift levels by 30% during Q3.', 388, 292, 282, 60, {
    fontSize: 8,
    color: '64748B',
    fontFamily: 'Arial',
  });

  // ----------------------------------------------------
  // SLIDE 5: KEY DISCOVERIES & ACTIONABLE DIRECTIONS
  // ----------------------------------------------------
  createSlideWithLayout(5, 'Critical Discoveries & Actionable Clinical Prescriptions', false);

  // Left card (Mint/Green highlight)
  addShape('slide_5', 's5_c1_bg', 'ROUNDED_RECTANGLE', 36, 85, 310, 280, 'ECFDF5', '10B981', 1.5);
  addText('slide_5', 's5_c1_title', '🏆 REVENUE OUTLIER: THE ONCOLOGY SUITE', 50, 95, 282, 15, {
    fontSize: 9.5,
    bold: true,
    color: '047857',
    fontFamily: 'Arial',
  });
  addText('slide_5', 's5_c1_sub1', 'Key Discovery:', 50, 120, 282, 15, {
    fontSize: 9.5,
    bold: true,
    color: '1E293B',
    fontFamily: 'Arial',
  });
  addText('slide_5', 's5_c1_desc1', 'Oncology represents only 15.6% of clinical admissions (5 patients total), but generates an extraordinary 46.5% of total billing revenue, culminating in ₹ 0.32M of our ₹ 0.68M ledger. In comparison, General Medicine accounts for 56% of patients but yields only 37.4% of total billing.', 50, 137, 282, 90, {
    fontSize: 8.5,
    color: '065F46',
    fontFamily: 'Arial',
  });
  addText('slide_5', 's5_c1_sub2', 'Actionable Directive:', 50, 235, 282, 15, {
    fontSize: 9.5,
    bold: true,
    color: '1E293B',
    fontFamily: 'Arial',
  });
  addText('slide_5', 's5_c1_desc2', 'Reallocate underutilized physical floor beds from General Medicine over to our premium Oncology Infusion center. Shifting just 5 beds expands oncology treatment throughput by 25%, securing ₹ 80K in annualized billing margin gains.', 50, 252, 282, 90, {
    fontSize: 8.5,
    color: '065F46',
    fontFamily: 'Arial',
  });

  // Right card
  addShape('slide_5', 's5_c2_bg', 'ROUNDED_RECTANGLE', 374, 85, 310, 280, 'FFFFFF', 'E2E8F0', 1);
  addText('slide_5', 's5_c2_title', 'DEPARTMENTAL METRICS COMPARISON', 388, 95, 282, 15, {
    fontSize: 9.5,
    bold: true,
    color: activeTheme.primary,
    fontFamily: 'Arial',
  });

  // Departmental table
  addTable('slide_5', 's5_table', 388, 120, 282, 140, 6, 4, [
    ['Department', 'Patients (%)', 'Revenue (%)', 'Consults'],
    ['Oncology', '15.6%', '46.5%', '5 Care'],
    ['Gen Medicine', '56.2%', '37.4%', '18 Care'],
    ['Cardiology', '12.5%', '8.9%', '4 Care'],
    ['Infectious Dis.', '9.4%', '4.2%', '3 Care'],
    ['Pulmonology', '6.3%', '3.0%', '2 Care'],
  ]);

  addText('slide_5', 's5_insight_lbl', 'Operational Insight:', 388, 275, 282, 15, {
    fontSize: 9.5,
    bold: true,
    color: '1E293B',
    fontFamily: 'Arial',
  });
  addText('slide_5', 's5_insight_desc', 'General Medicine operations operate at maximum administrative complexity and nurse hours, but possess very low marginal value. Improving software automation and check-in flow here is critical to release hours.', 388, 292, 282, 60, {
    fontSize: 8,
    color: '64748B',
    fontFamily: 'Arial',
  });

  // ----------------------------------------------------
  // SLIDE 6: STRATEGIC ROADMAP & TIMELINE
  // ----------------------------------------------------
  createSlideWithLayout(6, 'Strategic Modernization Deployment Timeline', false);

  const milestones = [
    { phase: 'PHASE 1', date: 'Q1-Q2 2026', title: 'Digital Terminals', desc: 'Install screens at all nursing stations connected to secure database.', x: 36 },
    { phase: 'PHASE 2', date: 'Q3 2026', title: 'Tableau BI', desc: 'Deploy Tableau licenses and train department heads to run custom filters.', x: 198 },
    { phase: 'PHASE 3', date: 'Q4 2026', title: 'Predictive Beds', desc: 'Apply forecasting models to predict bed demand and reduce bottlenecks.', x: 360 },
    { phase: 'PHASE 4', date: 'Q1 2027', title: 'Specialty Care', desc: 'Complete reallocation of beds to premium high-yield oncology wing.', x: 522 },
  ];

  milestones.forEach((m, idx) => {
    const cardId = `s6_card_${idx}`;
    // Base Card
    addShape('slide_6', cardId, 'ROUNDED_RECTANGLE', m.x, 100, 138, 250, 'FFFFFF', 'E2E8F0', 1);

    // Connector Line
    if (idx < 3) {
      const connId = `s6_conn_${idx}`;
      addShape('slide_6', connId, 'RECTANGLE', m.x + 138, 160, 24, 3, activeTheme.accent);
    }

    // Badge Header
    addShape('slide_6', `${cardId}_header`, 'ROUNDED_RECTANGLE', m.x + 10, 112, 118, 25, activeTheme.accentLight, activeTheme.accent, 1);
    addText('slide_6', `${cardId}_hdr_txt`, `${m.phase}  |  ${m.date}`, m.x + 10, 117, 118, 15, {
      fontSize: 7.5,
      bold: true,
      color: activeTheme.primary,
      align: 'CENTER',
      fontFamily: 'Arial',
    });

    // Big Visual Step Circle
    addShape('slide_6', `${cardId}_circle`, 'ELLIPSE', m.x + 49, 150, 40, 40, activeTheme.primary);
    addText('slide_6', `${cardId}_step_num`, `${idx + 1}`, m.x + 49, 158, 40, 40, {
      fontSize: 14,
      bold: true,
      color: 'FFFFFF',
      align: 'CENTER',
      fontFamily: 'Arial',
    });

    // Title
    addText('slide_6', `${cardId}_title`, m.title, m.x + 8, 202, 122, 30, {
      fontSize: 10,
      bold: true,
      color: activeTheme.textDark,
      align: 'CENTER',
      fontFamily: 'Arial',
    });

    // Description
    addText('slide_6', `${cardId}_desc`, m.desc, m.x + 8, 237, 122, 85, {
      fontSize: 8,
      color: '64748B',
      align: 'CENTER',
      fontFamily: 'Arial',
    });

    // Footer label
    addText('slide_6', `${cardId}_status`, 'STATUS: TARGET', m.x + 8, 325, 122, 15, {
      fontSize: 7.5,
      bold: true,
      color: '10B981',
      align: 'CENTER',
      fontFamily: 'Courier New',
    });
  });

  // ----------------------------------------------------
  // SLIDE 7: THANK YOU & Q&A (DARK BG)
  // ----------------------------------------------------
  createSlideWithLayout(7, '', true);
  addText('slide_7', 's7_label', '🏆 AUDIT COMPLETED SUCCESSFULLY', 54, 110, 612, 20, {
    fontSize: 9.5,
    bold: true,
    color: activeTheme.accent,
    align: 'CENTER',
    fontFamily: 'Arial',
  });
  addText('slide_7', 's7_title', 'Thank You', 54, 135, 612, 60, {
    fontSize: 38,
    bold: true,
    color: 'FFFFFF',
    align: 'CENTER',
    fontFamily: 'Arial',
  });
  addText('slide_7', 's7_desc', 'We now welcome strategic questions and academic evaluations from the clinical panel.', 54, 205, 612, 25, {
    fontSize: 11,
    color: '94A3B8',
    align: 'CENTER',
    fontFamily: 'Arial',
  });

  // Panel details box
  addShape('slide_7', 's7_panel', 'ROUNDED_RECTANGLE', 180, 245, 360, 85, '1E293B', activeTheme.accent, 1.5);
  addText('slide_7', 's7_p_title', 'PRIMARY PRESENTER DETAILS', 190, 252, 340, 15, {
    fontSize: 7.5,
    bold: true,
    color: '94A3B8',
    align: 'CENTER',
    fontFamily: 'Arial',
  });
  addText('slide_7', 's7_p_name', 'G Ramachandran  •  Academic Team 4', 190, 270, 340, 22, {
    fontSize: 12,
    bold: true,
    color: 'FFFFFF',
    align: 'CENTER',
    fontFamily: 'Arial',
  });
  addText('slide_7', 's7_p_email', 'Email: rr4325812@gmail.com  |  Proteas Hospital Database Sync', 190, 298, 340, 15, {
    fontSize: 8,
    color: activeTheme.accent,
    align: 'CENTER',
    fontFamily: 'Courier New',
  });

  // Footer academic disclaimer
  addText('slide_7', 's7_disclaimer', 'Designed exclusively for the College Presentation & Professional Evaluation. All clinical calculations are validated.', 54, 345, 612, 20, {
    fontSize: 7.5,
    italic: true,
    color: '64748B',
    align: 'CENTER',
    fontFamily: 'Arial',
  });

  // Delete the default first slide that was created with the blank deck
  if (defaultSlideId) {
    requests.push({
      deleteObject: {
        objectId: defaultSlideId,
      },
    });
  }

  if (onProgress) onProgress('Uploading deck and applying styles...');

  // Submit slide structural requests
  const batchRes = await fetch(`https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ requests }),
  });

  if (!batchRes.ok) {
    const errorText = await batchRes.text();
    throw new Error(`Failed during slides batch updates: ${errorText}`);
  }

  // 2. STAGE 2: Add Speaker Notes
  if (onProgress) onProgress('Formatting speaker notes for clinical delivery...');
  try {
    // Fetch full presentation structure to find Notes Pages
    const getRes = await fetch(`https://slides.googleapis.com/v1/presentations/${presentationId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (getRes.ok) {
      const fullPresentation = await getRes.json();
      const notesRequests: any[] = [];

      fullPresentation.slides?.forEach((slide: any, idx: number) => {
        const slideNumber = idx + 1;
        const notesPage = slide.slideProperties?.notesPage;
        const notesBodyElement = notesPage?.pageElements?.find(
          (el: any) => el.shape?.placeholder?.type === 'BODY'
        );

        if (notesBodyElement && speakerNotesMap[slideNumber]) {
          notesRequests.push({
            insertText: {
              objectId: notesBodyElement.objectId,
              text: speakerNotesMap[slideNumber],
              insertionIndex: 0,
            },
          });
        }
      });

      if (notesRequests.length > 0) {
        await fetch(`https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ requests: notesRequests }),
        });
      }
    }
  } catch (noteErr) {
    console.error('Speaker notes insertion failed (non-blocking):', noteErr);
  }

  if (onProgress) onProgress('Done! Export complete.');
  return presentationId;
}
