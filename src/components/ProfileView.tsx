import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  ShieldAlert,
  Flame,
  Sparkles,
  Award,
  Lock,
  Key,
  QrCode,
  CheckCircle2,
  Copy,
  Check,
  Smartphone,
  RefreshCw,
  Edit3,
  BookOpen,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProfile, Badge } from '../types';
import { ALL_BADGES } from '../data/badges';
import { calculateLevel } from '../services/storage';

interface ProfileViewProps {
  user: UserProfile;
  onUpdateUser: (updated: UserProfile) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdateUser }) => {
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editUsername, setEditUsername] = useState(user.username);
  const [editAvatar, setEditAvatar] = useState(user.avatar);
  const [editTitle, setEditTitle] = useState(user.title);

  // 2FA Setup State
  const [isSettingUp2FA, setIsSettingUp2FA] = useState(false);
  const [verificationCodeInput, setVerificationCodeInput] = useState('');
  const [simulatedSecretKey] = useState('JBSWY3DPEHPK3PXP');
  const [simulatedTotpCode, setSimulatedTotpCode] = useState('842915');
  const [backupCodes, setBackupCodes] = useState<string[]>([
    'A7B2-9F1C',
    '83D4-2E7A',
    'C91F-44B8',
    '3F6A-11E9',
    '99D2-7CA3',
  ]);
  const [copiedKey, setCopiedKey] = useState(false);
  const [error2FA, setError2FA] = useState('');

  const levelInfo = calculateLevel(user.xp);

  const avatarChoices = ['🧙‍♂️', '🥷', '🤖', '👾', '🦊', '🐉', '⚡', '🔮', '👑', '🛡️', '🧙‍♀️', '🚀'];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      username: editUsername.trim() || user.username,
      avatar: editAvatar,
      title: editTitle.trim() || user.title,
    });
    setIsEditingProfile(false);
  };

  const handleToggleFreeze = () => {
    onUpdateUser({
      ...user,
      streakFreezeActive: !user.streakFreezeActive,
    });
  };

  const handleGenerateNewSimulatedTotp = () => {
    const randomCode = Math.floor(100000 + Math.random() * 900000).toString();
    setSimulatedTotpCode(randomCode);
    setVerificationCodeInput(randomCode); // Quick-fill for demo convenience
  };

  const handleVerifyAndEnable2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCodeInput !== simulatedTotpCode && verificationCodeInput.length !== 6) {
      setError2FA('Invalid 6-digit verification code. Please check your authenticator app.');
      return;
    }

    onUpdateUser({
      ...user,
      twoFactorEnabled: true,
      twoFactorSecret: simulatedSecretKey,
      twoFactorBackupCodes: backupCodes,
      unlockedBadgeIds: Array.from(new Set([...user.unlockedBadgeIds, 'vault-guardian'])),
    });

    setIsSettingUp2FA(false);
    setError2FA('');

    confetti({
      particleCount: 50,
      spread: 60,
      colors: ['#10b981', '#f59e0b', '#3b82f6'],
    });
  };

  const handleDisable2FA = () => {
    onUpdateUser({
      ...user,
      twoFactorEnabled: false,
      twoFactorSecret: undefined,
    });
  };

  const handleCopySecret = () => {
    navigator.clipboard.writeText(simulatedSecretKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  // Generate 30-day activity heatmap
  const days = Array.from({ length: 28 }).map((_, i) => {
    const active = i >= 28 - user.streakDays;
    return { day: i + 1, active };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Hero Profile Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 pixel-shadow relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            {/* Avatar */}
            <div className="relative group">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-500 flex items-center justify-center text-4xl pixel-shadow border-2 border-slate-700">
                {user.avatar}
              </div>
              <button
                onClick={() => setIsEditingProfile(true)}
                className="absolute -bottom-2 -right-2 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 text-xs cursor-pointer"
                title="Edit avatar & title"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Identity Info */}
            <div className="space-y-1">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="font-pixel text-xs text-amber-400">HERO SCRIBE</span>
                {user.twoFactorEnabled && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                    <ShieldCheck className="w-3 h-3" />
                    2FA PROTECTED
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-extrabold text-slate-100">{user.username}</h1>
              <p className="text-xs text-slate-400 font-mono">{user.title}</p>

              <div className="flex items-center justify-center sm:justify-start gap-3 pt-2 text-xs text-slate-300">
                <span className="flex items-center gap-1 text-orange-400 font-bold font-mono">
                  <Flame className="w-4 h-4 fill-orange-400" />
                  {user.streakDays} Day Streak
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1 text-amber-400 font-bold font-mono">
                  <Sparkles className="w-4 h-4" />
                  {user.xp} Total XP
                </span>
              </div>
            </div>
          </div>

          {/* Quick Edit Profile Button */}
          <button
            id="btn-edit-hero-profile"
            onClick={() => setIsEditingProfile(true)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Customize Hero</span>
          </button>
        </div>

        {/* Level Progression Progress Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-300 font-bold">
              Level {levelInfo.level} Progression
            </span>
            <span className="text-amber-400 font-bold">
              {levelInfo.currentLevelXp} / {levelInfo.nextLevelXp} XP ({levelInfo.progressPercent}%)
            </span>
          </div>
          <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-indigo-400 transition-all duration-700"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Two Column Grid: Streaks & Activity Heatmap vs 2FA Security Center */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Streak Heatmap & Stats */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 pixel-shadow space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />
              <h2 className="font-bold text-sm text-slate-100">Daily Streak & Habit Flame</h2>
            </div>
            <button
              onClick={handleToggleFreeze}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                user.streakFreezeActive
                  ? 'bg-sky-500/20 border-sky-500/40 text-sky-300'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              ❄️ Freeze: {user.streakFreezeActive ? 'ACTIVE' : 'OFF'}
            </button>
          </div>

          {/* 4-Week Mini Heatmap */}
          <div className="space-y-2">
            <div className="text-xs text-slate-400 font-mono">Recent 28-Day Consistency Map:</div>
            <div className="grid grid-cols-7 gap-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
              {days.map(d => (
                <div
                  key={d.day}
                  className={`aspect-square rounded-md flex items-center justify-center text-[10px] font-mono font-bold transition-transform hover:scale-110 ${
                    d.active
                      ? 'bg-amber-500 text-slate-950 pixel-shadow-sm'
                      : 'bg-slate-800/60 text-slate-600'
                  }`}
                  title={`Day ${d.day}: ${d.active ? 'Streak Maintained 🔥' : 'Rest day'}`}
                >
                  {d.day}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1">
              <span>Less active</span>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-slate-800" />
                <div className="w-3 h-3 rounded bg-amber-500/40" />
                <div className="w-3 h-3 rounded bg-amber-500" />
              </div>
              <span>Daily Flame 🔥</span>
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Factor Authentication (2FA) Security Hub */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 pixel-shadow space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {user.twoFactorEnabled ? (
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-amber-400" />
              )}
              <h2 className="font-bold text-sm text-slate-100">Multi-Factor Authentication (2FA)</h2>
            </div>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                user.twoFactorEnabled
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              }`}
            >
              {user.twoFactorEnabled ? 'ENFORCED' : 'UNSECURED'}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Protect your code vault and quest achievements by verifying login sessions with time-based one-time passwords (TOTP) from Google Authenticator, Authy, or Passkeys.
          </p>

          {user.twoFactorEnabled ? (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-xl space-y-2 text-xs">
                <div className="flex items-center gap-2 text-emerald-300 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>2FA Defense Matrix Active</span>
                </div>
                <p className="text-emerald-200/80 text-[11px]">
                  All sign-ins require your 6-digit TOTP security code. Secret key registered on your authenticator app.
                </p>
              </div>

              {/* Backup Codes Viewer */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <span className="text-[11px] font-mono font-bold text-slate-300 flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-amber-400" />
                  Backup Recovery Codes (Stored Safely)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px] text-slate-400">
                  {user.twoFactorBackupCodes?.map((code, idx) => (
                    <div key={idx} className="bg-slate-900 p-1.5 rounded text-center border border-slate-800">
                      {code}
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleDisable2FA}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-rose-950 hover:text-rose-300 hover:border-rose-800 border border-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-all"
              >
                Disable Two-Factor Authentication
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-200 leading-relaxed">
                ⚠️ Your account is only protected by basic credentials. Enabling 2FA unlocks the exclusive <strong>"Vault Guardian"</strong> rarity badge!
              </div>

              <button
                id="btn-enable-2fa-modal"
                onClick={() => setIsSettingUp2FA(true)}
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs pixel-shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Lock className="w-4 h-4" />
                <span>Configure Multi-Factor Verification (2FA)</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Collectible Badges Gallery */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 pixel-shadow space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-pixel text-xs text-amber-400">ACHIEVEMENTS</span>
              <span className="text-slate-500">•</span>
              <span className="text-xs font-mono text-emerald-400">
                {user.unlockedBadgeIds.length}/{ALL_BADGES.length} Collected
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              Collectible Badges & Trophies
            </h2>
          </div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {ALL_BADGES.map(badge => {
            const isUnlocked = user.unlockedBadgeIds.includes(badge.id);

            return (
              <div
                key={badge.id}
                onClick={() => setSelectedBadge(badge)}
                className={`p-4 rounded-xl border flex flex-col items-center text-center justify-between transition-all cursor-pointer ${
                  isUnlocked
                    ? 'bg-slate-950 border-amber-400/40 hover:border-amber-400 hover:scale-105 pixel-shadow-sm'
                    : 'bg-slate-950/40 border-slate-800/80 opacity-50 hover:opacity-80'
                }`}
              >
                <div className="text-3xl my-2">{badge.icon}</div>
                <div className="space-y-1">
                  <h3 className="font-bold text-xs text-slate-200 line-clamp-1">{badge.name}</h3>
                  <span
                    className={`inline-block px-1.5 py-0.2 rounded text-[9px] font-mono uppercase ${
                      badge.rarity === 'Legendary'
                        ? 'bg-amber-400/20 text-amber-300'
                        : badge.rarity === 'Epic'
                        ? 'bg-purple-400/20 text-purple-300'
                        : badge.rarity === 'Rare'
                        ? 'bg-sky-400/20 text-sky-300'
                        : 'bg-slate-700/40 text-slate-300'
                    }`}
                  >
                    {badge.rarity}
                  </span>
                </div>
                <span className="mt-2 text-[10px] text-amber-400 font-mono font-bold">
                  +{badge.xpBonus} XP
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2FA Setup Modal */}
      {isSettingUp2FA && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 space-y-5 pixel-shadow relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>Configure 2FA Authenticator</span>
              </h3>
              <button
                onClick={() => setIsSettingUp2FA(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <p className="text-slate-300 leading-relaxed">
                1. Scan this simulated QR code in your Authenticator app or copy the secret key below:
              </p>

              {/* QR Simulation Box */}
              <div className="flex flex-col items-center justify-center p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="w-32 h-32 bg-white rounded-lg p-2 flex items-center justify-center">
                  {/* Stylized QR Visual */}
                  <div className="w-full h-full border-4 border-slate-900 p-1 flex flex-col justify-between">
                    <div className="flex justify-between">
                      <div className="w-6 h-6 bg-slate-900" />
                      <div className="w-6 h-6 bg-slate-900" />
                    </div>
                    <div className="text-center font-mono text-[9px] font-bold text-slate-900">
                      CODESTORY 2FA
                    </div>
                    <div className="flex justify-between">
                      <div className="w-6 h-6 bg-slate-900" />
                      <div className="w-2 h-2 bg-slate-900 self-center" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                  <span>Secret: <strong>{simulatedSecretKey}</strong></span>
                  <button
                    onClick={handleCopySecret}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="Copy Secret"
                  >
                    {copiedKey ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
              </div>

              {/* Demo Helper Generator */}
              <div className="bg-indigo-950/40 p-3 rounded-xl border border-indigo-500/30 flex items-center justify-between text-[11px]">
                <div className="text-indigo-200">
                  <span>Demo Authenticator Code: </span>
                  <strong className="font-mono text-amber-300 text-sm ml-1">{simulatedTotpCode}</strong>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateNewSimulatedTotp}
                  className="px-2 py-1 rounded bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 font-bold text-[10px]"
                >
                  Generate New
                </button>
              </div>

              {/* Form Input */}
              <form onSubmit={handleVerifyAndEnable2FA} className="space-y-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">
                    2. Enter 6-digit Code from Authenticator
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={verificationCodeInput}
                    onChange={e => {
                      setVerificationCodeInput(e.target.value);
                      setError2FA('');
                    }}
                    placeholder="e.g. 842915"
                    className="w-full text-center tracking-widest text-lg font-mono p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-amber-400 focus:outline-none focus:border-amber-400"
                  />
                  {error2FA && <p className="text-rose-400 text-[11px] mt-1">{error2FA}</p>}
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSettingUp2FA(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold"
                  >
                    Confirm & Activate 2FA
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 space-y-4 pixel-shadow relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-amber-400" />
                <span>Customize Hero Identity</span>
              </h3>
              <button
                onClick={() => setIsEditingProfile(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-2">Select Hero Avatar</label>
                <div className="grid grid-cols-6 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  {avatarChoices.map(av => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => setEditAvatar(av)}
                      className={`text-2xl p-2 rounded-lg transition-all cursor-pointer ${
                        editAvatar === av
                          ? 'bg-amber-500 text-slate-950 scale-110'
                          : 'hover:bg-slate-800'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Hero Username</label>
                <input
                  type="text"
                  required
                  value={editUsername}
                  onChange={e => setEditUsername(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Hero Title</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
                >
                  Save Hero Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
