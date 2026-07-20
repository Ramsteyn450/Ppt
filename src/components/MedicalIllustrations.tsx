import React from 'react';

// Animated ECG heartbeat wave
export const ECGHeartbeat: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#3b82f6',
}) => {
  return (
    <svg
      viewBox="0 0 400 100"
      className={`w-full overflow-visible ${className}`}
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M 0,50 L 80,50 L 95,20 L 110,80 L 125,10 L 140,90 L 155,45 L 170,55 L 180,50 L 280,50 L 295,15 L 310,85 L 325,5 L 340,95 L 355,40 L 370,55 L 380,50 L 400,50"
        strokeDasharray="800"
        strokeDashoffset="0"
        className="animate-[dash_4s_linear_infinite]"
      />
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -800;
          }
        }
      `}</style>
    </svg>
  );
};

// Premium Hospital Building Illustration
export const HospitalBuildingIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 500 400"
        className="w-full h-auto drop-shadow-2xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background sky glow */}
        <circle cx="250" cy="200" r="180" fill="url(#skyGlow)" opacity="0.3" />
        
        {/* Ground */}
        <rect x="20" y="350" width="460" height="20" rx="10" fill="#cbd5e1" />
        <rect x="10" y="360" width="480" height="15" rx="5" fill="#94a3b8" />

        {/* Back Building block */}
        <rect x="70" y="120" width="360" height="230" rx="12" fill="#f1f5f9" />
        <rect x="70" y="120" width="360" height="230" rx="12" fill="url(#backBuildingGrad)" opacity="0.15" />
        
        {/* Back Building Windows */}
        <g opacity="0.7">
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 8 }).map((_, c) => (
              <rect
                key={`b-win-${r}-${c}`}
                x={95 + c * 40}
                y={145 + r * 45}
                width="22"
                height="22"
                rx="4"
                fill="#93c5fd"
                className="animate-pulse"
                style={{ animationDelay: `${(r + c) * 0.3}s`, animationDuration: '3s' }}
              />
            ))
          )}
        </g>

        {/* Main Tower (Left/Center) */}
        <rect x="90" y="60" width="160" height="290" rx="16" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
        <rect x="90" y="60" width="160" height="290" rx="16" fill="url(#mainTowerGrad)" opacity="0.08" />

        {/* Red/Blue Cross Emblem with circle backing */}
        <circle cx="170" cy="115" r="30" fill="#eff6ff" />
        <circle cx="170" cy="115" r="26" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="4 2" />
        {/* Hospital cross */}
        <path d="M 170,103 L 170,127 M 158,115 L 182,115" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />

        {/* Main Tower Windows */}
        <g>
          {Array.from({ length: 3 }).map((_, r) =>
            Array.from({ length: 3 }).map((_, c) => (
              <rect
                key={`m-win-${r}-${c}`}
                x={115 + c * 38}
                y={170 + r * 50}
                width="24"
                height="32"
                rx="6"
                fill="url(#glassWindow)"
                stroke="#bfdbfe"
                strokeWidth="1"
              />
            ))
          )}
        </g>

        {/* Right Wing (Shorter, Sleek Tech-Wing) */}
        <rect x="260" y="160" width="150" height="190" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
        <rect x="260" y="160" width="150" height="190" rx="14" fill="url(#rightWingGrad)" opacity="0.1" />

        {/* Right Wing Windows (Longer strip styled glass) */}
        <g>
          {Array.from({ length: 3 }).map((_, r) => (
            <rect
              key={`r-win-${r}`}
              x="280"
              y={185 + r * 45}
              width="110"
              height="24"
              rx="6"
              fill="url(#glassWindowBlue)"
              stroke="#93c5fd"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* Modern Front Atrium / Entrance */}
        <rect x="150" y="270" width="200" height="80" rx="12" fill="#1e3a8a" />
        <rect x="150" y="270" width="200" height="80" rx="12" fill="url(#atriumGrad)" />
        
        {/* Glass Entrance Revolving Door */}
        <rect x="220" y="300" width="60" height="50" rx="4" fill="#93c5fd" opacity="0.6" />
        <line x1="250" y1="300" x2="250" y2="350" stroke="#1e293b" strokeWidth="2" />
        <rect x="225" y="315" width="20" height="35" rx="2" fill="#ffffff" opacity="0.7" />
        <rect x="255" y="315" width="20" height="35" rx="2" fill="#ffffff" opacity="0.7" />

        {/* Helipad on roof of Right Wing */}
        <rect x="280" y="150" width="110" height="10" rx="3" fill="#64748b" />
        <ellipse cx="335" cy="150" rx="45" ry="6" fill="#475569" />
        <ellipse cx="335" cy="150" rx="35" ry="4" fill="none" stroke="#facc15" strokeWidth="2" />
        <text x="331" y="153" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="monospace">H</text>

        {/* Modern Medical Ambulance out front */}
        <g transform="translate(350, 315)">
          {/* Wheels */}
          <circle cx="20" cy="35" r="8" fill="#1e293b" />
          <circle cx="20" cy="35" r="3" fill="#94a3b8" />
          <circle cx="65" cy="35" r="8" fill="#1e293b" />
          <circle cx="65" cy="35" r="3" fill="#94a3b8" />
          {/* Body */}
          <rect x="5" y="5" width="70" height="26" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="60" y="8" width="15" height="12" rx="3" fill="#cbd5e1" /> {/* Windshield */}
          <rect x="5" y="18" width="70" height="5" fill="#ef4444" /> {/* Red strip */}
          {/* Medical cross */}
          <path d="M 35,12 L 35,22 M 30,17 L 40,17" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          {/* Emergency Siren light */}
          <polygon points="62,5 68,5 65,0" fill="#3b82f6" className="animate-ping" style={{ transformOrigin: '65px 2px' }} />
          <polygon points="62,5 68,5 65,0" fill="#ef4444" />
        </g>

        {/* Floating Health Core Nodes / Tree Accents */}
        <circle cx="45" cy="335" r="10" fill="#10b981" opacity="0.7" />
        <circle cx="52" cy="342" r="6" fill="#10b981" opacity="0.5" />
        <circle cx="445" cy="330" r="14" fill="#10b981" opacity="0.6" />
        <circle cx="435" cy="340" r="8" fill="#10b981" opacity="0.4" />

        {/* Definitions for gradients */}
        <defs>
          <radialGradient id="skyGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="backBuildingGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="mainTowerGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="rightWingGrad" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="atriumGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="glassWindow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <linearGradient id="glassWindowBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eff6ff" />
            <stop offset="100%" stopColor="#bfdbfe" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

// Premium Medical Staff (Doctor and Nurse) Illustration
export const MedicalStaffIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div className={`relative flex items-end justify-center space-x-6 ${className}`}>
      {/* Doctor (Left) */}
      <svg
        viewBox="0 0 240 320"
        className="w-[45%] h-auto drop-shadow-lg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Glow behind */}
        <circle cx="120" cy="160" r="100" fill="url(#doctorGlow)" opacity="0.4" />

        {/* Head */}
        <circle cx="120" cy="85" r="35" fill="#fbcfe8" /> {/* Hair backing / head */}
        <path d="M 120,50 C 145,50 152,70 152,85 C 152,90 145,95 120,95 C 95,95 88,90 88,85 C 88,70 95,50 120,50 Z" fill="#475569" /> {/* Modern haircut */}
        <circle cx="120" cy="88" r="28" fill="#fde047" opacity="0.1" /> {/* glasses glow */}
        
        {/* Face features */}
        <rect x="105" y="80" width="10" height="6" rx="2" fill="none" stroke="#1e293b" strokeWidth="1.5" />
        <rect x="125" y="80" width="10" height="6" rx="2" fill="none" stroke="#1e293b" strokeWidth="1.5" />
        <line x1="115" y1="83" x2="125" y2="83" stroke="#1e293b" strokeWidth="1.5" />
        
        {/* Smile & Eyes */}
        <circle cx="110" cy="78" r="2" fill="#1e293b" />
        <circle cx="130" cy="78" r="2" fill="#1e293b" />
        <path d="M 115,96 C 117,100 123,100 125,96" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" fill="none" />
        
        {/* Neck */}
        <rect x="112" y="113" width="16" height="15" fill="#fbcfe8" />

        {/* Lab Coat / Torso */}
        <path d="M 80,128 L 160,128 L 175,320 L 65,320 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        
        {/* Blue Inner Shirt & Red Tie */}
        <polygon points="105,128 135,128 120,155" fill="#93c5fd" />
        <polygon points="117,140 123,140 125,165 120,172 115,165" fill="#ef4444" />
        
        {/* Lab coat lapels */}
        <path d="M 80,128 L 105,175 L 120,175 L 105,128 Z" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />
        <path d="M 160,128 L 135,175 L 120,175 L 135,128 Z" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />

        {/* Stethoscope */}
        <path d="M 100,128 C 100,165 140,165 140,128" fill="none" stroke="#475569" strokeWidth="3" />
        <path d="M 120,163 L 120,185" stroke="#475569" strokeWidth="3" />
        <circle cx="120" cy="190" r="10" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
        <circle cx="120" cy="190" r="4" fill="#ffffff" />

        {/* Left Arm Waving */}
        <path d="M 80,140 L 45,110 L 35,120 L 70,160" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <circle cx="35" cy="112" r="10" fill="#fbcfe8" /> {/* Waving Hand */}
        
        {/* Right Arm Holding Clipboard */}
        <path d="M 160,140 L 185,190 L 165,220 L 145,175" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <circle cx="178" cy="210" r="9" fill="#fbcfe8" />
        {/* Clipboard */}
        <g transform="translate(160, 205) rotate(15)">
          <rect x="0" y="0" width="28" height="42" rx="3" fill="#b45309" />
          <rect x="3" y="5" width="22" height="34" rx="1" fill="#ffffff" />
          <rect x="9" y="0" width="10" height="4" rx="1" fill="#64748b" /> {/* Clip */}
          {/* Notes lines */}
          <line x1="6" y1="12" x2="22" y2="12" stroke="#94a3b8" strokeWidth="2" />
          <line x1="6" y1="18" x2="20" y2="18" stroke="#94a3b8" strokeWidth="2" />
          <line x1="6" y1="24" x2="18" y2="24" stroke="#94a3b8" strokeWidth="2" />
          {/* Tick mark */}
          <path d="M 7,30 L 10,33 L 15,28" stroke="#10b981" strokeWidth="2" fill="none" />
        </g>

        {/* Doctor Pocket Badge */}
        <rect x="135" y="190" width="15" height="18" rx="2" fill="#e2e8f0" />
        <rect x="138" y="193" width="9" height="6" fill="#2563eb" />
        <line x1="138" y1="202" x2="147" y2="202" stroke="#64748b" strokeWidth="1" />
        <line x1="138" y1="205" x2="145" y2="205" stroke="#64748b" strokeWidth="1" />

        <defs>
          <radialGradient id="doctorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      {/* Nurse (Right) */}
      <svg
        viewBox="0 0 240 320"
        className="w-[45%] h-auto drop-shadow-lg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Glow behind */}
        <circle cx="120" cy="160" r="100" fill="url(#nurseGlow)" opacity="0.4" />

        {/* Head */}
        <circle cx="120" cy="85" r="33" fill="#fde047" /> {/* Hair backing */}
        <path d="M 120,53 C 142,53 150,70 150,85 C 150,90 142,92 120,92 C 98,92 90,90 90,85 C 90,70 98,53 120,53 Z" fill="#b45309" /> {/* Hair design */}
        <circle cx="120" cy="88" r="26" fill="#fbcfe8" /> {/* Face */}

        {/* Nurse Cap */}
        <path d="M 103,58 L 137,58 L 130,46 L 110,46 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
        <path d="M 115,52 L 125,52 M 120,47 L 120,57" stroke="#ef4444" strokeWidth="2" /> {/* Nurse cap cross */}

        {/* Eyes & Smile */}
        <circle cx="110" cy="82" r="2" fill="#1e293b" />
        <circle cx="130" cy="82" r="2" fill="#1e293b" />
        <path d="M 114,97 C 117,101 123,101 126,97" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" fill="none" />
        <ellipse cx="106" cy="87" rx="3" ry="1.5" fill="#ef4444" opacity="0.3" />
        <ellipse cx="134" cy="87" rx="3" ry="1.5" fill="#ef4444" opacity="0.3" />

        {/* Neck */}
        <rect x="113" y="112" width="14" height="15" fill="#fbcfe8" />

        {/* Medical Scrub Uniform */}
        <path d="M 85,125 L 155,125 L 165,320 L 75,320 Z" fill="#0d9488" /> {/* Teal Scrub */}
        <path d="M 85,125 L 155,125 L 165,320 L 75,320 Z" fill="url(#scrubShadow)" opacity="0.15" />

        {/* V-Neck Scrub Design */}
        <polygon points="108,125 132,125 120,142" fill="#e0f2fe" />
        <path d="M 108,125 L 120,142 L 132,125" stroke="#0f766e" strokeWidth="2" fill="none" />

        {/* Right Arm Waving */}
        <path d="M 155,135 L 195,110 L 205,120 L 165,160" fill="#0d9488" />
        <circle cx="203" cy="112" r="9" fill="#fbcfe8" /> {/* Waving Hand */}

        {/* Left Arm at Side */}
        <path d="M 85,135 L 60,195 L 75,205 L 90,160" fill="#0d9488" />
        <circle cx="62" cy="202" r="9" fill="#fbcfe8" />

        {/* Red Heart on pocket of Scrub */}
        <rect x="128" y="165" width="22" height="24" rx="4" fill="#0f766e" />
        <path d="M 139,173 C 139,173 136,170 134,172 C 132,174 132,177 135,179 L 139,183 L 143,179 C 146,177 146,174 144,172 C 142,170 139,173 139,173 Z" fill="#ef4444" />

        {/* Stethoscope around neck */}
        <path d="M 103,125 C 103,150 137,150 137,125" fill="none" stroke="#e2e8f0" strokeWidth="2" opacity="0.8" />

        <defs>
          <radialGradient id="nurseGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0d9488" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="scrubShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

// Premium Sparkles SVG Overlay for Slide 7 and active effects
export const SparklesEffect: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`absolute w-12 h-12 pointer-events-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 50,10 C 50,35 65,50 90,50 C 65,50 50,65 50,90 C 50,65 35,50 10,50 C 35,50 50,35 50,10 Z"
        fill="#facc15"
        className="animate-pulse"
      />
      <circle cx="20" cy="20" r="4" fill="#3b82f6" className="animate-bounce" />
      <circle cx="80" cy="80" r="5" fill="#10b981" className="animate-pulse" />
    </svg>
  );
};

// Custom icons mapping for clean SVG rendering
export const MedicalIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-6 h-6',
}) => {
  // SVG drawing based on named clinical actions
  switch (name) {
    case 'admission':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" y1="12" x2="3" y2="12" />
        </svg>
      );
    case 'collection':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    case 'database':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      );
    case 'tableau':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="2" x2="12" y2="22" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M16 8l-8 8M8 8l8 8" />
        </svg>
      );
    case 'analytics':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'decision':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
    case 'patients':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'revenue':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      );
    case 'clock':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case 'bed':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
        </svg>
      );
    case 'star':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case 'filter':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
      );
    case 'trend':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      );
    case 'steth':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 16.5c-1.5 1.26-2.5 3.19-2.5 5.5h20c0-2.31-1-4.24-2.5-5.5" />
          <path d="M12 2v10M12 12c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5z" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      );
  }
};
