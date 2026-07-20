import React, { useEffect, useState } from 'react';
import { ThemeType } from '../types';
import { exportPresentationToPPTX } from '../utils/pptxExport';
import { initAuth, googleSignIn, logout } from '../utils/googleAuth';
import { exportPresentationToGoogleSlides } from '../utils/googleSlidesExport';
import { User } from 'firebase/auth';

interface PresentationControlsProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (slide: number) => void;
  
  theme: ThemeType;
  onChangeTheme: (theme: ThemeType) => void;
  
  viewMode: 'normal' | 'fullscreen' | 'print';
  onChangeViewMode: (mode: 'normal' | 'fullscreen' | 'print') => void;
  
  isPlaying: boolean;
  onTogglePlay: () => void;
  playSpeed: number; // in seconds
  onChangePlaySpeed: (speed: number) => void;
  
  showSpeakerNotes: boolean;
  onToggleSpeakerNotes: () => void;
  speakerNotes: string;
}

export const PresentationControls: React.FC<PresentationControlsProps> = ({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onGoTo,
  theme,
  onChangeTheme,
  viewMode,
  onChangeViewMode,
  isPlaying,
  onTogglePlay,
  playSpeed,
  onChangePlaySpeed,
  showSpeakerNotes,
  onToggleSpeakerNotes,
  speakerNotes,
}) => {
  const [progress, setProgress] = useState(0);

  // Google OAuth & Slides Export States
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [exportingSlides, setExportingSlides] = useState(false);
  const [slidesProgress, setSlidesProgress] = useState('');
  const [createdSlidesUrl, setCreatedSlidesUrl] = useState<string | null>(null);
  const [slidesError, setSlidesError] = useState<string | null>(null);

  // Initialize auth listener
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setGoogleUser(user);
        setGoogleToken(token);
        setAuthLoading(false);
      },
      () => {
        setGoogleUser(null);
        setGoogleToken(null);
        setAuthLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setSlidesError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setGoogleUser(result.user);
        setGoogleToken(result.accessToken);
      }
    } catch (err: any) {
      console.error('Sign in failed:', err);
      setSlidesError('Google Authentication failed. Please try again.');
    }
  };

  const handleGoogleSignOut = async () => {
    try {
      await logout();
      setGoogleUser(null);
      setGoogleToken(null);
      setCreatedSlidesUrl(null);
      setSlidesError(null);
    } catch (err) {
      console.error('Sign out failed:', err);
    }
  };

  const handleExportToGoogleSlides = async () => {
    if (!googleToken) {
      setSlidesError('You must be signed in with Google to export.');
      return;
    }
    setExportingSlides(true);
    setSlidesProgress('Initializing export...');
    setCreatedSlidesUrl(null);
    setSlidesError(null);

    try {
      const presentationId = await exportPresentationToGoogleSlides(
        googleToken,
        theme,
        (status) => setSlidesProgress(status)
      );
      setCreatedSlidesUrl(`https://docs.google.com/presentation/d/${presentationId}/edit`);
    } catch (err: any) {
      console.error('Export to Google Slides failed:', err);
      setSlidesError(err.message || 'Failed to export presentation. Please check your network and try again.');
    } finally {
      setExportingSlides(false);
    }
  };

  // Animated progress bar for slide autoplay
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      setProgress(0);
      const stepTime = 100; // update every 100ms
      const totalSteps = (playSpeed * 1000) / stepTime;
      let currentStep = 0;

      interval = setInterval(() => {
        currentStep++;
        setProgress(Math.min((currentStep / totalSteps) * 100, 100));
        if (currentStep >= totalSteps) {
          onNext();
          currentStep = 0;
          setProgress(0);
        }
      }, stepTime);
    } else {
      setProgress(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, currentSlide, playSpeed, onNext]);

  return (
    <div className="w-full bg-white border border-slate-200 rounded-2xl shadow-lg p-4 font-sans space-y-4">
      {/* Upper Controls Row */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Core Deck Navigation */}
        <div className="flex items-center space-x-3 w-full lg:w-auto justify-between sm:justify-start">
          <div className="flex items-center space-x-1.5">
            <button
              onClick={onPrev}
              disabled={currentSlide === 1}
              className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              title="Previous Slide"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <span className="text-sm font-bold text-slate-800 min-w-16 text-center font-mono bg-slate-50 border border-slate-100 py-1.5 px-3 rounded-lg">
              {currentSlide} / {totalSlides}
            </span>

            <button
              onClick={onNext}
              disabled={currentSlide === totalSlides}
              className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              title="Next Slide"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          {/* Bullet Progression */}
          <div className="hidden sm:flex items-center space-x-1.5 ml-4">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button
                key={i}
                onClick={() => onGoTo(i + 1)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === i + 1
                    ? 'bg-blue-600 scale-125 ring-2 ring-blue-200'
                    : 'bg-slate-300 hover:bg-slate-400'
                }`}
                title={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Autoplay Timer Widget */}
        <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-start">
          <button
            onClick={onTogglePlay}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
              isPlaying
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            {isPlaying ? (
              <>
                <span>⏸</span>
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <span>▶</span>
                <span>AUTOPLAY</span>
              </>
            )}
          </button>

          {/* Autoplay interval speed */}
          <div className="flex items-center space-x-1">
            {[3, 5, 8].map((s) => (
              <button
                key={s}
                onClick={() => onChangePlaySpeed(s)}
                className={`text-[10px] font-bold font-mono px-2 py-1 rounded border transition ${
                  playSpeed === s
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {s}s
              </button>
            ))}
          </div>

          {/* Mini progress loader when playing */}
          {isPlaying && (
            <div className="w-16 bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
              <div
                className="bg-blue-600 h-full transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Presentation & Deck Options */}
        <div className="flex items-center space-x-2.5 w-full sm:w-auto justify-between sm:justify-start">
          {/* View Mode */}
          <div className="flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200 text-xs font-bold">
            <button
              onClick={() => onChangeViewMode('normal')}
              className={`px-3 py-1.5 rounded-lg transition ${
                viewMode === 'normal'
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Deck View
            </button>
            <button
              onClick={() => onChangeViewMode('print')}
              className={`px-3 py-1.5 rounded-lg transition ${
                viewMode === 'print'
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
              title="View all slides in single continuous page, great for printing or saving as PDF"
            >
              Report Mode 🖨
            </button>
          </div>

          {/* Speaker notes toggle */}
          <button
            onClick={onToggleSpeakerNotes}
            className={`p-2.5 rounded-xl border transition ${
              showSpeakerNotes
                ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
            title="Toggle McKinsey Consultant's Speaker Notes"
          >
            📋 Notes
          </button>
        </div>
      </div>

      {/* Export & Cloud Integration Hub */}
      <div className="border-t border-slate-100 pt-3.5 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50 border border-slate-100 p-3.5 rounded-xl">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono">Presenters Toolkit</span>
            <h4 className="text-xs font-extrabold text-slate-800">Export Presentation Slides & Notes</h4>
            <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
              Export this deck offline as a PowerPoint file or synchronize online to save directly as Google Slides in Google Drive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Offline PPTX Export */}
            <button
              onClick={() => exportPresentationToPPTX(theme)}
              className="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
              title="Download PowerPoint PPTX file to your device"
            >
              <span>📥 Export PPTX</span>
            </button>

            {/* Google Workspace Integration */}
            {authLoading ? (
              <span className="text-[11px] font-medium text-slate-400 animate-pulse font-mono">Loading OAuth...</span>
            ) : !googleUser ? (
              <button
                onClick={handleGoogleSignIn}
                className="flex items-center space-x-1.5 bg-white border border-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-lg hover:bg-slate-50 transition shadow-sm cursor-pointer text-xs"
                title="Connect with Google Workspace to enable Google Slides saving"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
                <span>Connect Google Account</span>
              </button>
            ) : (
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1.5 bg-blue-50 border border-blue-100 py-1.5 px-2.5 rounded-lg text-[10px] font-bold text-blue-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="max-w-[120px] truncate" title={googleUser.email || ''}>{googleUser.email}</span>
                  <button
                    onClick={handleGoogleSignOut}
                    className="text-[9px] text-red-500 hover:text-red-700 font-extrabold underline ml-1 cursor-pointer"
                  >
                    Disconnect
                  </button>
                </div>

                <button
                  onClick={handleExportToGoogleSlides}
                  disabled={exportingSlides}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold transition flex items-center space-x-1.5 shadow-sm text-xs cursor-pointer"
                >
                  {exportingSlides ? (
                    <>
                      <svg className="animate-spin h-3 w-3 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>🖥️ Export Google Slides</span>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Export Progress, Links, and Errors */}
        {exportingSlides && (
          <div className="flex items-center space-x-2 text-[11px] font-bold text-blue-600 bg-blue-50/50 border border-blue-100/50 p-2 rounded-lg animate-pulse">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" />
            <span>⏳ Status: {slidesProgress}</span>
          </div>
        )}

        {createdSlidesUrl && (
          <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 font-medium flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="flex items-center space-x-2">
              <span>🎉</span>
              <span><strong>Google Slides deck ready!</strong> It has been compiled and saved directly into your Google Drive.</span>
            </span>
            <a
              href={createdSlidesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3.5 py-1.5 rounded-lg uppercase transition flex items-center space-x-1.5 shadow-sm text-xs"
            >
              <span>🖥️ Open Slides</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
        )}

        {slidesError && (
          <div className="p-2.5 bg-red-50 border border-red-100 rounded-xl text-red-800 font-semibold text-[11px] flex items-center justify-between gap-2">
            <span>❌ Error: {slidesError}</span>
            <button
              onClick={() => setSlidesError(null)}
              className="text-red-500 hover:text-red-700 font-bold font-mono text-xs"
            >
              [Dismiss]
            </button>
          </div>
        )}
      </div>

      {/* Slide Customizer (Theme selection and premium settings) */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-100 pt-3 gap-3">
        <div className="flex items-center space-x-2 text-xs">
          <span className="font-semibold text-slate-400 uppercase tracking-wider">Aesthetic Accent:</span>
          <div className="flex space-x-1.5">
            <button
              onClick={() => onChangeTheme('royal-blue')}
              className={`w-6 h-6 rounded-full bg-blue-700 border-2 transition ${
                theme === 'royal-blue' ? 'border-slate-800 scale-110 ring-2 ring-blue-300' : 'border-transparent hover:scale-105'
              }`}
              title="Royal Blue theme"
            />
            <button
              onClick={() => onChangeTheme('clinical-teal')}
              className={`w-6 h-6 rounded-full bg-teal-600 border-2 transition ${
                theme === 'clinical-teal' ? 'border-slate-800 scale-110 ring-2 ring-teal-300' : 'border-transparent hover:scale-105'
              }`}
              title="Clinical Teal theme"
            />
            <button
              onClick={() => onChangeTheme('minimalist-slate')}
              className={`w-6 h-6 rounded-full bg-slate-600 border-2 transition ${
                theme === 'minimalist-slate' ? 'border-slate-800 scale-110 ring-2 ring-slate-300' : 'border-transparent hover:scale-105'
              }`}
              title="Minimalist Slate theme"
            />
          </div>
        </div>

        <div className="text-[11px] text-slate-400 font-medium font-mono">
          💡 Keyboard Navigation: Use <kbd className="bg-slate-100 px-1.5 py-0.5 rounded border">Left</kbd> and <kbd className="bg-slate-100 px-1.5 py-0.5 rounded border">Right</kbd> arrow keys to switch slides
        </div>
      </div>

      {/* Animated Consultant Speaker Notes Section */}
      {showSpeakerNotes && (
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl p-4 mt-3 animate-fadeIn text-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-indigo-800 uppercase tracking-widest flex items-center">
              💼 McKinsey Executive Advisory Note • Slide {currentSlide}
            </span>
            <span className="text-[10px] text-indigo-400 font-mono">Confidential Clinical Briefing</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-700 italic">
            "{speakerNotes}"
          </p>
        </div>
      )}
    </div>
  );
};
