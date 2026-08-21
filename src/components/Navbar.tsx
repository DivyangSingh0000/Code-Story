import React, { useState } from 'react';
import {
  Sparkles,
  Flame,
  Wifi,
  WifiOff,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  Trophy,
  MessageSquare,
  Code2,
  Map,
  User as UserIcon,
  CheckCircle2,
} from 'lucide-react';
import { ActiveTab, UserProfile, SyncQueueItem } from '../types';
import { calculateLevel } from '../services/storage';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  user: UserProfile;
  syncQueue: SyncQueueItem[];
  isOnline: boolean;
  isSimulatedOffline: boolean;
  onToggleNetworkSimulation: () => void;
  onManualSync: () => void;
  isSyncing: boolean;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  syncQueue,
  isOnline,
  isSimulatedOffline,
  onToggleNetworkSimulation,
  onManualSync,
  isSyncing,
  onOpenAuth,
}) => {
  const [showNetworkMenu, setShowNetworkMenu] = useState(false);
  const levelInfo = calculateLevel(user.xp);

  const effectiveOnline = isOnline && !isSimulatedOffline;

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900/95 backdrop-blur border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('quests')}
            className="flex items-center gap-2.5 group text-left cursor-pointer focus:outline-none"
            id="nav-brand-btn"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 via-amber-500 to-emerald-500 flex items-center justify-center pixel-shadow-sm group-hover:scale-105 transition-transform">
              <span className="text-xl">👾</span>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-pixel text-xs tracking-wider text-amber-400">CODESTORY</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-semibold">ADVENTURE</span>
              </div>
              <p className="text-[11px] text-slate-400">Begin your journey of coding</p>
            </div>
          </button>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800/80">
          <button
            id="tab-quests"
            onClick={() => setActiveTab('quests')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'quests'
                ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Quests Map</span>
          </button>

          <button
            id="tab-editor"
            onClick={() => setActiveTab('editor')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'editor'
                ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code Lab</span>
          </button>

          <button
            id="tab-leaderboard"
            onClick={() => setActiveTab('leaderboard')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'leaderboard'
                ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Leaderboard</span>
          </button>

          <button
            id="tab-forum"
            onClick={() => setActiveTab('forum')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'forum'
                ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Forum</span>
          </button>

          <button
            id="tab-profile"
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <UserIcon className="w-3.5 h-3.5" />
            <span>My Hero</span>
          </button>
        </nav>

        {/* Right Status / Gamification Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Daily Streak */}
          <div
            title={`${user.streakDays} Day Streak! Practice daily to keep the flame alive.`}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold"
          >
            <Flame className="w-4 h-4 fill-orange-500 animate-pulse text-orange-400" />
            <span className="font-mono">{user.streakDays}d</span>
          </div>

          {/* Level & XP */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="font-mono">LVL {levelInfo.level}</span>
            </div>
            <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-400 font-mono">
              {levelInfo.currentLevelXp}/{levelInfo.nextLevelXp}
            </span>
          </div>

          {/* Offline / Online Sync Pill */}
          <div className="relative">
            <button
              id="btn-network-status"
              onClick={() => setShowNetworkMenu(!showNetworkMenu)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                effectiveOnline
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                  : 'bg-amber-500/10 border-amber-500/40 text-amber-300 hover:bg-amber-500/20'
              }`}
            >
              {effectiveOnline ? (
                <Wifi className="w-3.5 h-3.5" />
              ) : (
                <WifiOff className="w-3.5 h-3.5 text-amber-400" />
              )}
              <span className="hidden sm:inline font-mono">
                {effectiveOnline ? 'Online' : 'Offline'}
              </span>
              {syncQueue.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold">
                  {syncQueue.length}
                </span>
              )}
            </button>

            {/* Network / Sync Dropdown */}
            {showNetworkMenu && (
              <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-2xl z-50 text-xs">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                  <div className="font-bold flex items-center gap-1.5 text-slate-200">
                    {effectiveOnline ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <WifiOff className="w-4 h-4 text-amber-400" />
                    )}
                    {effectiveOnline ? 'Cloud Sync Active' : 'Offline Storage Active'}
                  </div>
                  <button
                    onClick={() => setShowNetworkMenu(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-slate-300 text-[11px] mb-3 leading-relaxed">
                  {effectiveOnline
                    ? 'All code submissions, XP gains, and forum posts are syncing seamlessly with the server.'
                    : 'You can continue coding quests offline! Progress is cached locally in IndexedDB and will auto-sync when online.'}
                </p>

                {syncQueue.length > 0 && (
                  <div className="bg-slate-950 p-2 rounded-lg mb-3 border border-slate-800">
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Queued Actions:</span>
                      <span className="font-mono font-bold text-amber-400">{syncQueue.length} pending</span>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <button
                    id="btn-trigger-sync"
                    disabled={!effectiveOnline || isSyncing || syncQueue.length === 0}
                    onClick={() => {
                      onManualSync();
                      setShowNetworkMenu(false);
                    }}
                    className={`w-full py-1.5 px-3 rounded-lg font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      effectiveOnline && syncQueue.length > 0
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                    {isSyncing ? 'Syncing Queue...' : 'Sync Queued Progress'}
                  </button>

                  <button
                    id="btn-toggle-offline-sim"
                    onClick={() => {
                      onToggleNetworkSimulation();
                    }}
                    className="w-full py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-[11px] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isSimulatedOffline ? '📶 Disable Offline Sim (Go Online)' : '✈️ Simulate Offline Mode'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 2FA Shield & Auth Profile Button */}
          <button
            id="btn-profile-auth"
            onClick={onOpenAuth}
            className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold cursor-pointer transition-all"
          >
            <div className="text-base">{user.avatar || '🧙‍♂️'}</div>
            <span className="hidden md:inline font-mono text-slate-200">{user.username}</span>
            {user.twoFactorEnabled ? (
              <span title="2FA Active (Protected)" className="text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
              </span>
            ) : (
              <span title="2FA Not Enabled" className="text-amber-400">
                <ShieldAlert className="w-3.5 h-3.5" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <div className="md:hidden flex items-center justify-around bg-slate-950 border-t border-slate-800 py-2 px-1 text-[11px]">
        <button
          onClick={() => setActiveTab('quests')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'quests' ? 'text-amber-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Map className="w-4 h-4" />
          <span>Quests</span>
        </button>

        <button
          onClick={() => setActiveTab('editor')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'editor' ? 'text-amber-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>Code Lab</span>
        </button>

        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'leaderboard' ? 'text-amber-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Ranks</span>
        </button>

        <button
          onClick={() => setActiveTab('forum')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'forum' ? 'text-amber-400 font-bold' : 'text-slate-400'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Forum</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'profile' ? 'text-amber-400 font-bold' : 'text-slate-400'
          }`}
        >
          <UserIcon className="w-4 h-4" />
          <span>Profile</span>
        </button>
      </div>
    </header>
  );
};
