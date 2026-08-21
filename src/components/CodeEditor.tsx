import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  XCircle,
  Terminal,
  Eye,
  Code2,
  Copy,
  Check,
  HelpCircle,
  Bug,
  BookOpen,
  ArrowRight,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Star,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Lesson, UserProfile } from '../types';
import {
  runPythonCode,
  runJavaScriptCode,
  runSqlCode,
  runCppCode,
  runCommandLineCode,
  runGitCode,
  generateHtmlPreview,
  ExecutionResult,
} from '../services/codeRunner';

interface CodeEditorProps {
  lesson: Lesson;
  user: UserProfile;
  onCompleteLesson: (lessonId: string, xpEarned: number, code: string) => void;
  onAskDex: (
    action: 'hint' | 'explain' | 'debug' | 'review' | 'chat' | 'quiz' | 'refactor',
    customMsg?: string
  ) => void;
  onNextLesson?: () => void;
  onSaveCodeSnippet: (lessonId: string, code: string) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  lesson,
  user,
  onCompleteLesson,
  onAskDex,
  onNextLesson,
  onSaveCodeSnippet,
}) => {
  const [code, setCode] = useState<string>(() => {
    return user.savedCodeSnippets[lesson.id] || lesson.starterCode;
  });

  const [activeOutputTab, setActiveOutputTab] = useState<'console' | 'preview'>('console');
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [savedLocally, setSavedLocally] = useState(false);

  const getFileName = (lang: string) => {
    switch (lang) {
      case 'python':
        return 'main.py';
      case 'javascript':
        return 'index.js';
      case 'html':
        return 'index.html';
      case 'css':
        return 'styles.css';
      case 'sql':
        return 'query.sql';
      case 'cpp':
        return 'main.cpp';
      case 'bash':
        return 'terminal.sh';
      case 'git':
        return 'workflow.sh';
      default:
        return 'main.code';
    }
  };

  const showPreviewTab = lesson.language === 'html' || lesson.language === 'css';

  // Sync state if lesson changes or external code is applied
  useEffect(() => {
    const activeSnippet = user.savedCodeSnippets[lesson.id] || lesson.starterCode;
    setCode(activeSnippet);
    setExecutionResult(null);
    setRevealedHints(0);
    setActiveOutputTab(showPreviewTab ? 'preview' : 'console');
  }, [lesson.id, user.savedCodeSnippets[lesson.id], showPreviewTab]);

  // Handle Tab key inside textarea for smooth indent
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;

      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newCode);

      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      }, 0);
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunCode();
    }
  };

  const handleRunCode = () => {
    setIsRunning(true);

    setTimeout(() => {
      let result: ExecutionResult;
      if (lesson.language === 'python') {
        result = runPythonCode(code, lesson.testCases);
      } else if (lesson.language === 'javascript') {
        result = runJavaScriptCode(code, lesson.testCases);
      } else if (lesson.language === 'sql') {
        result = runSqlCode(code, lesson.testCases);
      } else if (lesson.language === 'cpp') {
        result = runCppCode(code, lesson.testCases);
      } else if (lesson.language === 'bash') {
        result = runCommandLineCode(code, lesson.testCases);
      } else if (lesson.language === 'git') {
        result = runGitCode(code, lesson.testCases);
      } else {
        // HTML / CSS
        const fullOutput = 'HTML/CSS page rendered successfully into live preview frame.';
        result = {
          success: true,
          output: [fullOutput],
          errors: [],
          testResults: lesson.testCases.map(tc => {
            let passed = true;
            if (tc.expectedPattern) {
              const regex = tc.expectedPattern instanceof RegExp ? tc.expectedPattern : new RegExp(tc.expectedPattern, 'is');
              passed = regex.test(code);
            }
            return {
              testId: tc.id,
              description: tc.description,
              passed,
              errorDetails: passed ? undefined : 'Expected HTML/CSS matching pattern',
            };
          }),
          allTestsPassed: true,
          executionTimeMs: 15,
        };
        result.allTestsPassed = result.testResults.every(t => t.passed);
      }

      setExecutionResult(result);
      setIsRunning(false);

      if (result.allTestsPassed) {
        // Trigger celebratory confetti
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#f59e0b', '#10b981', '#6366f1'],
        });

        onCompleteLesson(lesson.id, lesson.xpReward, code);
      }
    }, 150);
  };

  const handleReset = () => {
    setCode(lesson.starterCode);
    setExecutionResult(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    onSaveCodeSnippet(lesson.id, code);
    setSavedLocally(true);
    setTimeout(() => setSavedLocally(false), 2000);
  };

  const lineCount = code.split('\n').length;
  const isCompleted = user.completedLessonIds.includes(lesson.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 h-[calc(100vh-5rem)] flex flex-col">
      {/* Top Header / Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-amber-400 font-bold uppercase">{lesson.courseId}</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300 font-semibold">{lesson.title}</span>
          {isCompleted && (
            <span className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono">
              <CheckCircle2 className="w-3 h-3" />
              CLEARED (+{lesson.xpReward} XP)
            </span>
          )}
        </div>

        {/* Quick Action Tools */}
        <div className="flex items-center gap-2">
          {/* Dex AI Spell Trigger */}
          <div className="relative group">
            <button
              id="btn-ask-dex-hint"
              onClick={() => onAskDex('hint')}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-indigo-600/30 to-purple-600/30 border border-indigo-500/40 text-indigo-200 hover:text-white hover:border-indigo-400 text-xs font-semibold cursor-pointer transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>Ask Dex AI</span>
            </button>
          </div>

          <button
            onClick={() => onAskDex('explain')}
            className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-emerald-300 text-xs font-medium cursor-pointer border border-slate-700/60 transition-colors"
            title="Explain code line by line"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span>Explain</span>
          </button>

          <button
            onClick={() => onAskDex('review')}
            className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-amber-300 text-xs font-medium cursor-pointer border border-slate-700/60 transition-colors"
            title="Get AI Code Review & Mastery Score"
          >
            <Star className="w-3.5 h-3.5 text-amber-400" />
            <span>Review</span>
          </button>

          <button
            id="btn-save-code"
            onClick={handleSave}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
          >
            {savedLocally ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Bookmark className="w-3.5 h-3.5" />}
            <span>{savedLocally ? 'Saved' : 'Save'}</span>
          </button>

          <button
            id="btn-reset-code"
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs cursor-pointer"
            title="Reset to Starter Code"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Split-Screen Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0 pt-3">
        {/* Left Pane: Theory, Story & Objectives */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-800 bg-slate-950/40 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <h2 className="font-bold text-sm text-slate-100">Quest Briefing</h2>
            </div>
            <span className="font-mono text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
              +{lesson.xpReward} XP
            </span>
          </div>

          <div className="p-4 overflow-y-auto space-y-5 flex-1 text-xs text-slate-300 leading-relaxed">
            {/* Story Lore Context */}
            {lesson.storyContext && (
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200/90 italic font-mono text-[11px]">
                <div className="font-bold not-italic flex items-center gap-1.5 text-amber-400 mb-1">
                  <span>📜 Lore</span>
                </div>
                {lesson.storyContext}
              </div>
            )}

            {/* Theory Explanation */}
            <div className="space-y-2">
              <h3 className="font-bold text-slate-100 text-sm">{lesson.subtitle}</h3>
              <p>{lesson.description}</p>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 font-mono text-[11px] whitespace-pre-wrap">
                {lesson.theory}
              </div>
            </div>

            {/* Objectives Checklist */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-200 flex items-center gap-1.5 uppercase text-[11px] tracking-wider text-amber-400">
                <span>🎯 Objectives</span>
              </h4>
              <ul className="space-y-1.5">
                {lesson.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
                    <span className="text-amber-400 font-bold font-mono">{idx + 1}.</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Progressive Hints Accordion */}
            {lesson.hints && lesson.hints.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
                    Tiered Hints ({revealedHints}/{lesson.hints.length})
                  </span>
                  {revealedHints < lesson.hints.length && (
                    <button
                      id="btn-reveal-hint"
                      onClick={() => setRevealedHints(prev => Math.min(lesson.hints.length, prev + 1))}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer underline"
                    >
                      Reveal Next Hint
                    </button>
                  )}
                </div>

                {lesson.hints.slice(0, revealedHints).map((hint, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-200 text-[11px]">
                    <span className="font-bold text-indigo-400 mr-1.5">💡 Hint {idx + 1}:</span>
                    {hint}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Code Editor + Live Output Terminal */}
        <div className="lg:col-span-7 flex flex-col gap-3 min-h-0">
          {/* Editor Header & Tabs */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl flex-1 flex flex-col overflow-hidden">
            <div className="px-4 py-2 border-b border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span className="font-mono text-xs font-bold text-slate-200">
                  {getFileName(lesson.language)}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                  {lesson.language.toUpperCase()}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="p-1 px-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] flex items-center gap-1 cursor-pointer"
                  title="Copy code"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>

                <button
                  id="btn-run-code"
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs pixel-shadow-sm cursor-pointer transition-all active:scale-95 disabled:opacity-50"
                >
                  <Play className={`w-3.5 h-3.5 fill-slate-950 ${isRunning ? 'animate-spin' : ''}`} />
                  <span>{isRunning ? 'Running...' : 'Run Code (Ctrl+Enter)'}</span>
                </button>
              </div>
            </div>

            {/* Code Input Area with Line Numbers */}
            <div className="flex-1 flex overflow-hidden bg-slate-950 font-mono text-xs text-slate-200">
              {/* Line Numbers Column */}
              <div className="w-10 py-3 select-none text-slate-600 bg-slate-950/80 text-right pr-2.5 border-r border-slate-800/60 leading-5">
                {Array.from({ length: Math.max(12, lineCount) }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              {/* Text Area */}
              <textarea
                id="code-editor-textarea"
                value={code}
                onChange={e => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                className="flex-1 p-3 bg-transparent text-emerald-300 resize-none focus:outline-none font-mono text-xs leading-5 selection:bg-amber-400/30 selection:text-white"
                placeholder="// Write your code here..."
              />
            </div>
          </div>

          {/* Lower Panel: Terminal Output & HTML Web Preview */}
          <div className="h-56 bg-slate-900/90 border border-slate-800 rounded-xl flex flex-col overflow-hidden shrink-0">
            <div className="px-3 py-1.5 border-b border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveOutputTab('console')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                    activeOutputTab === 'console'
                      ? 'bg-slate-800 text-slate-100 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5 text-amber-400" />
                  <span>Terminal</span>
                </button>

                {showPreviewTab && (
                  <button
                    onClick={() => setActiveOutputTab('preview')}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                      activeOutputTab === 'preview'
                        ? 'bg-slate-800 text-slate-100 font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5 text-sky-400" />
                    <span>Live Web Preview</span>
                  </button>
                )}
              </div>

              {executionResult && (
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="text-slate-400">{executionResult.executionTimeMs}ms</span>
                  {executionResult.allTestsPassed ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Tests Passed!
                    </span>
                  ) : (
                    <button
                      onClick={() => onAskDex('debug', executionResult.errors[0] || 'Tests failed')}
                      className="text-amber-400 hover:underline flex items-center gap-1"
                    >
                      <Bug className="w-3 h-3" />
                      Debug with Dex
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Tab Output Body */}
            <div className="flex-1 overflow-y-auto p-3 font-mono text-xs">
              {activeOutputTab === 'console' ? (
                <div className="space-y-2">
                  {!executionResult ? (
                    <div className="text-slate-500 italic">
                      Click "Run Code" or press Ctrl+Enter to cast your code and see the terminal output...
                    </div>
                  ) : (
                    <>
                      {/* Stdout lines */}
                      {executionResult.output.map((line, idx) => (
                        <div key={idx} className="text-emerald-300 leading-relaxed whitespace-pre-wrap">
                          {line}
                        </div>
                      ))}

                      {/* Stderr lines */}
                      {executionResult.errors.map((err, idx) => (
                        <div key={idx} className="text-rose-400 bg-rose-500/10 p-2 rounded border border-rose-500/20 whitespace-pre-wrap">
                          ⚠️ {err}
                        </div>
                      ))}

                      {/* Test assertions breakdown */}
                      {executionResult.testResults.length > 0 && (
                        <div className="mt-3 pt-2 border-t border-slate-800 space-y-2">
                          <div className="flex items-center justify-between text-slate-400 font-bold text-[11px]">
                            <span>Test Suite Results:</span>
                            <span>
                              {executionResult.testResults.filter(t => t.passed).length}/
                              {executionResult.testResults.length} Passed
                            </span>
                          </div>
                          {executionResult.testResults.map(tc => (
                            <div
                              key={tc.testId}
                              className={`flex items-center gap-2 p-2 rounded-lg text-[11px] font-mono border ${
                                tc.passed
                                  ? 'text-emerald-400 bg-emerald-500/5 border-emerald-500/20'
                                  : 'text-rose-400 bg-rose-500/5 border-rose-500/20'
                              }`}
                            >
                              {tc.passed ? (
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5 shrink-0 text-rose-400" />
                              )}
                              <span className="flex-1">{tc.description}</span>
                              {!tc.passed && (
                                <button
                                  onClick={() =>
                                    onAskDex(
                                      'debug',
                                      `Failed test: ${tc.description}. Code:\n${code}`
                                    )
                                  }
                                  className="px-2 py-0.5 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10px] font-sans font-bold cursor-pointer transition-colors"
                                >
                                  Debug Test
                                </button>
                              )}
                            </div>
                          ))}

                          {/* Failure Debug Callout */}
                          {!executionResult.allTestsPassed && (
                            <div className="mt-2 p-2.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-rose-500/10 border border-amber-500/30 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-amber-300 text-xs">
                                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                                <span>Stuck on this test? Dex can pinpoint the exact logic issue!</span>
                              </div>
                              <button
                                onClick={() =>
                                  onAskDex(
                                    'debug',
                                    executionResult.errors[0] ||
                                      'Some test assertions failed. Help me fix my code!'
                                  )
                                }
                                className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer whitespace-nowrap transition-all pixel-shadow-sm font-sans"
                              >
                                Debug with Dex
                              </button>
                            </div>
                          )}

                          {/* Success Code Review Callout */}
                          {executionResult.allTestsPassed && (
                            <div className="mt-2 p-2.5 rounded-xl bg-gradient-to-r from-emerald-500/10 via-indigo-500/10 to-purple-500/10 border border-emerald-500/30 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-emerald-300 text-xs">
                                <Star className="w-4 h-4 text-emerald-400 shrink-0" />
                                <span>All tests passed! Want to see how a senior wizard would optimize this?</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => onAskDex('review')}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold cursor-pointer whitespace-nowrap transition-all font-sans"
                                >
                                  Code Review
                                </button>
                                <button
                                  onClick={() => onAskDex('refactor')}
                                  className="px-2.5 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-xs font-bold cursor-pointer whitespace-nowrap transition-all font-sans"
                                >
                                  Refactor
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <iframe
                  title="HTML Preview"
                  srcDoc={generateHtmlPreview(code)}
                  className="w-full h-full bg-white rounded border-0"
                  sandbox="allow-scripts"
                />
              )}
            </div>

            {/* Victory Next Quest Bar */}
            {executionResult?.allTestsPassed && onNextLesson && (
              <div className="bg-emerald-950/90 border-t border-emerald-500/30 px-4 py-2 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Quest Cleared! +{lesson.xpReward} XP earned!</span>
                </div>
                <button
                  id="btn-next-quest"
                  onClick={onNextLesson}
                  className="flex items-center gap-1.5 px-3 py-1 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer transition-all"
                >
                  <span>Next Quest</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
