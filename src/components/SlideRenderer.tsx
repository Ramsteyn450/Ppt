import React, { useState } from 'react';
import {
  HospitalBuildingIllustration,
  MedicalStaffIllustration,
  ECGHeartbeat,
  SparklesEffect,
  MedicalIcon,
} from './MedicalIllustrations';
import { DashboardMockup } from './DashboardMockup';
import { ThemeType, ZoomCallout, WorkflowStep, ObjectiveCard, KeyInsight, TimelineMilestone } from '../types';

interface SlideRendererProps {
  slideNumber: number;
  theme: ThemeType;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slideNumber, theme }) => {
  // Theme styling helpers
  const getThemeGradient = () => {
    switch (theme) {
      case 'clinical-teal':
        return 'from-teal-600 via-emerald-600 to-cyan-700';
      case 'minimalist-slate':
        return 'from-slate-700 via-slate-800 to-slate-900';
      case 'royal-blue':
      default:
        return 'from-blue-800 via-indigo-900 to-blue-950';
    }
  };

  const getThemeText = () => {
    switch (theme) {
      case 'clinical-teal':
        return 'text-teal-600';
      case 'minimalist-slate':
        return 'text-slate-700';
      case 'royal-blue':
      default:
        return 'text-blue-600';
    }
  };

  const getThemeBg = () => {
    switch (theme) {
      case 'clinical-teal':
        return 'bg-teal-50';
      case 'minimalist-slate':
        return 'bg-slate-100';
      case 'royal-blue':
      default:
        return 'bg-blue-50';
    }
  };

  const getThemeBorder = () => {
    switch (theme) {
      case 'clinical-teal':
        return 'border-teal-100';
      case 'minimalist-slate':
        return 'border-slate-200';
      case 'royal-blue':
      default:
        return 'border-blue-100';
    }
  };

  const getThemeButton = () => {
    switch (theme) {
      case 'clinical-teal':
        return 'bg-teal-600 hover:bg-teal-700 text-white';
      case 'minimalist-slate':
        return 'bg-slate-700 hover:bg-slate-800 text-white';
      case 'royal-blue':
      default:
        return 'bg-blue-600 hover:bg-blue-700 text-white';
    }
  };

  // ----------------------------------------------------
  // SLIDE 2 STATE & VARIABLES
  // ----------------------------------------------------
  const [selectedWorkflow, setSelectedWorkflow] = useState<string>('admission');
  
  const workflowSteps: WorkflowStep[] = [
    {
      id: 'admission',
      label: 'Patient Admission',
      description: 'Registration & classification',
      icon: 'admission',
      details: [
        'Triaging and allocating wards depending on severity',
        'Gathering demographic traits and initial symptoms',
        'Standardizing the initial intake forms across all shifts',
      ],
    },
    {
      id: 'collection',
      label: 'Data Collection',
      description: 'Continuous monitoring',
      icon: 'collection',
      details: [
        'Recording primary vitals, diagnostics, and doctor consultation outcomes',
        'Aggregating clinical billing amounts and drug prescriptions',
        'Documenting insurance coverage categories at entry',
      ],
    },
    {
      id: 'database',
      label: 'Hospital Database',
      description: 'Secure central registry',
      icon: 'database',
      details: [
        'Syncing transactional medical records securely on Firestore/Cloud SQL',
        'Insuring strict HIPAA adherence and patient record isolation',
        'Structuring normalized clinical files for fast querying pipelines',
      ],
    },
    {
      id: 'tableau',
      label: 'Tableau ETL',
      description: 'Data transformation',
      icon: 'tableau',
      details: [
        'Connecting the clinical server streams to Tableau analytics server',
        'Resolving duplicate dates, handling missing values, and formatting rates',
        'Pre-calculating Bed Occupancy rate and average Length of Stay',
      ],
    },
    {
      id: 'analytics',
      label: 'Active Analytics',
      description: 'Interactive visualization',
      icon: 'analytics',
      details: [
        'Publishing the interactive Tableau dashboard to clinical screens',
        'Providing filtering by admitting doctors, date ranges, and departments',
        'Reviewing key performance indices (KPIs) through high-contrast heatmaps',
      ],
    },
    {
      id: 'decision',
      label: 'Decision Making',
      description: 'Strategic deployment',
      icon: 'decision',
      details: [
        'Optimizing hospital staffing ratios depending on seasonal trends',
        'Redirecting low-revenue ward beds to higher demand specialties like Oncology',
        'Standardizing procedures to enhance medical care satisfaction to peak scores',
      ],
    },
  ];

  const objectiveCards: ObjectiveCard[] = [
    {
      id: 'obj1',
      title: 'Structural Utilization',
      description: 'Achieve optimized bed occupancy (targeting 75%+) by adjusting ward distributions dynamically.',
      icon: 'bed',
    },
    {
      id: 'obj2',
      title: 'Clinical Care Quality',
      description: 'Sustain perfect patient satisfaction (5.0/5.0) via automated post-discharge review surveys.',
      icon: 'star',
    },
    {
      id: 'obj3',
      title: 'Financial Alignment',
      description: 'Maximize clinic billing efficiencies by matching departmental revenue streams with insurance coverage.',
      icon: 'revenue',
    },
  ];

  // ----------------------------------------------------
  // SLIDE 3 STATE & VARIABLES
  // ----------------------------------------------------
  const [activeCallout, setActiveCallout] = useState<ZoomCallout>({
    id: 'patients',
    label: 'Total Patients',
    value: '32 Patients',
    change: '▼ -77.8%',
    isPositive: false,
    x: 10,
    y: 25,
    description: 'The patient volume is heavily segmented. General Medicine accounts for the absolute majority of admissions, emphasizing primary and systemic clinical demand.',
    chartType: 'line',
  });

  const calloutFormula = (id: string) => {
    switch (id) {
      case 'patients':
        return 'Formula: Count(Unique Admission_ID)';
      case 'revenue':
        return 'Formula: Sum(Daily Billing_Amount) - Administrative Deductibles';
      case 'stay':
        return 'Formula: Average(Discharge_Date - Admission_Date)';
      case 'occupancy':
        return 'Formula: (Occupied_Beds / Total_Available_Beds) * 100';
      case 'satisfaction':
        return 'Formula: Average(Patient_Survey_Rating [Scale 1-5])';
      default:
        return 'Formula: Computed Dimensions Aggregate';
    }
  };

  // ----------------------------------------------------
  // SLIDE 4 STATE & VARIABLES
  // ----------------------------------------------------
  const [selectedFlowStep, setSelectedFlowStep] = useState<number>(2); // Default to Tableau stage

  const flowSteps = [
    { num: 1, title: 'Raw Clinical Data', desc: 'Patient check-in records, vitals, billing journals, and diagnoses.' },
    { num: 2, title: 'Data Cleaning', desc: 'Standardizing dates, correcting empty doctor listings, and normalizing codes.' },
    { num: 3, title: 'Tableau ETL', desc: 'Loading processed medical records into the Tableau calculation engine.' },
    { num: 4, title: 'Dashboard Visuals', desc: 'Crafting responsive bubble diagrams, heatmaps, and combo trends.' },
    { num: 5, title: 'Medical Insights', desc: 'Distributing actionable reports to the Chief Medical Officer and boards.' },
  ];

  // ----------------------------------------------------
  // SLIDE 5 STATE & VARIABLES
  // ----------------------------------------------------
  const [activeSupportAction, setActiveSupportAction] = useState<string>('oncology');

  const keyInsights: KeyInsight[] = [
    {
      id: 'oncology',
      title: 'Highest Revenue Department',
      value: '₹ 0.32M (46.5%)',
      label: 'Oncology Service',
      recommendation: 'Expand Oncology outpatient clinics and secure oncology specialist pipelines to support premium high-value diagnostic streams.',
      icon: 'revenue',
      category: 'Finance',
    },
    {
      id: 'genmed',
      title: 'Highest Patient Department',
      value: '18 Patients (56%)',
      label: 'General Medicine',
      recommendation: 'Optimize nurse-to-patient staffing ratios in General Medicine to prevent medical staff burnout and reduce patient wait times.',
      icon: 'patients',
      category: 'Ops',
    },
    {
      id: 'diseases',
      title: 'Dominant Clinical Diseases',
      value: 'Infections & Asthma (44%)',
      label: 'Asthma & Infections',
      recommendation: 'Set up automated nebulizer and infectious quarantine centers in ER during peak seasonal transition months (Aug-Oct).',
      icon: 'steth',
      category: 'Clinical',
    },
    {
      id: 'bed_occ',
      title: 'Bed Occupancy Underutilization',
      value: '20.00% Average',
      label: 'Bed Capacity Area',
      recommendation: 'Transition a wing of surplus medical-surgical beds to specialized post-acute care or private hospice services to monetize idle real estate.',
      icon: 'bed',
      category: 'Efficiency',
    },
  ];

  // ----------------------------------------------------
  // SLIDE 7 STATE & VARIABLES
  // ----------------------------------------------------
  const [sparkleCount, setSparkleCount] = useState(0);
  const [showQAForm, setShowQAForm] = useState(false);
  const [submittedQuestion, setSubmittedQuestion] = useState(false);
  const [questionText, setQuestionText] = useState('');

  // ----------------------------------------------------
  // RENDER SLIDE 1: TITLE PAGE
  // ----------------------------------------------------
  if (slideNumber === 1) {
    return (
      <div className="relative min-h-[500px] flex flex-col lg:flex-row items-center justify-between p-6 sm:p-12 overflow-hidden bg-slate-900 rounded-3xl text-white">
        {/* Abstract futuristic medical glowing background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 opacity-100 z-0" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500 rounded-full filter blur-[120px] opacity-20" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-500 rounded-full filter blur-[120px] opacity-20" />

        {/* Dynamic heart lines background layer */}
        <div className="absolute top-1/4 left-0 w-full h-24 opacity-10 pointer-events-none z-0">
          <ECGHeartbeat color="#60a5fa" />
        </div>

        {/* Content Side */}
        <div className="relative z-10 lg:w-1/2 space-y-6 text-left">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-400/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-400 font-mono tracking-wider">
            <span>✦ COLLEGE PORTFOLIO REVIEW</span>
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping"></span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-black font-display tracking-tight leading-tight bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
              Hospital Management
              <span className="block text-blue-400 font-poppins">Analysis Dashboard</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-medium max-w-lg">
              A high-fidelity corporate presentation evaluating key clinical performance registers and insurance optimizations using advanced BI pipelines.
            </p>
          </div>

          {/* Premium Glass Title Card for metadata credentials */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl max-w-md grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="block text-slate-400 font-semibold mb-0.5">Presented By</span>
              <span className="font-extrabold text-white text-sm">G Ramachandran</span>
            </div>
            <div>
              <span className="block text-slate-400 font-semibold mb-0.5">Academic Team</span>
              <span className="font-extrabold text-white text-sm">Team 4</span>
            </div>
            <div>
              <span className="block text-slate-400 font-semibold mb-0.5">Reporting Tool</span>
              <span className="font-extrabold text-teal-400 text-sm flex items-center">
                <span className="mr-1.5">📊</span> Tableau Desktop
              </span>
            </div>
            <div>
              <span className="block text-slate-400 font-semibold mb-0.5">Review Date</span>
              <span className="font-extrabold text-white text-sm font-mono">20-07-2026</span>
            </div>
          </div>
        </div>

        {/* Big Illustration Side */}
        <div className="relative z-10 lg:w-[45%] mt-8 lg:mt-0 flex justify-center">
          <div className="relative w-full max-w-md p-2 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md shadow-2xl overflow-hidden">
            <HospitalBuildingIllustration />
            
            {/* Embedded Mini Heartbeat Indicator */}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-900/80 border border-slate-700/50 backdrop-blur-md p-3 rounded-xl flex items-center justify-between text-[11px]">
              <span className="font-bold flex items-center text-teal-400">
                <span className="w-2 h-2 rounded-full bg-teal-400 mr-2 animate-ping" />
                SYSTEM CONNECTED
              </span>
              <span className="text-slate-400 font-mono">ID: SECURE_CORE_2026</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER SLIDE 2: PROJECT OVERVIEW (INFOGRAPHIC & WORKFLOW)
  // ----------------------------------------------------
  if (slideNumber === 2) {
    return (
      <div className="min-h-[500px] flex flex-col space-y-6 text-left">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Slide 02 / Project Strategy</span>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight font-display">Project Workflow & Strategic Intent</h2>
          </div>
          <div className="text-xs font-semibold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-200 mt-2 sm:mt-0">
            Interactive Workflow Architecture
          </div>
        </div>

        {/* Interactive Workflow Node Diagram */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-md">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Click any node to explore the transactional analytics flow</h3>
          
          {/* Horizontal / Vertical Nodes container */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 relative z-10">
            {workflowSteps.map((step, idx) => {
              const isSelected = selectedWorkflow === step.id;
              return (
                <button
                  key={step.id}
                  id={`workflow-step-${step.id}`}
                  onClick={() => setSelectedWorkflow(step.id)}
                  className={`relative p-3 rounded-xl border-2 text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 border-blue-600 shadow-lg scale-102'
                      : 'bg-slate-50 border-slate-200 hover:border-blue-300 hover:bg-slate-100'
                  }`}
                >
                  {/* Number bubble */}
                  <div className={`absolute top-2 right-2 w-5 h-5 rounded-full text-[10px] font-bold font-mono flex items-center justify-center ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    0{idx + 1}
                  </div>

                  {/* Icon */}
                  <div className={`w-8 h-8 rounded-lg mb-2 flex items-center justify-center ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700'
                  }`}>
                    <MedicalIcon name={step.icon} className="w-4.5 h-4.5" />
                  </div>

                  <h4 className="text-xs font-black text-slate-800 leading-tight">{step.label}</h4>
                  <p className="text-[10px] text-slate-400 mt-1 font-medium line-clamp-1">{step.description}</p>
                </button>
              );
            })}
          </div>

          {/* Workflow detail display block */}
          {(() => {
            const currentObj = workflowSteps.find(s => s.id === selectedWorkflow);
            return (
              <div className="mt-4 p-4 rounded-xl bg-[#f8fafc] border border-slate-200/60 animate-fadeIn grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1 border-r border-slate-200/50 pr-4">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">Stage Overview</span>
                  <h4 className="text-lg font-black text-slate-800 mt-1">{currentObj?.label}</h4>
                  <p className="text-xs text-slate-500 mt-2">{currentObj?.description}</p>
                </div>
                <div className="md:col-span-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Technical Specifications</span>
                  <ul className="mt-2 space-y-1.5">
                    {currentObj?.details.map((detail, dIdx) => (
                      <li key={dIdx} className="text-xs text-slate-700 flex items-start">
                        <span className="text-blue-500 mr-2 mt-0.5">✓</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Objective Cards Row */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Principal Analytical Objectives</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {objectiveCards.map((obj) => (
              <div key={obj.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-start space-x-3 shadow-sm hover:shadow-md transition">
                <div className="p-2.5 bg-blue-100 text-blue-700 rounded-xl">
                  <MedicalIcon name={obj.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-wide">{obj.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{obj.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER SLIDE 3: DASHBOARD FEATURES (HERO AND ZOOM ZOOM)
  // ----------------------------------------------------
  if (slideNumber === 3) {
    return (
      <div className="min-h-[500px] flex flex-col space-y-6 text-left">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Slide 03 / Interactive Dashboard Overview</span>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight font-display">Tableau Dashboard Hero Evaluation</h2>
          </div>
          <div className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-200 mt-2 sm:mt-0 animate-pulse">
            🔍 Radar Zoom Mode Active
          </div>
        </div>

        {/* Dual Layout: Interactive Checklist + High-Fidelity Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Zoom Selector List */}
          <div className="lg:col-span-3 space-y-2 flex flex-col justify-between">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Metrics Explored</span>
              {[
                { id: 'patients', label: 'Total Patients', metric: '32 Patients', color: 'bg-blue-600' },
                { id: 'revenue', label: 'Total Revenue', metric: '₹ 0.68M', color: 'bg-teal-600' },
                { id: 'stay', label: 'Avg Length of Stay', metric: '25.09 Days', color: 'bg-orange-500' },
                { id: 'occupancy', label: 'Bed Occupancy', metric: '20.00%', color: 'bg-cyan-500' },
                { id: 'satisfaction', label: 'Satisfaction Rate', metric: '5.0 / 5.0', color: 'bg-yellow-500' },
                { id: 'filters', label: 'Interactive Filters Panel', metric: '6 Dimensions', color: 'bg-indigo-600' },
              ].map((item) => (
                <button
                  key={item.id}
                  id={`dashboard-selector-${item.id}`}
                  onClick={() => {
                    const c = [
                      { id: 'patients', label: 'Total Patients', value: '32', change: '▼ -77.8%', isPositive: false, x: 10, y: 25, description: 'The patient volume is heavily segmented. General Medicine accounts for the absolute majority of admissions, emphasizing primary and systemic clinical demand.', chartType: 'line' },
                      { id: 'revenue', label: 'Total Revenue', value: '₹ 0.68M', change: '▲ +14.2%', isPositive: true, x: 28, y: 25, description: 'Although Oncology handles fewer patients, it generates the highest individual share of revenue (46.5%) due to premium therapy services and specialized drug regimens.', chartType: 'gauge' },
                      { id: 'stay', label: 'Average Length of Stay', value: '25.09 Days', change: '▼ -77.8%', isPositive: true, x: 47, y: 25, description: 'Clinical length of stay is a vital efficiency metric. A stay of 25.09 days signals opportunity for discharge acceleration, patient triage, and post-acute home care transition.', chartType: 'line' },
                      { id: 'occupancy', label: 'Bed Occupancy Rate', value: '20.00%', change: '▼ -79.14%', isPositive: false, x: 65, y: 25, description: 'Bed occupancy rate indicates structural utilization. At 20%, the hospital has excessive idle capacity, suggesting scope to optimize ward allocations or expand outpatient services.', chartType: 'bar' },
                      { id: 'satisfaction', label: 'Patient Satisfaction', value: '5.0 / 5.0', change: '▲ +35.1%', isPositive: true, x: 84, y: 25, description: 'An outstanding satisfaction score of 5.0 (out of 5.0) reflects world-class care quality, compassionate medical attention, and robust post-treatment follow-up protocols.', chartType: 'text' },
                      { id: 'filters', label: 'Interactive Filters Panel', value: 'Six Dimensions', change: 'Active Toggles', isPositive: true, x: 50, y: 12, description: 'The dashboard supports multi-dimensional analysis filtering by Date Range, Department, Consulting Doctor, Admission Type, Gender, and Insurance Provider.', chartType: 'text' },
                    ].find(x => x.id === item.id) as ZoomCallout;
                    setActiveCallout(c);
                  }}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition text-xs cursor-pointer ${
                    activeCallout.id === item.id
                      ? 'bg-blue-50 border-blue-600 shadow-sm font-extrabold'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`}></span>
                    <span className="text-slate-800">{item.label}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 font-bold">{item.metric}</span>
                </button>
              ))}
            </div>

            {/* Magnifying Glassmorphism Advisory Card */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-widest text-teal-400 font-mono uppercase">Zoom Analytics</span>
                <span className="text-[9px] text-slate-500 font-mono font-bold">{calloutFormula(activeCallout.id)}</span>
              </div>
              <h4 className="text-xs font-black tracking-wide uppercase text-white border-b border-slate-800 pb-1.5 flex items-center justify-between">
                <span>{activeCallout.label}</span>
                <span className={`text-[10px] font-mono font-black ${activeCallout.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                  {activeCallout.change}
                </span>
              </h4>
              <p className="text-[11px] leading-relaxed text-slate-300">
                {activeCallout.description}
              </p>
            </div>
          </div>

          {/* Interactive Live Dashboard Render */}
          <div className="lg:col-span-9 flex flex-col justify-center">
            <DashboardMockup
              onCalloutSelect={(callout) => setActiveCallout(callout)}
              selectedCalloutId={activeCallout.id}
            />
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER SLIDE 4: VISUALIZATIONS USED (FLOWCHART & INFORGAPHICS)
  // ----------------------------------------------------
  if (slideNumber === 4) {
    return (
      <div className="min-h-[500px] flex flex-col space-y-6 text-left">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Slide 04 / Graphic Methods</span>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight font-display">Data Flow & Visual Mechanics</h2>
          </div>
          <div className="text-xs font-semibold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-200 mt-2 sm:mt-0">
            Fidelity of Tableau Dimensions
          </div>
        </div>

        {/* Dynamic Dual Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Data Flow Diagram (Left 5 Columns) */}
          <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">ETL Execution Pipeline</span>
              <h3 className="text-sm font-black text-slate-800 uppercase mt-1 mb-4">Pipeline: Raw Data to Boardroom Insight</h3>
              
              <div className="space-y-2">
                {flowSteps.map((step) => {
                  const isActive = selectedFlowStep === step.num;
                  return (
                    <button
                      key={step.num}
                      id={`flow-step-btn-${step.num}`}
                      onClick={() => setSelectedFlowStep(step.num)}
                      className={`w-full p-2.5 rounded-xl border-2 text-left transition flex items-center space-x-3 cursor-pointer ${
                        isActive
                          ? 'bg-blue-50 border-blue-600 shadow-sm'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center font-mono ${
                        isActive ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-700'
                      }`}>
                        {step.num}
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-800 leading-tight">{step.title}</h4>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation box for selected flow stage */}
            <div className="mt-4 p-4 rounded-xl bg-slate-900 text-slate-200 border border-slate-800 animate-fadeIn">
              <span className="text-[9px] font-bold text-teal-400 font-mono uppercase">Stage {selectedFlowStep} Protocol</span>
              <p className="text-xs mt-1.5 leading-relaxed text-slate-300">
                {flowSteps.find(s => s.num === selectedFlowStep)?.desc}
              </p>
            </div>
          </div>

          {/* Infographic Cards (Right 7 Columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Monthly Admissions', desc: 'A combo layout showing monthly intake volumes overlaid with gross billing to track operational seasonality trends.', icon: 'trend', insight: 'Peak intake in August correlates with high local climate transitions.' },
              { title: 'Top Disease Bubble Cluster', desc: 'An intuitive non-overlapping bubble cluster proportional to disease headcount share.', icon: 'collection', insight: 'Infectious and Asthma make up the largest blocks (44% aggregated).' },
              { title: 'Doctor Consultations', desc: 'A horizontal comparison bar outlining primary doctor involvement and shift allocations.', icon: 'steth', insight: 'Dr. Michael Smith dominates with 9 independent medical audits.' },
              { title: 'Insurance Segmentation', desc: 'A stacked horizontal distribution mapping private vs federal healthcare coverage ratios.', icon: 'revenue', insight: 'UnitedHealth holds 28.1% of patients, presenting premium auditing leverage.' },
            ].map((card, cIdx) => (
              <div key={cIdx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="flex items-center space-x-2.5 mb-2.5">
                    <div className="p-1.5 bg-blue-100 text-blue-700 rounded-lg">
                      <MedicalIcon name={card.icon} className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs font-black text-slate-800 uppercase tracking-wide">{card.title}</h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
                </div>
                
                <div className="mt-3 pt-2.5 border-t border-slate-200 text-[10px] text-teal-700 font-semibold italic flex items-center">
                  <span className="mr-1.5">⚡ Insight:</span> {card.insight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER SLIDE 5: KEY INSIGHTS (ACTIONABLE RECOMMENDATIONS)
  // ----------------------------------------------------
  if (slideNumber === 5) {
    return (
      <div className="min-h-[500px] flex flex-col space-y-6 text-left">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Slide 05 / Management Discoveries</span>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight font-display">Key Discoveries & Clinical Prescriptions</h2>
          </div>
          <div className="text-xs font-semibold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-200 mt-2 sm:mt-0">
            Analytical Discoveries Map
          </div>
        </div>

        {/* Dashboard Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {keyInsights.map((insight) => {
            const isSelected = activeSupportAction === insight.id;
            return (
              <button
                key={insight.id}
                id={`insight-card-${insight.id}`}
                onClick={() => setActiveSupportAction(insight.id)}
                className={`p-4 rounded-2xl border-2 text-left flex flex-col justify-between transition duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50 border-blue-600 shadow-md scale-102'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                      {insight.category}
                    </span>
                    <span className="text-xs">📊</span>
                  </div>
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-wide mb-1 leading-tight">{insight.title}</h3>
                  <p className="text-[10px] text-slate-400 font-bold">{insight.label}</p>
                </div>
                <div className="mt-4 text-xl font-black text-slate-800">{insight.value}</div>
              </button>
            );
          })}
        </div>

        {/* Decision Support central diagram */}
        <div className="p-5 bg-[#0f172a] rounded-2xl border border-slate-800 shadow-xl text-white">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest flex items-center">
              🛡 Clinical Decision Support Engine
            </span>
            <span className="text-[9px] text-slate-500 font-mono">Prescriptive Recommendation Matrix</span>
          </div>

          {(() => {
            const activeInsightObj = keyInsights.find(i => i.id === activeSupportAction);
            return (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center animate-fadeIn">
                {/* Visual Flow diagram of insight */}
                <div className="md:col-span-4 flex flex-col items-center justify-center bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center font-black mb-2 animate-pulse">
                    🔎
                  </div>
                  <h4 className="text-xs font-bold uppercase text-slate-300">{activeInsightObj?.title}</h4>
                  <div className="text-lg font-black text-teal-400 mt-1 font-mono">{activeInsightObj?.value}</div>
                </div>

                {/* Directive Recommendation */}
                <div className="md:col-span-8 text-left space-y-2">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">Directive Clinical Action</span>
                  <p className="text-sm font-extrabold text-white leading-snug">
                    "Execute immediately: {activeInsightObj?.recommendation}"
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded font-mono font-bold">
                      Impact: High Leverage
                    </span>
                    <span className="text-[10px] bg-teal-500/10 text-teal-300 border border-teal-500/20 px-2 py-0.5 rounded font-mono font-bold">
                      Stakeholders: Hospital Board, CMO
                    </span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER SLIDE 6: CONCLUSION (TIMELINE AND MILESTONES)
  // ----------------------------------------------------
  if (slideNumber === 6) {
    return (
      <div className="min-h-[500px] flex flex-col space-y-6 text-left">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Slide 06 / Strategic Milestones</span>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight font-display">Operational Timelines & Future Milestones</h2>
          </div>
          <div className="text-xs font-semibold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-200 mt-2 sm:mt-0">
            Healthcare Deployment Map
          </div>
        </div>

        {/* Timeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Timeline Cards (Left 8 Columns) */}
          <div className="lg:col-span-8 space-y-4">
            {[
              { id: 't1', step: 'Real-time Monitoring', time: 'Phase 1: Q1-Q2 2026', desc: 'Equipping ward nurses stations with active hospital statistics dashboards connected directly to patient logs.', impact: 'Drives operational transparency and immediate hazard reduction.' },
              { id: 't2', step: 'Interactive Tableau BI', time: 'Phase 2: Q3 2026', desc: 'Deploying custom Tableau Desktop licenses and training clinical operations heads on customized filtering dashboards.', impact: 'Enables quick department-level triage and cost center evaluations.' },
              { id: 't3', step: 'Prescriptive Insights', time: 'Phase 3: Q4 2026', desc: 'Applying predictive statistical calculations to forecast seasonal bed requirements (e.g. respiratory ward scaling).', impact: 'Decreases critical patient wait times by an estimated 22%.' },
              { id: 't4', step: 'Enhanced Care Efficiency', time: 'Phase 4: Q1 2027', desc: 'Completing bed redistribution programs by relocating 15 low-occupancy beds to specialized premium Oncology wings.', impact: 'Projects active clinical revenue improvement of 12.4%.' },
            ].map((milestone, idx) => (
              <div key={milestone.id} className="relative pl-8 sm:pl-10 before:absolute before:left-3.5 before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-200 last:before:hidden">
                {/* Timeline node dot */}
                <div className="absolute left-1.5 top-2.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow ring-2 ring-blue-100" />
                
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start gap-2 hover:shadow-sm transition">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-mono font-bold text-slate-400">0{idx + 1}</span>
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-wide">{milestone.step}</h4>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{milestone.desc}</p>
                  </div>
                  
                  <div className="sm:text-right min-w-36">
                    <span className="inline-block bg-blue-100 text-blue-800 text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider mb-1.5">
                      {milestone.time}
                    </span>
                    <p className="text-[10px] text-teal-700 font-semibold italic">{milestone.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Premium Illustration Side (Right 4 Columns) */}
          <div className="lg:col-span-4 bg-slate-900 rounded-3xl p-5 text-white flex flex-col justify-between border border-slate-800 shadow-xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-indigo-950 opacity-100 z-0" />
            
            <div className="relative z-10">
              <span className="text-[9px] font-bold text-teal-400 uppercase tracking-widest font-mono">Executive Advisory</span>
              <h3 className="text-sm font-black uppercase mt-1 mb-3">Key Strategic Takeaways</h3>
              <p className="text-[11px] leading-relaxed text-slate-300">
                Data-driven decisions represent the next paradigm of hospital administration. By coupling real-time bed registers with medical care surveys, hospitals can eliminate operational bottlenecks, secure capital compliance, and sustain maximum patient trust.
              </p>
            </div>

            <div className="relative z-10 mt-6 border-t border-slate-800 pt-4">
              <div className="flex items-center space-x-3">
                <div className="p-1.5 bg-teal-500/10 text-teal-400 rounded-lg">
                  🛡
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Clinical Compliance Approved</h4>
                  <p className="text-[9px] text-slate-400 font-mono">HIPAA & GDPR Standards Audited</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER SLIDE 7: THANK YOU (INTERACTIVE Q&A & CELEBRATION)
  // ----------------------------------------------------
  if (slideNumber === 7) {
    return (
      <div className="relative min-h-[500px] flex flex-col items-center justify-center text-center p-6 sm:p-12 overflow-hidden bg-slate-900 rounded-3xl text-white">
        {/* Dynamic heart lines background layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 opacity-100 z-0" />
        <div className="absolute top-1/4 left-0 w-full h-24 opacity-10 pointer-events-none z-0">
          <ECGHeartbeat color="#ef4444" />
        </div>

        {/* Floating Sparkles Vector Layer */}
        {Array.from({ length: sparkleCount }).map((_, i) => (
          <SparklesEffect
            key={i}
            className={`absolute`}
            style={{
              left: `${Math.random() * 80 + 10}%`,
              top: `${Math.random() * 80 + 10}%`,
              transform: `scale(${Math.random() * 0.6 + 0.4})`,
            }}
          />
        ))}

        <div className="relative z-10 max-w-xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-teal-500/10 border border-teal-400/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-teal-400 font-mono tracking-wider">
            <span>🎉 PRESENTATION COMPLETED</span>
            <button
              onClick={() => setSparkleCount((prev) => Math.min(prev + 3, 15))}
              className="ml-2 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 font-bold px-2 py-0.5 rounded text-[10px] uppercase transition cursor-pointer"
            >
              ✨ Sparkles
            </button>
          </div>

          <div className="space-y-2">
            <h1 className="text-5xl sm:text-6xl font-black font-display tracking-tight bg-gradient-to-r from-teal-300 via-sky-300 to-white bg-clip-text text-transparent">
              THANK YOU
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-medium">
              We welcome strategic questions and academic evaluations from the panel.
            </p>
          </div>

          {/* Cute animated Vector Doctors and Nurses */}
          <div className="py-4">
            <MedicalStaffIllustration className="max-w-xs mx-auto" />
          </div>

          {/* Academic Metadata footer box */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-left">
            <div>
              <span className="block text-slate-400 font-semibold mb-0.5">Presented By</span>
              <span className="font-extrabold text-white text-sm">G Ramachandran</span>
            </div>
            <div>
              <span className="block text-slate-400 font-semibold mb-0.5">Contact Email</span>
              <span className="font-extrabold text-teal-400 text-sm">rr4325812@gmail.com</span>
            </div>
            <div>
              <button
                onClick={() => setShowQAForm(!showQAForm)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3.5 py-2 rounded-xl text-xs uppercase shadow-lg transition cursor-pointer"
              >
                ❓ Submit a Question
              </button>
            </div>
          </div>

          {/* Dynamic Question and Answer input panel */}
          {showQAForm && (
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl text-left space-y-3 max-w-md mx-auto animate-fadeIn">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">Panelist Query Portal</span>
              {submittedQuestion ? (
                <div className="bg-teal-500/10 border border-teal-500/20 text-teal-400 p-3 rounded-xl text-xs font-bold text-center">
                  ✓ Question logged successfully! Dr. Ramachandran and Team 4 will coordinate responses.
                </div>
              ) : (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    placeholder="Enter clinical or financial query..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={() => setShowQAForm(false)}
                      className="text-xs text-slate-400 hover:text-slate-200 px-2 py-1"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        if (questionText.trim()) {
                          setSubmittedQuestion(true);
                        }
                      }}
                      className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold px-3 py-1 rounded-lg text-xs"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
};
