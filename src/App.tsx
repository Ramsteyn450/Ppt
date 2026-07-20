import { useState, useEffect } from 'react';
import { SlideRenderer } from './components/SlideRenderer';
import { PresentationControls } from './components/PresentationControls';
import { ThemeType } from './types';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [theme, setTheme] = useState<ThemeType>('royal-blue');
  const [viewMode, setViewMode] = useState<'normal' | 'print'>('normal');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playSpeed, setPlaySpeed] = useState<number>(5);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState<boolean>(true);

  const totalSlides = 7;

  // Speaker notes mapping for McKinsey-style executive clinical advisory
  const speakerNotesMap: Record<number, string> = {
    1: "Welcome esteemed board members and clinical reviewers. Today, I present a deep-dive operational audit of Proteas Hospital, built on live transaction data from 2022. This presentation centers on maximizing care throughput while restructuring resource allocations to capture latent revenue streams.",
    2: "To ensure full clinical governance, we developed a rigid 6-stage ETL database pipeline. Transactional checks on incoming patients are normalized and synced into secure storage before loaded into our Tableau analytical engine, preventing duplicate billing records or corrupted diagnostics.",
    3: "Analyzing the dashboard, we find a severe structural capacity issue: average length of stay remains high at 25.09 days, while bed occupancy stagnates at an underutilized 20%. This reveals a critical bottleneck in acute triage and discharge transition planning.",
    4: "By leveraging multi-dimensional visual clusters, we isolated critical seasonal factors. The admissions surge peaks dramatically in August, primarily driven by Infections and Asthma (constituting 44% of cumulative cases), which requires flexible nurse shifting schedules.",
    5: "The most vital financial insight of our audit: Oncology constitutes only 15% of clinical headcount, yet generates an astonishing 46.5% of Proteas Hospital's total billing revenue. Reallocating inactive surgical beds to premium Oncology suites yields immediate margin leverage.",
    6: "This deployment timeline charts our road to active operational modernization. Installing real-time monitor terminals at nurses stations by Q3 2026 is projected to compress discharge latency, driving an estimated 12.4% gross revenue enhancement within 12 months.",
    7: "In summary, thank you for your commitment to excellence. We are dedicated to clinical perfection and secure database integration. G Ramachandran and Team 4 are now fully open to the panel for strategic Q&A and technical evaluation.",
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev < totalSlides ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleGoTo = (slideNum: number) => {
    setCurrentSlide(slideNum);
  };

  // Keyboard Navigation: Left & Right arrow key bindings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode === 'print') return; // Disable on scrolling report mode
      if (e.key === 'ArrowRight' || e.key === 'Right') {
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'Left') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [viewMode]);

  // Accent color mapping depending on theme
  const getThemeAccentClass = () => {
    switch (theme) {
      case 'clinical-teal':
        return 'text-teal-600 bg-teal-50 border-teal-100';
      case 'minimalist-slate':
        return 'text-slate-800 bg-slate-100 border-slate-200';
      case 'royal-blue':
      default:
        return 'text-blue-600 bg-blue-50 border-blue-100';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center justify-between p-4 sm:p-8 font-sans">
      {/* Upper Navigation / Meta Bar */}
      <header className="w-full max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 pb-4 mb-6 gap-3">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono">Hospital Board Review • Academic Showcase</span>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight font-display flex items-center">
            🏥 Healthcare Analysis Slideshow
            <span className="ml-2 text-[10px] font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded uppercase">Tableau BI Integration</span>
          </h1>
        </div>

        {/* Presented By Badge */}
        <div className="flex items-center space-x-3 bg-white border border-slate-200 p-2 rounded-xl shadow-sm text-xs">
          <div className="w-7 h-7 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-[10px]">
            GR
          </div>
          <div>
            <p className="font-extrabold text-slate-800">G Ramachandran</p>
            <p className="text-[10px] font-medium text-slate-400 font-mono">Team 4 • 20-07-2026</p>
          </div>
        </div>
      </header>

      {/* Main Slide Stage */}
      <main className="w-full max-w-6xl flex-grow flex flex-col items-center justify-center mb-6">
        {viewMode === 'print' ? (
          /* Continuous scrolling view for fast printing / complete reading */
          <div className="w-full space-y-12">
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl text-emerald-800 text-xs font-bold flex items-center justify-between shadow-sm">
              <span>🖨 Report View Mode Active: Renders all slides in sequence. Great for saving as PDF or direct print.</span>
              <button
                onClick={() => setViewMode('normal')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-3 py-1 rounded-lg uppercase transition cursor-pointer"
              >
                Switch to Slideshow View
              </button>
            </div>
            
            {Array.from({ length: totalSlides }).map((_, i) => (
              <div key={i} className="p-1.5 bg-white border border-slate-200 rounded-3xl shadow-xl hover:shadow-2xl transition">
                <div className="bg-slate-50 px-4 py-2 border-b border-slate-100 rounded-t-2xl flex justify-between items-center text-xs font-bold text-slate-400">
                  <span>SLIDE 0{i + 1}</span>
                  <span className="font-mono">PROTEAS HOSPITAL ANALYSIS</span>
                </div>
                <div className="p-4 sm:p-6">
                  <SlideRenderer slideNumber={i + 1} theme={theme} />
                </div>
                {/* Print Speaker notes */}
                <div className="m-4 p-4 rounded-xl bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 text-xs italic text-slate-700 leading-relaxed">
                  <strong>Consultant Notes:</strong> "{speakerNotesMap[i + 1]}"
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Single slide deck mode */
          <div className="w-full bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden p-1.5 transition">
            {/* Fine Header for Active Slide status */}
            <div className="bg-slate-50/80 px-4 sm:px-6 py-2 border-b border-slate-100 rounded-t-2xl flex justify-between items-center text-xs">
              <span className="font-extrabold text-slate-500 uppercase tracking-widest text-[10px] flex items-center">
                <span className="w-2 h-2 rounded-full bg-blue-600 mr-2" />
                Slide 0{currentSlide} of 0{totalSlides}
              </span>
              <span className="font-mono text-slate-400 text-[10px] font-bold">
                Tableau Analytics Deck • Confidential Board Review
              </span>
            </div>

            {/* Core Slide Stage Content with fade transition */}
            <div className="p-4 sm:p-8 animate-fadeIn">
              <SlideRenderer slideNumber={currentSlide} theme={theme} />
            </div>
          </div>
        )}
      </main>

      {/* Interactive Controls & Metadata Drawer */}
      <footer className="w-full max-w-6xl mt-4">
        <PresentationControls
          currentSlide={currentSlide}
          totalSlides={totalSlides}
          onPrev={handlePrev}
          onNext={handleNext}
          onGoTo={handleGoTo}
          theme={theme}
          onChangeTheme={(t) => setTheme(t)}
          viewMode={viewMode === 'print' ? 'print' : 'normal'}
          onChangeViewMode={(mode) => setViewMode(mode === 'print' ? 'print' : 'normal')}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying(!isPlaying)}
          playSpeed={playSpeed}
          onChangePlaySpeed={(s) => setPlaySpeed(s)}
          showSpeakerNotes={showSpeakerNotes}
          onToggleSpeakerNotes={() => setShowSpeakerNotes(!showSpeakerNotes)}
          speakerNotes={speakerNotesMap[currentSlide]}
        />
        
        {/* Humble, genuine credit line */}
        <p className="text-center text-[10px] text-slate-400 font-semibold mt-4 tracking-wider">
          DESIGNED BY TEAM 4 • PROTEAS HOSPITAL BI PRESENTATION DECK
        </p>
      </footer>
    </div>
  );
}
