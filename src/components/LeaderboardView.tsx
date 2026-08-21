import React, { useState } from 'react';
import {
  Trophy,
  Flame,
  Sparkles,
  Search,
  Users,
  Shield,
  Medal,
  Crown,
  Heart,
  TrendingUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LeaderboardUser, LeagueTier, UserProfile } from '../types';
import { LEADERBOARD_USERS } from '../data/leaderboardData';

interface LeaderboardViewProps {
  currentUser: UserProfile;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ currentUser }) => {
  const [activeLeague, setActiveLeague] = useState<LeagueTier>('Grandmaster');
  const [filterTab, setFilterTab] = useState<'weekly' | 'allTime' | 'streaks'>('weekly');
  const [searchQuery, setSearchQuery] = useState('');
  const [usersList, setUsersList] = useState<LeaderboardUser[]>(() => {
    // Inject current user into leaderboard
    const userRow: LeaderboardUser = {
      id: currentUser.id,
      username: currentUser.username,
      name: currentUser.name,
      avatar: currentUser.avatar,
      title: currentUser.title,
      league: 'Bronze',
      weeklyXp: currentUser.xp,
      totalXp: currentUser.xp,
      streakDays: currentUser.streakDays,
      rank: 8,
      isCurrentUser: true,
      cheersReceived: 5,
      badgesCount: currentUser.unlockedBadgeIds.length,
    };
    return [...LEADERBOARD_USERS, userRow];
  });

  const [cheeredIds, setCheeredIds] = useState<Set<string>>(new Set());

  const handleCheer = (userId: string) => {
    if (cheeredIds.has(userId)) return;

    setCheeredIds(prev => new Set(prev).add(userId));
    setUsersList(prev =>
      prev.map(u => (u.id === userId ? { ...u, cheersReceived: u.cheersReceived + 1 } : u))
    );

    confetti({
      particleCount: 30,
      spread: 45,
      origin: { y: 0.7 },
      colors: ['#f59e0b', '#ec4899', '#3b82f6'],
    });
  };

  // Filter and sort users
  const filteredUsers = usersList
    .filter(u => {
      const matchSearch =
        u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchSearch) return false;
      return true;
    })
    .sort((a, b) => {
      if (filterTab === 'streaks') return b.streakDays - a.streakDays;
      if (filterTab === 'allTime') return b.totalXp - a.totalXp;
      return b.weeklyXp - a.weeklyXp;
    })
    .map((u, idx) => ({ ...u, dynamicRank: idx + 1 }));

  const topThree = filteredUsers.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 pixel-shadow flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="font-pixel text-xs text-amber-400">HALL OF FAME</span>
            <span className="text-slate-500">•</span>
            <span className="text-xs font-mono text-emerald-400">Weekly League Reset in 2d 14h</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center justify-center md:justify-start gap-3">
            <Trophy className="w-8 h-8 text-amber-400" />
            Social Leaderboards
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
            Compete with fellow coders across the globe, maintain your daily streak flames, and climb into the Grandmaster league!
          </p>
        </div>

        {/* League Tiers Pills */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 overflow-x-auto">
          {(['Bronze', 'Silver', 'Gold', 'Diamond', 'Grandmaster'] as LeagueTier[]).map(tier => (
            <button
              key={tier}
              onClick={() => setActiveLeague(tier)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeLeague === tier
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tier === 'Grandmaster' && '👑 '}
              {tier === 'Diamond' && '💎 '}
              {tier === 'Gold' && '🥇 '}
              {tier === 'Silver' && '🥈 '}
              {tier === 'Bronze' && '🥉 '}
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium Champions */}
      {topThree.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          {/* 2nd Place (Left) */}
          <div className="order-2 md:order-1 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 text-center flex flex-col items-center justify-between relative overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-slate-700 text-slate-300 font-bold flex items-center justify-center text-xs mb-2">
              🥈 2nd
            </div>
            <div className="text-3xl mb-2">{topThree[1].avatar}</div>
            <h3 className="font-bold text-slate-100 text-sm">{topThree[1].username}</h3>
            <p className="text-[11px] text-slate-400 font-mono mb-3">{topThree[1].title}</p>
            <div className="flex items-center gap-3 text-xs bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="text-amber-400 font-mono font-bold">{topThree[1].weeklyXp} XP</span>
              <span className="text-orange-400 font-mono flex items-center gap-1">
                <Flame className="w-3 h-3 fill-orange-400" /> {topThree[1].streakDays}d
              </span>
            </div>
          </div>

          {/* 1st Place (Center - Prominent) */}
          <div className="order-1 md:order-2 bg-gradient-to-b from-amber-500/20 to-slate-900 border-2 border-amber-400/60 rounded-2xl p-6 text-center flex flex-col items-center justify-between relative pixel-shadow-amber -translate-y-2">
            <div className="absolute -top-3 bg-amber-400 text-slate-950 font-pixel text-[10px] px-3 py-1 rounded-full font-bold flex items-center gap-1">
              <Crown className="w-3 h-3 fill-slate-950" /> CHAMPION
            </div>
            <div className="text-4xl my-2 animate-bounce">{topThree[0].avatar}</div>
            <h3 className="font-extrabold text-amber-300 text-base">{topThree[0].username}</h3>
            <p className="text-xs text-slate-300 font-mono mb-3">{topThree[0].title}</p>
            <div className="flex items-center gap-4 text-xs bg-slate-950/90 px-4 py-2 rounded-xl border border-amber-400/30">
              <span className="text-amber-400 font-mono font-bold text-sm">{topThree[0].weeklyXp} XP</span>
              <span className="text-orange-400 font-mono font-bold flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-orange-400" /> {topThree[0].streakDays}d
              </span>
            </div>
          </div>

          {/* 3rd Place (Right) */}
          <div className="order-3 md:order-3 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 text-center flex flex-col items-center justify-between relative overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-amber-800/40 text-amber-400 font-bold flex items-center justify-center text-xs mb-2">
              🥉 3rd
            </div>
            <div className="text-3xl mb-2">{topThree[2].avatar}</div>
            <h3 className="font-bold text-slate-100 text-sm">{topThree[2].username}</h3>
            <p className="text-[11px] text-slate-400 font-mono mb-3">{topThree[2].title}</p>
            <div className="flex items-center gap-3 text-xs bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="text-amber-400 font-mono font-bold">{topThree[2].weeklyXp} XP</span>
              <span className="text-orange-400 font-mono flex items-center gap-1">
                <Flame className="w-3 h-3 fill-orange-400" /> {topThree[2].streakDays}d
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard Table & Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden pixel-shadow">
        {/* Table Filter Controls */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setFilterTab('weekly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                filterTab === 'weekly' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Weekly League
            </button>
            <button
              onClick={() => setFilterTab('allTime')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                filterTab === 'allTime' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              All-Time Legends
            </button>
            <button
              onClick={() => setFilterTab('streaks')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                filterTab === 'streaks' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Longest Streaks 🔥
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search adventurer..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-slate-800 overflow-x-auto">
          {filteredUsers.map((u, idx) => {
            const hasCheered = cheeredIds.has(u.id);

            return (
              <div
                key={u.id}
                className={`flex items-center justify-between p-4 px-6 text-xs transition-colors ${
                  u.isCurrentUser
                    ? 'bg-amber-500/10 border-l-4 border-amber-400'
                    : 'hover:bg-slate-800/40'
                }`}
              >
                {/* Rank & User Info */}
                <div className="flex items-center gap-4 min-w-[220px]">
                  <span className="font-pixel text-xs text-slate-400 w-6 text-center">
                    {u.dynamicRank === 1 ? '🥇' : u.dynamicRank === 2 ? '🥈' : u.dynamicRank === 3 ? '🥉' : `#${u.dynamicRank}`}
                  </span>

                  <div className="text-2xl">{u.avatar}</div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-100 text-sm">{u.username}</span>
                      {u.isCurrentUser && (
                        <span className="px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 font-pixel text-[9px] font-bold">
                          YOU
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">{u.title}</span>
                  </div>
                </div>

                {/* Streak */}
                <div className="hidden sm:flex items-center gap-1.5 text-orange-400 font-mono font-bold">
                  <Flame className="w-4 h-4 fill-orange-400" />
                  <span>{u.streakDays}d streak</span>
                </div>

                {/* Badges count */}
                <div className="hidden md:flex items-center gap-1 text-slate-300 font-mono">
                  <Shield className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{u.badgesCount} badges</span>
                </div>

                {/* XP Score */}
                <div className="text-right font-mono">
                  <div className="text-amber-400 font-extrabold text-sm">
                    {filterTab === 'allTime' ? u.totalXp : u.weeklyXp} XP
                  </div>
                  <span className="text-[10px] text-slate-500">
                    {filterTab === 'allTime' ? 'Total XP' : 'This Week'}
                  </span>
                </div>

                {/* Cheer High-Five Button */}
                <div>
                  <button
                    onClick={() => handleCheer(u.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                      hasCheered
                        ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                        : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
                    }`}
                  >
                    <span>👏</span>
                    <span className="font-mono">{u.cheersReceived}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
