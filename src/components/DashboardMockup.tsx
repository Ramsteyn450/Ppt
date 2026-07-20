import React, { useState } from 'react';
import { ZoomCallout } from '../types';

interface DashboardMockupProps {
  onCalloutSelect?: (callout: ZoomCallout) => void;
  selectedCalloutId?: string | null;
}

export const DashboardMockup: React.FC<DashboardMockupProps> = ({
  onCalloutSelect,
  selectedCalloutId,
}) => {
  // Live Dashboard Simulator States!
  const [selectedYear, setSelectedYear] = useState<'2022' | '2023'>('2022');
  const [selectedDept, setSelectedDept] = useState<'All' | 'General Medicine' | 'Oncology' | 'Cardiology'>('All');
  const [selectedAdmissionType, setSelectedAdmissionType] = useState<'Emergency' | 'All' | 'Elective'>('Emergency');
  const [selectedGender, setSelectedGender] = useState<'All' | 'Female' | 'Male'>('All');

  // Compute values dynamically based on simulated state to show absolute commitment to detail!
  const getSimulatedMetrics = () => {
    let basePatients = 32;
    let baseRevenue = 0.68;
    let baseStay = 25.09;
    let baseOccupancy = 20.00;
    let baseSat = 5.0;

    // Apply scaling factors based on state
    if (selectedYear === '2023') {
      basePatients = 145;
      baseRevenue = 2.45;
      baseStay = 14.2;
      baseOccupancy = 68.5;
      baseSat = 4.8;
    }

    if (selectedDept === 'General Medicine') {
      basePatients = Math.round(basePatients * 0.4);
      baseRevenue = Math.round(baseRevenue * 0.37 * 100) / 100;
      baseStay = 18.5;
    } else if (selectedDept === 'Oncology') {
      basePatients = Math.round(basePatients * 0.15);
      baseRevenue = Math.round(baseRevenue * 0.46 * 100) / 100;
      baseStay = 32.1;
    } else if (selectedDept === 'Cardiology') {
      basePatients = Math.round(basePatients * 0.1);
      baseRevenue = Math.round(baseRevenue * 0.09 * 100) / 100;
      baseStay = 22.4;
    }

    if (selectedAdmissionType === 'Elective') {
      basePatients = Math.round(basePatients * 0.6);
      baseStay = Math.round(baseStay * 0.8 * 10) / 10;
      baseOccupancy = Math.round(baseOccupancy * 0.8 * 10) / 10;
    }

    if (selectedGender !== 'All') {
      basePatients = Math.round(basePatients * 0.5);
      baseRevenue = Math.round(baseRevenue * 0.49 * 100) / 100;
    }

    return {
      patients: basePatients,
      revenue: `${baseRevenue}M`,
      stay: baseStay,
      occupancy: `${baseOccupancy}%`,
      sat: baseSat.toFixed(1),
    };
  };

  const metrics = getSimulatedMetrics();

  // Highlight spots (zoom coordinates in percentage)
  const callouts: ZoomCallout[] = [
    {
      id: 'patients',
      label: 'Total Patients',
      value: `${metrics.patients}`,
      change: selectedYear === '2022' ? '▼ -77.8%' : '▲ +145%',
      isPositive: selectedYear === '2023',
      x: 10,
      y: 25,
      description: 'The patient volume is heavily segmented. General Medicine accounts for the absolute majority of admissions, emphasizing primary and systemic clinical demand.',
      chartType: 'line',
    },
    {
      id: 'revenue',
      label: 'Total Revenue',
      value: `₹ ${metrics.revenue}`,
      change: '▲ +14.2%',
      isPositive: true,
      x: 28,
      y: 25,
      description: 'Although Oncology handles fewer patients, it generates the highest individual share of revenue (46.5%) due to premium therapy services and specialized drug regimens.',
      chartType: 'gauge',
    },
    {
      id: 'stay',
      label: 'Average Length of Stay',
      value: `${metrics.stay} Days`,
      change: '▼ -77.8%',
      isPositive: true,
      x: 47,
      y: 25,
      description: 'Clinical length of stay is a vital efficiency metric. A stay of 25.09 days signals opportunity for discharge acceleration, patient triage, and post-acute home care transition.',
      chartType: 'line',
    },
    {
      id: 'occupancy',
      label: 'Bed Occupancy Rate',
      value: metrics.occupancy,
      change: '▼ -79.14%',
      isPositive: false,
      x: 65,
      y: 25,
      description: 'Bed occupancy rate indicates structural utilization. At 20%, the hospital has excessive idle capacity, suggesting scope to optimize ward allocations or expand outpatient services.',
      chartType: 'bar',
    },
    {
      id: 'satisfaction',
      label: 'Patient Satisfaction',
      value: `${metrics.sat} / 5.0`,
      change: '▲ +35.1%',
      isPositive: true,
      x: 84,
      y: 25,
      description: 'An outstanding satisfaction score of 5.0 (out of 5.0) reflects world-class care quality, compassionate medical attention, and robust post-treatment follow-up protocols.',
      chartType: 'text',
    },
    {
      id: 'filters',
      label: 'Interactive Filters Panel',
      value: 'Six Live Dimensions',
      change: 'Active Toggles',
      isPositive: true,
      x: 50,
      y: 12,
      description: 'The dashboard supports multi-dimensional analysis filtering by Date Range, Department, Consulting Doctor, Admission Type, Gender, and Insurance Provider.',
      chartType: 'text',
    },
  ];

  return (
    <div className="relative w-full overflow-hidden bg-slate-50 border border-slate-200 rounded-2xl shadow-xl font-sans">
      {/* Interactive Floating Pulse Radar Indicators */}
      {callouts.map((callout) => (
        <button
          key={callout.id}
          id={`callout-btn-${callout.id}`}
          onClick={() => onCalloutSelect?.(callout)}
          className={`absolute z-20 flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${
            selectedCalloutId === callout.id
              ? 'bg-red-500 border-white ring-4 ring-red-300 scale-125'
              : 'bg-blue-600 border-white hover:bg-blue-500 ring-4 ring-blue-200 scale-100 hover:scale-115'
          }`}
          style={{ left: `${callout.x}%`, top: `${callout.y}%` }}
          title={`Click to analyze ${callout.label}`}
        >
          <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 animate-ping"></span>
          <span className="text-white text-xs font-bold font-mono">
            {callout.id === 'filters' ? 'F' : '?'}
          </span>
        </button>
      ))}

      {/* Simulated Tableau Dashboard Layout */}
      <div className="p-4 sm:p-6 bg-[#f4f7fa] select-none text-[#1a2d42]">
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 pb-3 mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-800 text-white rounded-lg font-bold flex items-center justify-center shadow-md">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 16V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 12v.01" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-[#0a1e36] font-display flex items-center">
                PROTEAS HOSPITAL
                <span className="ml-2 text-[10px] font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded">CARE • COMPASSION • TRUST</span>
              </h1>
              <p className="text-xs text-slate-500 font-medium">Hospital Management Analysis Dashboard</p>
            </div>
          </div>

          {/* Simulated Heartbeat ECG line in Header */}
          <div className="hidden md:block w-36 h-10 opacity-70">
            <svg viewBox="0 0 200 60" className="w-full h-full stroke-blue-500 stroke-[2] fill-none">
              <path d="M 0,30 L 40,30 L 50,10 L 60,50 L 70,5 L 80,55 L 90,25 L 100,35 L 110,30 L 200,30" />
            </svg>
          </div>

          <div className="text-right mt-2 sm:mt-0 bg-[#e0f2fe] text-blue-800 text-[11px] font-bold px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm">
            ✦ NURSES STATION OVERVIEW
          </div>
        </div>

        {/* Filters Panel across top */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm mb-4 text-[11px]">
          <div>
            <label className="block text-slate-400 font-semibold mb-1">Date Range</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value as '2022' | '2023')}
              className="w-full border border-slate-200 rounded px-2 py-1 bg-slate-50 font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="2022">2,022</option>
              <option value="2023">2,023</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Department</label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value as any)}
              className="w-full border border-slate-200 rounded px-2 py-1 bg-slate-50 font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="All">(All)</option>
              <option value="General Medicine">General Medicine</option>
              <option value="Oncology">Oncology</option>
              <option value="Cardiology">Cardiology</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Doctor</label>
            <select className="w-full border border-slate-200 rounded px-2 py-1 bg-slate-50 font-medium text-slate-800 focus:outline-none">
              <option>(All)</option>
              <option>Dr. Michael Smith</option>
              <option>Dr. James Smith</option>
              <option>Dr. Matthew Smith</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Admission Type</label>
            <select
              value={selectedAdmissionType}
              onChange={(e) => setSelectedAdmissionType(e.target.value as any)}
              className="w-full border border-slate-200 rounded px-2 py-1 bg-slate-50 font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="Emergency">Emergency</option>
              <option value="All">(All)</option>
              <option value="Elective">Elective</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Gender</label>
            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value as any)}
              className="w-full border border-slate-200 rounded px-2 py-1 bg-slate-50 font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="All">(Multiple values)</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Insurance Provider</label>
            <select className="w-full border border-slate-200 rounded px-2 py-1 bg-slate-50 font-medium text-slate-800 focus:outline-none">
              <option>(All)</option>
              <option>Blue Cross</option>
              <option>Cigna</option>
              <option>Medicare</option>
              <option>UnitedHealth</option>
            </select>
          </div>
        </div>

        {/* KPI Row (Total Patients, Revenue, Avg stay, Bed occupancy, Patient satisfaction) */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
          {/* Patients */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Total Patients</span>
              <div className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                👤
              </div>
            </div>
            <div className="my-2">
              <div className="text-2xl font-black text-slate-800">{metrics.patients}</div>
              <div className={`text-[10px] font-bold ${selectedYear === '2023' ? 'text-green-500' : 'text-red-500'}`}>
                {selectedYear === '2022' ? '▼ -77.8%' : '▲ +145%'}
              </div>
            </div>
            {/* Sparkline chart */}
            <div className="h-6">
              <svg className="w-full h-full overflow-visible stroke-blue-500 stroke-2 fill-none" viewBox="0 0 100 20">
                <path d="M 0,15 L 20,18 L 40,8 L 60,12 L 80,4 L 100,2" />
              </svg>
            </div>
          </div>

          {/* Revenue */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Total Revenue</span>
              <span className="text-xs">₹</span>
            </div>
            <div className="my-2">
              <div className="text-2xl font-black text-slate-800">₹ {metrics.revenue}</div>
              <div className="text-[10px] font-bold text-green-500">▲ +14.2%</div>
            </div>
            {/* Sparkline */}
            <div className="h-6">
              <svg className="w-full h-full overflow-visible stroke-teal-500 stroke-2 fill-none" viewBox="0 0 100 20">
                <path d="M 0,18 L 20,10 L 40,15 L 60,5 L 80,8 L 100,1" />
              </svg>
            </div>
          </div>

          {/* Length of Stay */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Avg Length of Stay</span>
              <span className="text-xs">📅</span>
            </div>
            <div className="my-2">
              <div className="text-2xl font-black text-slate-800">{metrics.stay} Days</div>
              <div className="text-[10px] font-bold text-red-500">▼ -77.8%</div>
            </div>
            {/* Sparkline */}
            <div className="h-6">
              <svg className="w-full h-full overflow-visible stroke-orange-500 stroke-2 fill-none" viewBox="0 0 100 20">
                <path d="M 0,2 L 20,5 L 40,12 L 60,10 L 80,18 L 100,15" />
              </svg>
            </div>
          </div>

          {/* Bed Occupancy */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Bed Occupancy Rate</span>
              <span className="text-xs">🛏</span>
            </div>
            <div className="my-2">
              <div className="text-2xl font-black text-slate-800">{metrics.occupancy}</div>
              <div className="text-[10px] font-bold text-red-500">▼ -79.14%</div>
            </div>
            {/* Sparkline */}
            <div className="h-6">
              <svg className="w-full h-full overflow-visible stroke-cyan-500 stroke-2 fill-none" viewBox="0 0 100 20">
                <path d="M 0,5 L 20,8 L 40,3 L 60,14 L 80,12 L 100,16" />
              </svg>
            </div>
          </div>

          {/* Patient Satisfaction */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Patient Satisfaction</span>
              <span className="text-xs text-yellow-500">★</span>
            </div>
            <div className="my-2">
              <div className="text-2xl font-black text-slate-800">{metrics.sat}</div>
              <div className="text-[10px] font-bold text-green-500">▲ +35.1%</div>
            </div>
            {/* Sparkline */}
            <div className="h-6">
              <svg className="w-full h-full overflow-visible stroke-yellow-500 stroke-2 fill-none" viewBox="0 0 100 20">
                <path d="M 0,15 L 20,10 L 40,8 L 60,6 L 80,3 L 100,2" />
              </svg>
            </div>
          </div>
        </div>

        {/* Dynamic Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Monthly Admissions & Bed Occupancy Combo - Column Span 4 */}
          <div className="md:col-span-4 bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-xs font-bold text-slate-600 mb-2 border-b pb-1">MONTHLY ADMISSIONS & REVENUE</h2>
              <div className="h-32 flex items-end justify-between px-1 relative">
                {/* Simulated vertical bar lines */}
                {[5.3, 5.0, 3.2, 3.0, 2.5, 2.0, 0.5, 6.0, 3.5, 1.8, 3.0, 4.0].map((v, i) => (
                  <div key={i} className="flex flex-col items-center w-5">
                    <div className="w-2 bg-blue-600 rounded-t" style={{ height: `${v * 16}px` }}></div>
                    <span className="text-[8px] text-slate-400 mt-1">
                      {['J','F','M','A','M','J','J','A','S','O','N','D'][i]}
                    </span>
                  </div>
                ))}
                {/* Simulated Overlay Trend Line */}
                <svg className="absolute inset-0 w-full h-24 overflow-visible pointer-events-none" viewBox="0 0 120 40">
                  <path d="M 5,20 Q 25,25 45,15 T 85,10 T 115,18" fill="none" stroke="#ea580c" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
            <div className="flex justify-between items-center text-[9px] text-slate-400 border-t pt-2">
              <span className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-1"></span>Billing Amt</span>
              <span className="flex items-center"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-1"></span>Revenue Trend</span>
            </div>
          </div>

          {/* Patients & Revenue by Department - Column Span 4 */}
          <div className="md:col-span-4 bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-xs font-bold text-slate-600 mb-2 border-b pb-1">PATIENTS BY DEPARTMENT</h2>
              <div className="space-y-2 py-1">
                {/* General Medicine */}
                <div>
                  <div className="flex justify-between text-[9px] font-semibold text-slate-500">
                    <span>General Medicine</span>
                    <span>18 Patients</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-orange-500 h-full rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                {/* Infectious Diseases */}
                <div>
                  <div className="flex justify-between text-[9px] font-semibold text-slate-500">
                    <span>Infectious Diseases</span>
                    <span>12 Patients</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-orange-400 h-full rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                {/* Pulmonology */}
                <div>
                  <div className="flex justify-between text-[9px] font-semibold text-slate-500">
                    <span>Pulmonology</span>
                    <span>8 Patients</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-orange-300 h-full rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                {/* Oncology */}
                <div>
                  <div className="flex justify-between text-[9px] font-semibold text-slate-500">
                    <span>Oncology</span>
                    <span>5 Patients</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-orange-200 h-full rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-2 rounded-lg text-[9px] border border-slate-100">
              <span className="font-bold text-blue-800">REVENUE TREE:</span> Oncology 46.5% • Gen Med 37.4% • Cardiology 8.9%
            </div>
          </div>

          {/* Top Diseases (Bubble chart style) - Column Span 4 */}
          <div className="md:col-span-4 bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-xs font-bold text-slate-600 mb-2 border-b pb-1">TOP CLINICAL DISEASES</h2>
              
              {/* Recreating the iconic bubble chart from screenshot! */}
              <div className="relative h-28 w-full flex items-center justify-center">
                {/* Infections Bubble */}
                <div className="absolute top-1 left-4 w-12 h-12 rounded-full bg-green-400 text-slate-800 font-extrabold flex flex-col items-center justify-center text-[8px] border border-white shadow-md animate-pulse">
                  <span>Infections</span>
                  <span className="text-[7px]">7 (21%)</span>
                </div>
                
                {/* Asthma Bubble */}
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-green-300 text-slate-800 font-extrabold flex flex-col items-center justify-center text-[8px] border border-white shadow-md">
                  <span>Asthma</span>
                  <span className="text-[7px]">7 (21%)</span>
                </div>

                {/* Alzheimer Bubble */}
                <div className="absolute bottom-2 left-1/3 w-11 h-11 rounded-full bg-green-200 text-slate-800 font-bold flex flex-col items-center justify-center text-[7px] border border-white shadow-md">
                  <span>Alzheimer</span>
                  <span className="text-[7px]">6 (18%)</span>
                </div>

                {/* Cancer Bubble */}
                <div className="absolute bottom-1 right-2 w-10 h-10 rounded-full bg-emerald-400 text-slate-800 font-bold flex flex-col items-center justify-center text-[7px] border border-white shadow-md">
                  <span>Cancer</span>
                  <span className="text-[7px]">5 (15%)</span>
                </div>

                {/* Heart Disease Bubble */}
                <div className="absolute top-1/2 left-0 w-8 h-8 rounded-full bg-blue-900 text-white font-bold flex flex-col items-center justify-center text-[6px] border border-white shadow-sm">
                  <span>Heart</span>
                  <span className="text-[5px]">3</span>
                </div>
              </div>
            </div>

            <div className="text-[8px] text-slate-400 text-right">
              * Sorted by headcount percentage
            </div>
          </div>
        </div>

        {/* Footer Details: Age heatmap & Top Consultations Doctors & Insurance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          {/* Department x Age Group */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-500 mb-1.5 uppercase">Department x Age Group</h3>
            <div className="grid grid-cols-5 gap-1 text-center text-[8px] text-slate-600 font-mono">
              <div className="bg-blue-900 text-white p-1 rounded font-bold">GM: 19-30Y<br/>2 Pat</div>
              <div className="bg-blue-700 text-white p-1 rounded font-bold">Card: 75+<br/>1 Pat</div>
              <div className="bg-blue-600 text-white p-1 rounded font-bold">Inf: 0-18Y<br/>3 Pat</div>
              <div className="bg-blue-500 text-white p-1 rounded">Onc: 61-75Y<br/>2 Pat</div>
              <div className="bg-slate-100 text-slate-400 p-1 rounded">Pulm: 19-30<br/>5 Pat</div>
            </div>
          </div>

          {/* Top Doctors by consultations */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <h3 className="text-[10px] font-bold text-slate-500 mb-1.5 uppercase">Top 5 Consulting Doctors</h3>
            <div className="text-[9px] space-y-1">
              <div className="flex justify-between">
                <span>Dr. Michael Smith</span>
                <span className="font-bold text-teal-600">9 Consults</span>
              </div>
              <div className="flex justify-between">
                <span>Dr. James Smith</span>
                <span className="font-bold text-teal-600">7 Consults</span>
              </div>
              <div className="flex justify-between">
                <span>Dr. Matthew Smith</span>
                <span className="font-bold text-teal-600">7 Consults</span>
              </div>
            </div>
          </div>

          {/* Insurance Provider Distribution */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-500 mb-1.5 uppercase">Patients by Insurance Provider</h3>
            <div className="flex h-5 rounded-md overflow-hidden text-[8px] font-bold text-white text-center">
              <div className="bg-orange-500 flex items-center justify-center" style={{ width: '9.4%' }}>BC: 9%</div>
              <div className="bg-blue-500 flex items-center justify-center" style={{ width: '12.5%' }}>CG: 12%</div>
              <div className="bg-red-500 flex items-center justify-center" style={{ width: '21.9%' }}>MC: 22%</div>
              <div className="bg-teal-600 flex items-center justify-center" style={{ width: '28.1%' }}>UH: 28%</div>
              <div className="bg-green-600 flex items-center justify-center" style={{ width: '28.1%' }}>OT: 28%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
