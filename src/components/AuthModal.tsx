import React, { useState } from 'react';
import {
  Lock,
  Mail,
  User,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  Key,
  Smartphone,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
}) => {
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('hero@codedex.io');
  const [password, setPassword] = useState('••••••••');
  const [username, setUsername] = useState('PixelAdventurer');

  // 2FA Verification Challenge Step
  const [requires2FA, setRequires2FA] = useState(false);
  const [totpInput, setTotpInput] = useState('');
  const [simulatedCode, setSimulatedCode] = useState('842915');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleFirstStepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (currentUser.twoFactorEnabled) {
      // Trigger 2FA step
      setRequires2FA(true);
    } else {
      // Direct sign in
      completeAuth();
    }
  };

  const handle2FASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totpInput !== simulatedCode && totpInput.length !== 6 && !totpInput.includes('-')) {
      setErrorMessage('Incorrect 2FA verification code. Please check your authenticator.');
      return;
    }

    completeAuth();
  };

  const completeAuth = () => {
    const updated: UserProfile = {
      ...currentUser,
      username: username || currentUser.username,
      name: username || currentUser.name,
      isGuest: false,
    };

    onLoginSuccess(updated);
    onClose();

    confetti({
      particleCount: 40,
      spread: 50,
      colors: ['#10b981', '#f59e0b'],
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 space-y-5 pixel-shadow relative">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center text-lg pixel-shadow-sm font-bold">
              👾
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-100 font-pixel text-xs text-amber-400">
                CODESTORY VAULT
              </h3>
              <p className="text-[11px] text-slate-400">Secure Adventurer Authentication</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {!requires2FA ? (
          <div>
            {/* Tabs */}
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 mb-4">
              <button
                type="button"
                onClick={() => setTab('signin')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  tab === 'signin' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setTab('signup')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  tab === 'signup' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleFirstStepSubmit} className="space-y-3 text-xs">
              {tab === 'signup' && (
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Adventurer Username</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={e => setUsername(e.target.value)}
                      placeholder="e.g. CyberKnight"
                      className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-slate-400 font-bold mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Master Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {currentUser.twoFactorEnabled && (
                <div className="p-2.5 bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-center gap-2 text-[11px] text-emerald-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>2FA Active on this account. You will be prompted for your code.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full mt-2 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs pixel-shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{tab === 'signin' ? 'Unlock Account' : 'Embark on Journey'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        ) : (
          /* Multi-Factor Verification Challenge Step */
          <form onSubmit={handle2FASubmit} className="space-y-4 text-xs">
            <div className="p-3 bg-indigo-950/40 border border-indigo-500/30 rounded-xl space-y-1.5">
              <div className="flex items-center gap-1.5 text-indigo-300 font-bold">
                <Smartphone className="w-4 h-4 text-indigo-400" />
                <span>Multi-Factor Verification Required</span>
              </div>
              <p className="text-indigo-200/80 text-[11px]">
                Please enter the 6-digit TOTP verification code from your Authenticator app (e.g. Google Authenticator / Authy).
              </p>
            </div>

            {/* Test Helper Pill */}
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Demo Code Generator:</span>
              <button
                type="button"
                onClick={() => setTotpInput(simulatedCode)}
                className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-bold hover:bg-amber-500/30 cursor-pointer"
              >
                Auto-fill: {simulatedCode}
              </button>
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1 text-center">
                Enter 6-Digit Authenticator Code
              </label>
              <input
                type="text"
                autoFocus
                maxLength={9}
                value={totpInput}
                onChange={e => {
                  setTotpInput(e.target.value);
                  setErrorMessage('');
                }}
                placeholder="• • • • • •"
                className="w-full text-center tracking-widest text-xl font-mono p-3 bg-slate-950 border border-slate-800 rounded-xl text-amber-400 focus:outline-none focus:border-amber-400"
              />
              {errorMessage && (
                <p className="text-rose-400 text-[11px] text-center mt-1.5">{errorMessage}</p>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setRequires2FA(false)}
                className="text-slate-400 hover:text-white text-xs"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer pixel-shadow-sm"
              >
                Verify & Enter Vault
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
