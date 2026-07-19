import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, ShieldCheck, Award, GraduationCap } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  // Helper to extract first name initial or abbreviation
  const getInitials = (name) => {
    if (!name) return 'SK';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto max-w-7xl mx-auto space-y-8">
      {/* Top Header */}
      <header>
        <span className="text-xs font-semibold text-textMuted tracking-wider uppercase">← Back to Dashboard</span>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Profile & Settings ⚙️</h1>
        <p className="text-sm text-textMuted mt-0.5">Manage your account details and preferences.</p>
      </header>

      {/* Main content grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Profile Card */}
        <div className="lg:col-span-2 p-6 bg-darkCard border border-darkBorder rounded-2xl space-y-6 relative overflow-hidden">
          <div className="absolute -top-1/4 -left-1/4 w-80 h-80 bg-accentPurple/5 rounded-full blur-[80px]"></div>

          <h3 className="text-xs font-bold text-textMuted uppercase tracking-wider flex items-center space-x-1.5 border-b border-darkBorder/40 pb-3">
            <User className="w-4 h-4 text-accentPurple" />
            <span>Personal Information</span>
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-accentPurple/10 border border-accentPurple/20 flex items-center justify-center font-bold text-3xl text-accentPurple shadow-lg">
              {getInitials(user?.name)}
            </div>

            <div className="space-y-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold text-white tracking-tight">{user?.name || 'S.BARATH KUMAR'}</h2>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-accentGreen/10 border border-accentGreen/20 rounded-full text-accentGreen text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-accentGreen animate-pulse"></span>
                <span>{user?.role || 'Active Student'}</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="p-4 bg-zinc-950/40 border border-darkBorder/60 rounded-xl space-y-1.5">
              <span className="text-[10px] font-bold text-textMuted uppercase tracking-wider block">Full Name</span>
              <div className="flex items-center space-x-2 text-white font-medium text-sm">
                <GraduationCap className="w-4 h-4 text-accentPurple" />
                <span>{user?.name || 'S.BARATH KUMAR'}</span>
              </div>
            </div>

            <div className="p-4 bg-zinc-950/40 border border-darkBorder/60 rounded-xl space-y-1.5">
              <span className="text-[10px] font-bold text-textMuted uppercase tracking-wider block">Email Address</span>
              <div className="flex items-center space-x-2 text-white font-medium text-sm">
                <Mail className="w-4 h-4 text-accentBlue" />
                <span>{user?.email || 'barathkumar271006@gmail.com'}</span>
              </div>
            </div>

            <div className="p-4 bg-zinc-950/40 border border-darkBorder/60 rounded-xl space-y-1.5">
              <span className="text-[10px] font-bold text-textMuted uppercase tracking-wider block">Member Since</span>
              <div className="flex items-center space-x-2 text-white font-medium text-sm">
                <Calendar className="w-4 h-4 text-accentOrange" />
                <span>June 22, 2026</span>
              </div>
            </div>

            <div className="p-4 bg-zinc-950/40 border border-darkBorder/60 rounded-xl space-y-1.5">
              <span className="text-[10px] font-bold text-textMuted uppercase tracking-wider block">Security Tier</span>
              <div className="flex items-center space-x-2 text-white font-medium text-sm">
                <ShieldCheck className="w-4 h-4 text-accentGreen" />
                <span>Student Hub Verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Account Overview Sidebar Card */}
        <div className="p-6 bg-darkCard border border-darkBorder rounded-2xl space-y-4">
          <h3 className="text-xs font-bold text-textMuted uppercase tracking-wider flex items-center space-x-1.5 border-b border-darkBorder/40 pb-3">
            <Award className="w-4 h-4 text-accentGold" />
            <span>Account Overview</span>
          </h3>

          <div className="space-y-4 pt-2">
            {[
              { label: 'Academic Tier', value: 'Premium Member' },
              { label: 'Active Streak', value: `${user?.streak || 4} Days` },
              { label: 'Database Status', value: 'MongoDB Connected' },
              { label: 'Server Region', value: 'Local Node Cluster' }
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <span className="text-textMuted">{item.label}</span>
                <span className="font-semibold text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

      </section>
    </div>
  );
};

export default Profile;
