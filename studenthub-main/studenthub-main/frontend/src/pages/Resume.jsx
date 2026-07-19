import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UploadCloud, CheckCircle, AlertCircle, FileText, ChevronRight, HelpCircle, Loader2 } from 'lucide-react';

const Resume = () => {
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Tab within improvements
  const [improvementTab, setImprovementTab] = useState('Content'); // Content, Metrics, Formatting

  const fetchResumes = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/resume');
      setResumes(res.data);
      if (res.data.length > 0) {
        setSelectedResume(res.data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check size & extension
    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg('File exceeds 2MB limit.');
      return;
    }

    const ext = file.name.split('.').pop().toLowerCase();
    if (ext !== 'pdf' && ext !== 'txt') {
      setErrorMsg('Unsupported file format. Please upload PDF or TXT.');
      return;
    }

    setErrorMsg('');
    setUploading(true);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const res = await axios.post('/api/resume/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResumes(prev => [res.data, ...prev]);
      setSelectedResume(res.data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to process and analyze resume. Check backend connections.');
    } finally {
      setUploading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'stroke-accentGreen text-accentGreen';
    if (score >= 70) return 'stroke-accentGold text-accentGold';
    return 'stroke-accentRed text-accentRed';
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <header>
        <span className="text-xs font-semibold text-textMuted tracking-wider uppercase">← Back to Dashboard</span>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Resume & Placement Hub 📄</h1>
        <p className="text-sm text-textMuted mt-0.5">Optimize your resume using AI evaluation and prepare for tech interviews.</p>
      </header>

      {errorMsg && (
        <div className="bg-accentRed/10 border border-accentRed/30 text-accentRed rounded-xl p-4 text-xs">
          {errorMsg}
        </div>
      )}

      {/* Main split dashboard view */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Side: Upload & History Panel (1 column) */}
        <div className="space-y-6">
          
          {/* Uploader Card */}
          <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Upload New Resume</h3>
            
            <label className="border border-dashed border-darkBorder hover:border-zinc-700 bg-zinc-950/40 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition relative overflow-hidden group">
              <input 
                type="file" 
                className="hidden" 
                accept=".pdf,.txt"
                onChange={handleFileUpload}
                disabled={uploading}
              />
              
              {uploading ? (
                <div className="space-y-3">
                  <Loader2 className="w-8 h-8 text-accentBlue animate-spin mx-auto" />
                  <p className="text-xs text-white font-medium">Analyzing resume with Jarvis AI...</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <UploadCloud className="w-8 h-8 text-zinc-500 group-hover:text-accentBlue transition duration-300 mx-auto" />
                  <div>
                    <span className="text-xs font-medium text-white block">Choose PDF or TXT file</span>
                    <span className="text-[10px] text-textMuted mt-1 block">Maximum size: 2MB</span>
                  </div>
                </div>
              )}
            </label>
          </div>

          {/* Upload History List */}
          <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl space-y-4">
            <h3 className="text-[10px] font-bold text-textMuted uppercase tracking-wider">Past Uploads</h3>
            
            {loading ? (
              <div className="flex items-center justify-center py-6">
                <Loader2 className="w-6 h-6 text-accentBlue animate-spin" />
              </div>
            ) : resumes.length === 0 ? (
              <p className="text-xs text-zinc-600 italic">No resumes uploaded yet.</p>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto">
                {resumes.map((res) => (
                  <button
                    key={res._id}
                    onClick={() => setSelectedResume(res)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left text-xs transition ${
                      selectedResume?._id === res._id
                        ? 'bg-accentBlue/10 border-accentBlue text-white font-medium'
                        : 'bg-zinc-950/40 border-darkBorder text-textMuted hover:bg-darkCard hover:text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 truncate">
                      <FileText className="w-4 h-4 flex-shrink-0 opacity-70" />
                      <span className="truncate">{res.fileName}</span>
                    </div>
                    <span className="text-[10px] opacity-75 font-semibold shrink-0 bg-zinc-900 px-1.5 py-0.5 rounded">
                      {res.atsScore}%
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: ATS Insights Panel (2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          {selectedResume ? (
            <div className="space-y-6">
              
              {/* ATS matching stats card */}
              <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
                <div className="absolute -top-1/4 -right-1/4 w-60 h-60 bg-accentGold/5 rounded-full blur-[80px]"></div>

                {/* Score gauge circle */}
                <div className="relative flex items-center justify-center w-36 h-36 flex-shrink-0">
                  <svg className="absolute w-36 h-36 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" className="stroke-zinc-900 fill-none" strokeWidth="6" />
                    <circle 
                      cx="50" cy="50" r="40" 
                      className={`fill-none transition-all duration-500 ${getScoreColor(selectedResume.atsScore)}`}
                      strokeWidth="6" 
                      strokeDasharray="251"
                      strokeDashoffset={251 - (251 * selectedResume.atsScore) / 100}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="text-center">
                    <span className="text-3xl font-extrabold tracking-tight text-white">{selectedResume.atsScore}%</span>
                    <span className="text-[9px] font-bold text-textMuted uppercase tracking-widest block mt-0.5">ATS Score</span>
                  </div>
                </div>

                {/* Resume insight details */}
                <div className="space-y-2 flex-grow text-center md:text-left">
                  <span className="text-[10px] font-bold text-accentGold uppercase tracking-wider">ATS Match Insight</span>
                  <h3 className="text-lg font-bold text-white truncate max-w-md">{selectedResume.fileName}</h3>
                  <p className="text-xs text-textMuted leading-relaxed">
                    {selectedResume.atsScore >= 90 
                      ? 'Exceptional score! Your resume perfectly addresses target keywords and features robust impact metric phrasing.'
                      : selectedResume.atsScore >= 70
                      ? 'Solid foundation. The resume shows clear technical expertise or academic roots, but would benefit from adding concrete impact metrics.'
                      : 'Improvements needed. Recalibrate section layout format and integrate key action phrases to satisfy screening systems.'}
                  </p>
                </div>
              </div>

              {/* Strengths & Improvement sections */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Strengths */}
                <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl space-y-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                    <CheckCircle className="w-4 h-4 text-accentGreen" />
                    <span>Key Strengths</span>
                  </h3>
                  
                  <ul className="space-y-3">
                    {selectedResume.strengths.map((str, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs leading-relaxed text-zinc-300">
                        <span className="text-accentGreen mt-0.5">✓</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Improvements */}
                <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                      <AlertCircle className="w-4 h-4 text-accentOrange" />
                      <span>Areas for Improvement</span>
                    </h3>
                  </div>

                  {/* Horizontal Sub-tabs */}
                  <div className="flex space-x-1 p-1 bg-zinc-950 rounded-lg max-w-[200px]">
                    {['Content', 'Metrics'].map(tab => (
                      <button
                        key={tab}
                        onClick={() => setImprovementTab(tab)}
                        className={`flex-1 text-[10px] font-semibold py-1 rounded transition ${
                          improvementTab === tab ? 'bg-zinc-800 text-white' : 'text-textMuted'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <ul className="space-y-3">
                    {improvementTab === 'Content' ? (
                      selectedResume.improvements.map((imp, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs leading-relaxed text-zinc-400">
                          <span className="text-accentOrange mt-0.5">•</span>
                          <span>{imp}</span>
                        </li>
                      ))
                    ) : (
                      <li className="flex items-start space-x-2 text-xs leading-relaxed text-zinc-400">
                        <span className="text-accentOrange mt-0.5">•</span>
                        <span>Quantify accomplishments (e.g., "improved query times by 30%") to highlight direct business/project value.</span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Personalized Interview Prep questions */}
              <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <HelpCircle className="w-24 h-24 text-accentPurple" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs font-bold text-accentPurple uppercase tracking-wider">Personalized Interview Preparation</h3>
                  <p className="text-[11px] text-textMuted leading-relaxed">
                    Jarvis constructed these study questions exactly based on your listed skills and experience to prepare you for job screenings.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {selectedResume.interviewQuestions.map((q, idx) => (
                    <div 
                      key={idx}
                      className="p-3.5 bg-zinc-950/40 border border-darkBorder/60 rounded-xl hover:border-zinc-800 transition flex items-start space-x-3"
                    >
                      <span className="text-xs text-accentPurple font-extrabold bg-accentPurple/10 w-5 h-5 rounded flex items-center justify-center shrink-0">
                        Q{idx+1}
                      </span>
                      <p className="text-xs text-zinc-300 leading-relaxed">{q}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="p-16 border border-dashed border-darkBorder rounded-2xl bg-darkCard/10 text-center flex flex-col items-center justify-center min-h-[400px]">
              <UploadCloud className="w-12 h-12 text-zinc-700 mb-3" />
              <h4 className="text-white font-medium">No resume uploaded yet</h4>
              <p className="text-xs text-textMuted max-w-sm mt-1">
                Upload a resume file in the left panel to trigger your first AI ATS report and generated interview questions.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Resume;
