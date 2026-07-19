import React from 'react';
import { Layout, Calendar, Layers, Trophy, Sparkles, Folder } from 'lucide-react';

const MockPage = ({ title }) => {
  const getIcon = () => {
    switch (title) {
      case 'Resources': return <Folder className="w-12 h-12 text-accentGold" />;
      case 'Study Planner': return <Calendar className="w-12 h-12 text-accentOrange" />;
      case 'Flashcards': return <Layers className="w-12 h-12 text-accentBlue" />;
      case 'Quiz Arena': return <Trophy className="w-12 h-12 text-accentPurple" />;
      default: return <Sparkles className="w-12 h-12 text-accentGreen" />;
    }
  };

  const getSub = () => {
    switch (title) {
      case 'Resources': return 'Access lecture uploads, syllabus sheets, and research libraries.';
      case 'Study Planner': return 'Plan your weekly goals, exam prep logs, and revision deadlines.';
      case 'Flashcards': return 'Generate smart flashcards using Jarvis AI to memorize definitions.';
      case 'Quiz Arena': return 'Test your knowledge on key course subjects in timed formats.';
      default: return 'Explore academic tools designed to boost grades.';
    }
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto max-w-7xl mx-auto space-y-8 flex flex-col justify-between min-h-[500px]">
      {/* Header */}
      <header>
        <span className="text-xs font-semibold text-textMuted tracking-wider uppercase">← Back to Dashboard</span>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">{title} ✦</h1>
        <p className="text-sm text-textMuted mt-0.5">{getSub()}</p>
      </header>

      {/* Hero card mockup */}
      <div className="p-16 border border-dashed border-darkBorder rounded-2xl bg-darkCard/10 text-center flex flex-col items-center justify-center flex-grow max-w-3xl mx-auto space-y-4">
        <div className="w-20 h-20 rounded-2xl bg-zinc-950 border border-darkBorder flex items-center justify-center shadow-lg">
          {getIcon()}
        </div>
        <div className="space-y-1">
          <h3 className="text-white font-semibold text-lg">{title} Dashboard</h3>
          <p className="text-xs text-textMuted max-w-md mx-auto leading-relaxed">
            This module is structured for integration with your course syllabus. In the future, Jarvis will sync study items directly onto this dashboard.
          </p>
        </div>
        
        <div className="pt-2 flex items-center space-x-2 text-[10px] text-accentBlue font-bold bg-accentBlue/10 border border-accentBlue/20 px-3 py-1 rounded-full uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-accentBlue animate-pulse"></span>
          <span>Module Scheduled for Update</span>
        </div>
      </div>

      <div></div>
    </div>
  );
};

export default MockPage;
