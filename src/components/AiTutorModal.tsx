import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  Sparkles,
  Send,
  X,
  Bot,
  HelpCircle,
  Bug,
  BookOpen,
  Star,
  RefreshCw,
  Code2,
  Copy,
  Check,
  Zap,
  RotateCcw,
  Sliders,
  Award,
  CheckCircle2,
  Terminal,
  Shield,
  Lightbulb,
  User,
} from 'lucide-react';
import { Lesson } from '../types';

interface AiTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: Lesson;
  currentCode: string;
  initialAction?: 'hint' | 'explain' | 'debug' | 'review' | 'chat' | 'quiz' | 'refactor';
  customContextMessage?: string;
  onApplyCode?: (code: string) => void;
}

interface Message {
  id: string;
  role: 'user' | 'dex';
  text: string;
  timestamp: string;
  isAi?: boolean;
  modeBadge?: string;
}

type PersonaMode = 'mentor' | 'slayer' | 'architect' | 'challenger';

const removeEmojis = (str: string): string => {
  return str
    .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{2300}-\u{23FF}\u{2B50}\u{200D}\u{FE0F}]/gu, '')
    .replace(/[ ]{2,}/g, ' ');
};

export const AiTutorModal: React.FC<AiTutorModalProps> = ({
  isOpen,
  onClose,
  lesson,
  currentCode,
  initialAction = 'hint',
  customContextMessage,
  onApplyCode,
}) => {
  const [personaMode, setPersonaMode] = useState<PersonaMode>('mentor');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'dex',
      text: `**Greetings Adventurer!** I am **Dex**, your AI coding companion on **CODESTORY**.\n\nI am tuned to **"${lesson.title}"** (${lesson.language.toUpperCase()}). Ask me for a subtle hint, a bug diagnosis, line-by-line explanation, clean refactor, or a knowledge quiz!`,
      timestamp: 'Just now',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [appliedNotification, setAppliedNotification] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto trigger if opened with context
  useEffect(() => {
    if (isOpen && customContextMessage) {
      handleSendAction(initialAction, customContextMessage);
    }
  }, [isOpen, customContextMessage]);

  // Auto-scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const callTutorEndpoint = async (
    action: string,
    promptText?: string,
    overridePersona?: PersonaMode
  ) => {
    setIsLoading(true);
    const activePersona = overridePersona || personaMode;

    try {
      const res = await fetch('/api/gemini/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          personaMode: activePersona,
          userCode: currentCode,
          language: lesson.language,
          lessonTitle: lesson.title,
          lessonObjective: lesson.objectives.join('; '),
          errorMessage: promptText,
          chatMessage: promptText,
          conversationHistory: messages.map(m => ({
            role: m.role === 'dex' ? 'model' : 'user',
            text: m.text,
          })),
        }),
      });

      const data = await res.json();
      const reply = removeEmojis(data.reply || 'Dex is pondering your question...');

      setMessages(prev => [
        ...prev,
        {
          id: 'msg-' + Date.now(),
          role: 'dex',
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isAi: true,
          modeBadge:
            activePersona === 'slayer'
              ? 'Bug Slayer'
              : activePersona === 'architect'
              ? 'Architect'
              : activePersona === 'challenger'
              ? 'Challenger'
              : 'Mentor',
        },
      ]);
    } catch (err: any) {
      setMessages(prev => [
        ...prev,
        {
          id: 'msg-err-' + Date.now(),
          role: 'dex',
          text: `**Notice:** Could not reach the server (${err.message || 'offline'}). Offline Wisdom: Check your syntax, matching brackets, and variable names!`,
          timestamp: 'Just now',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendAction = (action: string, label: string) => {
    setMessages(prev => [
      ...prev,
      {
        id: 'user-' + Date.now(),
        role: 'user',
        text: label,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    callTutorEndpoint(action, label);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const query = inputText.trim();
    setInputText('');

    setMessages(prev => [
      ...prev,
      {
        id: 'user-' + Date.now(),
        role: 'user',
        text: query,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    callTutorEndpoint('chat', query);
  };

  const handleCopyCode = (codeText: string, id: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleApplyCode = (codeText: string) => {
    if (onApplyCode) {
      onApplyCode(codeText);
      setAppliedNotification(true);
      setTimeout(() => setAppliedNotification(false), 2500);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'dex',
        text: `**Chat Reset!** Fresh session restored. What would you like to explore next in **"${lesson.title}"**?`,
        timestamp: 'Just now',
      },
    ]);
  };

  // Extract pure code blocks from markdown for rendering
  const renderMessageContent = (text: string) => {
    const sanitizedText = removeEmojis(text);
    return (
      <ReactMarkdown
        components={{
          code({ node, className, children, ...props }) {
            const isInline = !className && !String(children).includes('\n');
            const codeString = String(children).replace(/\n$/, '');
            const codeId = 'code-' + Math.random().toString(36).substring(2, 7);

            if (isInline) {
              return (
                <code
                  className="bg-slate-950/80 px-1.5 py-0.5 rounded text-amber-300 font-mono text-[11px] border border-slate-700/60"
                  {...props}
                >
                  {children}
                </code>
              );
            }

            return (
              <div className="my-3 rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[10px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase">
                    <Terminal className="w-3 h-3" />
                    {lesson.language} snippet
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyCode(codeString, codeId)}
                      className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-slate-800 text-slate-300 cursor-pointer transition-colors"
                    >
                      {copiedCodeId === codeId ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    {onApplyCode && (
                      <button
                        onClick={() => handleApplyCode(codeString)}
                        className="flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 cursor-pointer font-bold transition-colors"
                        title="Insert into editor"
                      >
                        <Zap className="w-3 h-3" />
                        <span>Insert Code</span>
                      </button>
                    )}
                  </div>
                </div>
                <div className="p-3 font-mono text-xs text-slate-200 overflow-x-auto whitespace-pre leading-relaxed">
                  {codeString}
                </div>
              </div>
            );
          },
          ul({ children }) {
            return <ul className="list-disc list-inside space-y-1.5 my-2">{children}</ul>;
          },
          ol({ children }) {
            return <ol className="list-decimal list-inside space-y-1.5 my-2">{children}</ol>;
          },
          p({ children }) {
            return <p className="mb-2 leading-relaxed">{children}</p>;
          },
          h3({ children }) {
            return <h3 className="font-bold text-amber-400 mt-2 mb-1 text-sm">{children}</h3>;
          },
          strong({ children }) {
            return <strong className="font-bold text-amber-300">{children}</strong>;
          },
        }}
      >
        {sanitizedText}
      </ReactMarkdown>
    );
  };

  const getPersonaAvatar = (mode: PersonaMode) => {
    switch (mode) {
      case 'slayer':
        return <Zap className="w-5 h-5 text-amber-300" />;
      case 'architect':
        return <Terminal className="w-5 h-5 text-sky-300" />;
      case 'challenger':
        return <Award className="w-5 h-5 text-purple-300" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-300" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl h-[88vh] max-h-[760px] flex flex-col overflow-hidden pixel-shadow relative">
        {/* Applied Notification Toast */}
        {appliedNotification && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-slate-950 px-4 py-1.5 rounded-full text-xs font-bold font-mono shadow-lg flex items-center gap-1.5 animate-bounce">
            <CheckCircle2 className="w-4 h-4" />
            <span>Code successfully applied to your editor!</span>
          </div>
        )}

        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-amber-500 flex items-center justify-center text-xl pixel-shadow-sm shadow-indigo-500/20">
              {getPersonaAvatar(personaMode)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-100 font-pixel text-xs text-amber-400">
                  DEX AI COMPANION
                </span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] border border-indigo-500/30">
                  Gemini 3.7 Flash
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Quest: <span className="text-slate-200">{lesson.title}</span> ({lesson.language.toUpperCase()})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Reset Chat */}
            <button
              onClick={handleResetChat}
              title="Reset conversation"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer transition-colors border border-slate-700"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-rose-900/50 text-slate-400 hover:text-rose-200 cursor-pointer transition-colors border border-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Persona Mode Switcher */}
        <div className="px-4 py-2 bg-slate-950/90 border-b border-slate-800/80 flex items-center justify-between text-xs gap-2 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[11px]">
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Tutor Mode:</span>
          </div>

          <div className="flex items-center gap-1">
            {[
              { id: 'mentor', label: 'Mentor', desc: 'Socratic hints & gentle guidance' },
              { id: 'slayer', label: 'Bug Slayer', desc: 'Surgical error & bug diagnosis' },
              { id: 'architect', label: 'Architect', desc: 'Deep dive, Big-O & concepts' },
              { id: 'challenger', label: 'Challenger', desc: 'Quiz & bonus questions' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setPersonaMode(tab.id as PersonaMode)}
                title={tab.desc}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                  personaMode === tab.id
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Action Spells Bar */}
        <div className="px-4 py-2.5 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto text-xs shrink-0 no-scrollbar">
          <button
            onClick={() => handleSendAction('hint', 'Give me a gentle hint for this quest')}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 whitespace-nowrap cursor-pointer transition-all disabled:opacity-50 font-semibold"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Need a Hint</span>
          </button>

          <button
            onClick={() => handleSendAction('debug', 'Help me find and fix errors in my code')}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 whitespace-nowrap cursor-pointer transition-all disabled:opacity-50 font-semibold"
          >
            <Bug className="w-3.5 h-3.5" />
            <span>Debug My Bug</span>
          </button>

          <button
            onClick={() => handleSendAction('explain', 'Explain what my code is doing step-by-step')}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 whitespace-nowrap cursor-pointer transition-all disabled:opacity-50 font-semibold"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Explain Code</span>
          </button>

          <button
            onClick={() => handleSendAction('review', 'Review my code and rate my code style')}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 whitespace-nowrap cursor-pointer transition-all disabled:opacity-50 font-semibold"
          >
            <Star className="w-3.5 h-3.5" />
            <span>Code Review</span>
          </button>

          <button
            onClick={() => handleSendAction('refactor', 'Suggest a clean, idiomatic refactoring of my code')}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 whitespace-nowrap cursor-pointer transition-all disabled:opacity-50 font-semibold"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Refactor & Clean</span>
          </button>

          <button
            onClick={() => handleSendAction('quiz', 'Test my mastery with a quick quiz question!')}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/30 whitespace-nowrap cursor-pointer transition-all disabled:opacity-50 font-semibold"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Quiz Me</span>
          </button>
        </div>

        {/* Chat Conversation Body */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 text-xs">
          {messages.map((m, idx) => (
            <div
              key={m.id || idx}
              className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0 pixel-shadow-sm ${
                  m.role === 'dex'
                    ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 font-bold'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                {m.role === 'dex' ? getPersonaAvatar(personaMode) : <User className="w-4 h-4 text-white" />}
              </div>

              <div
                className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-4 space-y-2 leading-relaxed ${
                  m.role === 'dex'
                    ? 'bg-slate-800/90 border border-slate-700/80 text-slate-200'
                    : 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/10'
                }`}
              >
                {m.role === 'dex' && m.modeBadge && (
                  <div className="flex items-center justify-between pb-1 border-b border-slate-700/60 mb-2">
                    <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider font-bold">
                      {m.modeBadge} Advice
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{m.timestamp}</span>
                  </div>
                )}

                <div className="font-sans text-xs">
                  {m.role === 'dex' ? renderMessageContent(m.text) : <div className="whitespace-pre-wrap">{m.text}</div>}
                </div>

                {m.role === 'user' && (
                  <div className="text-[10px] text-indigo-200 text-right opacity-80 pt-1">
                    {m.timestamp}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3 text-indigo-300 bg-indigo-500/10 p-3.5 rounded-2xl border border-indigo-500/20 w-fit animate-pulse">
              <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
              <span className="font-medium">Dex is channeling spells from Gemini 3.7 Flash...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Follow-Up Chips */}
        <div className="px-4 py-1.5 bg-slate-950/90 border-t border-slate-800/60 flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar">
          <span className="text-slate-500 shrink-0 font-mono text-[10px]">Prompts:</span>
          {[
            'How does this loop work?',
            'What is the time complexity?',
            'Why did my test case fail?',
            'Give me an edge case example',
          ].map((prompt, i) => (
            <button
              key={i}
              onClick={() => {
                setInputText(prompt);
              }}
              disabled={isLoading}
              className="px-2.5 py-0.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-750 hover:border-amber-500/40 whitespace-nowrap cursor-pointer transition-colors text-[10px] font-mono"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleCustomSubmit}
          className="p-3 sm:p-3.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2 shrink-0"
        >
          <input
            id="input-dex-chat"
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder={`Ask Dex about ${lesson.language.toUpperCase()} syntax, bugs, or quest objectives...`}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors font-sans"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="p-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all pixel-shadow-sm shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
