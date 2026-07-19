import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Clock, BarChart2, Flame, Award } from 'lucide-react';

const Pomodoro = () => {
  const [activeTab, setActiveTab] = useState('timer'); // 'timer', 'analytics'
  const [mode, setMode] = useState('focus'); // 'focus', 'short', 'long'
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  
  // Analytics
  const [focusCount, setFocusCount] = useState(3);
  const [totalFocusTime, setTotalFocusTime] = useState(75); // minutes

  const timerRef = useRef(null);

  const modeDurations = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
  };

  useEffect(() => {
    setTimeLeft(modeDurations[mode]);
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [mode]);

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive]);

  const handleTimerComplete = () => {
    setIsActive(false);
    clearInterval(timerRef.current);

    // Alert sound
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.type = 'sine';
      oscillator.frequency.value = 523.25; // C5
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.log('Audio Context unsupported');
    }

    alert(`${mode === 'focus' ? 'Focus session completed! Time for a break.' : 'Break completed! Ready to focus?'}`);

    if (mode === 'focus') {
      setFocusCount(prev => prev + 1);
      setTotalFocusTime(prev => prev + 25);
    }
    
    // Reset to focus
    setMode('focus');
    setTimeLeft(modeDurations.focus);
  };

  const toggleStart = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(modeDurations[mode]);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Progress circle configuration
  const totalDuration = modeDurations[mode];
  const progressPercent = ((totalDuration - timeLeft) / totalDuration) * 100;
  const strokeDashoffset = 280 - (280 * progressPercent) / 100;

  return (
    <div className="flex-1 p-8 overflow-y-auto max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <header>
        <span className="text-xs font-semibold text-textMuted tracking-wider uppercase">← Back to Dashboard</span>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Pomodoro Timer ⏱️</h1>
        <p className="text-sm text-textMuted mt-0.5">Stay focused. Study smart. Track your progress.</p>
      </header>

      {/* Internal Tabs */}
      <section className="flex space-x-1.5 p-1 bg-darkCard border border-darkBorder rounded-xl max-w-xs">
        <button
          onClick={() => setActiveTab('timer')}
          className={`flex-1 flex items-center justify-center space-x-1.5 py-2 rounded-lg text-xs font-semibold transition ${
            activeTab === 'timer' ? 'bg-zinc-800 text-white shadow-sm' : 'text-textMuted hover:text-white'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Timer</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex-1 flex items-center justify-center space-x-1.5 py-2 rounded-lg text-xs font-semibold transition ${
            activeTab === 'analytics' ? 'bg-zinc-800 text-white shadow-sm' : 'text-textMuted hover:text-white'
          }`}
        >
          <BarChart2 className="w-3.5 h-3.5" />
          <span>Analytics</span>
        </button>
      </section>

      {activeTab === 'timer' ? (
        <section className="flex flex-col items-center justify-center py-12 p-8 bg-darkCard border border-darkBorder rounded-2xl max-w-2xl mx-auto space-y-8 relative overflow-hidden">
          {/* Neon circular glows */}
          <div className="absolute -top-1/4 -left-1/4 w-72 h-72 bg-accentPurple/5 rounded-full blur-[80px]"></div>
          <div className="absolute -bottom-1/4 -right-1/4 w-72 h-72 bg-accentBlue/5 rounded-full blur-[80px]"></div>

          {/* Mode Toggles */}
          <div className="flex space-x-2 bg-zinc-950/60 p-1 border border-darkBorder/60 rounded-xl z-10">
            {[
              { id: 'focus', label: 'Focus' },
              { id: 'short', label: 'Short Break' },
              { id: 'long', label: 'Long Break' }
            ].map(m => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
                  mode === m.id 
                    ? 'bg-accentPurple/10 border border-accentPurple/20 text-accentPurple shadow' 
                    : 'text-textMuted hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Timer Clock Circle Display */}
          <div className="relative flex items-center justify-center w-72 h-72 z-10">
            {/* SVG Progress Circle Ring */}
            <svg className="absolute w-72 h-72 -rotate-90" viewBox="0 0 100 100">
              <circle 
                cx="50" cy="50" r="44" 
                className="stroke-zinc-900 fill-none" 
                strokeWidth="4" 
              />
              <circle 
                cx="50" cy="50" r="44" 
                className="stroke-accentPurple fill-none transition-all duration-300" 
                strokeWidth="4" 
                strokeDasharray="276"
                strokeDashoffset={276 - (276 * progressPercent) / 100}
                strokeLinecap="round"
              />
            </svg>

            {/* Numeric Display */}
            <div className="text-center">
              <h2 className="text-6xl font-extrabold tracking-tight text-white">{formatTime(timeLeft)}</h2>
              <span className="text-xs font-bold text-textMuted uppercase tracking-widest mt-2 block">{mode}</span>
            </div>
          </div>

          {/* Clock controls */}
          <div className="flex items-center space-x-4 z-10">
            <button 
              onClick={handleReset}
              className="p-3 bg-zinc-950 border border-darkBorder hover:bg-zinc-900 rounded-xl text-textMuted hover:text-white transition"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button 
              onClick={toggleStart}
              className="px-8 py-3 bg-white hover:bg-zinc-200 text-black font-semibold rounded-xl text-sm transition shadow-lg flex items-center space-x-2"
            >
              {isActive ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
              <span>{isActive ? 'Pause' : 'Start'}</span>
            </button>
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl text-center space-y-4">
            <div className="w-12 h-12 bg-accentPurple/10 border border-accentPurple/20 flex items-center justify-center rounded-xl mx-auto text-accentPurple">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider">Total Studied</h4>
              <p className="text-3xl font-extrabold text-white mt-1.5">{totalFocusTime} mins</p>
            </div>
          </div>

          <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl text-center space-y-4">
            <div className="w-12 h-12 bg-accentOrange/10 border border-accentOrange/20 flex items-center justify-center rounded-xl mx-auto text-accentOrange">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider">Sessions Completed</h4>
              <p className="text-3xl font-extrabold text-white mt-1.5">{focusCount} intervals</p>
            </div>
          </div>

          <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl text-center space-y-4">
            <div className="w-12 h-12 bg-accentGreen/10 border border-accentGreen/20 flex items-center justify-center rounded-xl mx-auto text-accentGreen">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider">Daily Ranking</h4>
              <p className="text-3xl font-extrabold text-white mt-1.5">Top 5%</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Pomodoro;
