import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Github } from 'lucide-react';

const Login = () => {
  const [isRegister, setIsRegister] = useState(true);
  const [name, setName] = useState('jayanth');
  const [email, setEmail] = useState('tharaniat994@gmail.com');
  const [password, setPassword] = useState('susi@291206');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loadingForm, setLoadingForm] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoadingForm(true);

    if (isRegister) {
      if (!name || !email || !password) {
        setErrorMsg('Please fill in all fields.');
        setLoadingForm(false);
        return;
      }
      const result = await register(name, email, password);
      if (result.success) {
        navigate('/');
      } else {
        setErrorMsg(result.message);
      }
    } else {
      if (!email || !password) {
        setErrorMsg('Please fill in all fields.');
        setLoadingForm(false);
        return;
      }
      const result = await login(email, password);
      if (result.success) {
        navigate('/');
      } else {
        setErrorMsg(result.message);
      }
    }
    setLoadingForm(false);
  };

  return (
    <div className="min-h-screen flex bg-darkBg overflow-hidden">
      {/* Left Column: Branding Content (Visible on MD and up) */}
      <div className="hidden lg:flex lg:w-1/2 bg-black/40 border-r border-darkBorder flex-col justify-between p-16 relative">
        {/* Decorative Background Blur */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accentBlue/10 rounded-full blur-[120px] animate-pulse-glow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accentPurple/10 rounded-full blur-[120px] animate-pulse-glow"></div>

        {/* Brand Header */}
        <div className="flex items-center space-x-3 z-10">
          <div className="bg-accentBlue/20 p-2.5 rounded-xl text-accentBlue">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.62 48.62 0 0112 20.9c4.756 0 8.773-2.73 10.731-6.703a60.371 60.371 0 00-.49-6.347m-18 0A48.536 48.536 0 0112 3c2.2 0 4.32.146 6.4.43m-18 6.717L12 13.5l9.789-4.223M11.977 21.084V13.5m0 0L22 10.25" />
            </svg>
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">StudentHub</span>
        </div>

        {/* Feature List */}
        <div className="my-auto z-10 max-w-lg space-y-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
            Your premium academic management platform.
          </h1>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <span className="text-accentBlue text-lg font-semibold mt-0.5">✦</span>
              <div>
                <h3 className="text-white font-medium text-lg">Clean Workspace</h3>
                <p className="text-textMuted mt-1 text-sm leading-relaxed">
                  A highly-focused SaaS environment designed to eliminate distractions and keep your lecture notes organized.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <span className="text-accentBlue text-lg font-semibold mt-0.5">✦</span>
              <div>
                <h3 className="text-white font-medium text-lg">Task Tracking</h3>
                <p className="text-textMuted mt-1 text-sm leading-relaxed">
                  Track deadlines, homework submissions, and exam tasks with clean priority status cards.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <span className="text-accentBlue text-lg font-semibold mt-0.5">✦</span>
              <div>
                <h3 className="text-white font-medium text-lg">Productivity Insights</h3>
                <p className="text-textMuted mt-1 text-sm leading-relaxed">
                  Stay updated with completion ratios and notes counts directly on your personal dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-zinc-600 z-10">
          &copy; {new Date().getFullYear()} StudentHub Inc. All rights reserved.
        </p>
      </div>

      {/* Right Column: Interaction Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 relative">
        {/* Glow behind panel */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accentBlue/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="w-full max-w-md space-y-8 z-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {isRegister ? 'Create your account' : 'Welcome back'}
            </h2>
            <p className="mt-2 text-sm text-textMuted">
              {isRegister 
                ? 'Register now to start tracking your academic streak.' 
                : 'Enter your credentials to access your academic hub.'}
            </p>
          </div>

          {errorMsg && (
            <div className="bg-accentRed/10 border border-accentRed/30 text-accentRed rounded-lg p-4 text-sm animate-fade-in">
              {errorMsg}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {isRegister && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full pl-10 pr-4 py-3 bg-zinc-950 border border-darkBorder hover:border-zinc-800 focus:border-accentBlue rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none transition"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full pl-10 pr-4 py-3 bg-zinc-950 border border-darkBorder hover:border-zinc-800 focus:border-accentBlue rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none transition"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-textMuted">
                  Password
                </label>
                {!isRegister && (
                  <a href="#forgot" className="text-xs text-zinc-500 hover:text-accentBlue transition">
                    Forgot password?
                  </a>
                )}
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 bg-zinc-950 border border-darkBorder hover:border-zinc-800 focus:border-accentBlue rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-zinc-500 hover:text-white transition"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loadingForm}
              className="w-full py-3 px-4 bg-white hover:bg-zinc-200 text-black font-semibold rounded-xl text-sm focus:outline-none transition shadow-lg flex items-center justify-center space-x-2"
            >
              {loadingForm ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span>{isRegister ? 'Sign up' : 'Sign in'}</span>
              )}
            </button>
          </form>

          {/* Social Sign In Alternatives */}
          <div className="space-y-4">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-darkBorder"></div>
              <span className="flex-shrink mx-4 text-xs text-zinc-500 uppercase tracking-widest">or continue with</span>
              <div className="flex-grow border-t border-darkBorder"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Google Link - Mock */}
              <button 
                onClick={() => {
                  setEmail('barathkumar271006@gmail.com');
                  setPassword('password');
                  setIsRegister(false);
                }}
                className="flex items-center justify-center space-x-2.5 py-3 bg-zinc-950 hover:bg-zinc-900 border border-darkBorder rounded-xl text-sm text-white font-medium transition"
              >
                {/* Google Icon SVG */}
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Google</span>
              </button>

              {/* GitHub Link - Mock */}
              <button 
                onClick={() => {
                  setName('S.BARATH KUMAR');
                  setEmail('barathkumar271006@gmail.com');
                  setPassword('password');
                  setIsRegister(true);
                }}
                className="flex items-center justify-center space-x-2.5 py-3 bg-zinc-950 hover:bg-zinc-900 border border-darkBorder rounded-xl text-sm text-white font-medium transition"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </button>
            </div>
            
            <button
              onClick={() => {
                // Pre-fill demo credentials
                setEmail('barathkumar271006@gmail.com');
                setPassword('password');
                setIsRegister(false);
              }}
              className="w-full text-center py-2 text-xs text-accentBlue hover:underline cursor-pointer"
            >
              Demo credentials: barathkumar271006@gmail.com / password (Click here to fill)
            </button>
          </div>

          {/* Toggle Register/Login */}
          <div className="text-center pt-2">
            <button
              onClick={() => {
                setIsRegister(!isRegister);
                setErrorMsg('');
              }}
              className="text-sm text-zinc-500 hover:text-white transition"
            >
              {isRegister ? (
                <span>Already have an account? <strong className="text-white hover:text-accentBlue font-medium">Sign in</strong></span>
              ) : (
                <span>Don't have an account? <strong className="text-white hover:text-accentBlue font-medium">Sign up</strong></span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
