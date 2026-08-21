import React, { useState, useEffect, useCallback } from 'react';
import {
  ActiveTab,
  CourseId,
  Lesson,
  UserProfile,
  SyncQueueItem,
} from './types';
import { COURSES } from './data/courses';
import {
  getStoredProfile,
  saveStoredProfile,
  getSyncQueue,
  saveSyncQueue,
  enqueueSyncAction,
  getNetworkSimulationMode,
  setNetworkSimulationMode,
  checkNewBadges,
} from './services/storage';
import { Navbar } from './components/Navbar';
import { QuestMap } from './components/QuestMap';
import { CodeEditor } from './components/CodeEditor';
import { LeaderboardView } from './components/LeaderboardView';
import { CommunityForum } from './components/CommunityForum';
import { ProfileView } from './components/ProfileView';
import { AiTutorModal } from './components/AiTutorModal';
import { AuthModal } from './components/AuthModal';
import { DexFloatingButton } from './components/DexFloatingButton';
import confetti from 'canvas-confetti';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('quests');
  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>('python');
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(COURSES[0].chapters[0].lessons[0]);
  const [user, setUser] = useState<UserProfile>(getStoredProfile());
  const [syncQueue, setSyncQueue] = useState<SyncQueueItem[]>(getSyncQueue());
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isSimulatedOffline, setIsSimulatedOffline] = useState<boolean>(
    getNetworkSimulationMode() === 'offline'
  );
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncNotification, setSyncNotification] = useState<string | null>(null);

  // AI Tutor Modal State
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);
  const [aiTutorAction, setAiTutorAction] = useState<
    'hint' | 'explain' | 'debug' | 'review' | 'chat' | 'quiz' | 'refactor'
  >('hint');
  const [aiCustomPrompt, setAiCustomPrompt] = useState<string | undefined>(undefined);

  // Auth Modal State
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Badge Celebration Toast
  const [newlyUnlockedBadgeName, setNewlyUnlockedBadgeName] = useState<string | null>(null);

  // Sync state with storage
  useEffect(() => {
    saveStoredProfile(user);
  }, [user]);

  // Online / Offline Listeners
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      performSync();
    };
    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const performSync = useCallback(async () => {
    const effectiveOnline = navigator.onLine && getNetworkSimulationMode() !== 'offline';
    if (!effectiveOnline) return;

    const currentQueue = getSyncQueue();
    if (currentQueue.length === 0) return;

    setIsSyncing(true);

    try {
      const res = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          queue: currentQueue,
          lastSyncTime: Date.now(),
        }),
      });

      if (res.ok) {
        saveSyncQueue([]);
        setSyncQueue([]);
        setSyncNotification(`✨ Synced ${currentQueue.length} offline quest actions to cloud!`);
        setTimeout(() => setSyncNotification(null), 4000);
      }
    } catch (e) {
      console.warn('Sync delayed, server unreachable:', e);
    } finally {
      setIsSyncing(false);
    }
  }, [user.id]);

  const handleToggleNetworkSimulation = () => {
    const newMode = isSimulatedOffline ? 'online' : 'offline';
    setNetworkSimulationMode(newMode);
    setIsSimulatedOffline(newMode === 'offline');

    if (newMode === 'online') {
      performSync();
    }
  };

  const handleCompleteLesson = (lessonId: string, xpReward: number, code: string) => {
    const alreadyCompleted = user.completedLessonIds.includes(lessonId);

    const updatedCompleted = alreadyCompleted
      ? user.completedLessonIds
      : [...user.completedLessonIds, lessonId];

    const updatedXp = alreadyCompleted ? user.xp : user.xp + xpReward;

    let updatedUser: UserProfile = {
      ...user,
      xp: updatedXp,
      completedLessonIds: updatedCompleted,
      savedCodeSnippets: {
        ...user.savedCodeSnippets,
        [lessonId]: code,
      },
    };

    // Check newly earned badges
    const { updatedProfile, newlyUnlocked } = checkNewBadges(updatedUser);
    updatedUser = updatedProfile;

    if (newlyUnlocked.length > 0) {
      setNewlyUnlockedBadgeName(newlyUnlocked[0].name);
      setTimeout(() => setNewlyUnlockedBadgeName(null), 4500);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#10b981', '#6366f1', '#ec4899'],
      });
    }

    setUser(updatedUser);

    enqueueSyncAction({
      type: 'COMPLETE_LESSON',
      payload: { lessonId, xpReward, timestamp: Date.now() },
    });
    setSyncQueue(getSyncQueue());
  };

  const handleSaveCodeSnippet = (lessonId: string, code: string) => {
    setUser(prev => ({
      ...prev,
      savedCodeSnippets: {
        ...prev.savedCodeSnippets,
        [lessonId]: code,
      },
    }));

    enqueueSyncAction({
      type: 'SAVE_CODE',
      payload: { lessonId, code, timestamp: Date.now() },
    });
    setSyncQueue(getSyncQueue());
  };

  const handleAskDex = (
    action: 'hint' | 'explain' | 'debug' | 'review' | 'chat' | 'quiz' | 'refactor',
    customMsg?: string
  ) => {
    setAiTutorAction(action);
    setAiCustomPrompt(customMsg);
    setIsAiTutorOpen(true);
  };

  const handleSelectLessonFromMap = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setSelectedCourseId(lesson.courseId);
    setActiveTab('editor');
  };

  const handleNextLesson = () => {
    const currentCourse = COURSES.find(c => c.id === selectedCourseId) || COURSES[0];
    const allLessons = currentCourse.chapters.flatMap(ch => ch.lessons);
    const currentIndex = allLessons.findIndex(l => l.id === selectedLesson.id);

    if (currentIndex !== -1 && currentIndex + 1 < allLessons.length) {
      setSelectedLesson(allLessons[currentIndex + 1]);
    } else {
      setActiveTab('quests');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-amber-400 selection:text-slate-950 font-sans pb-12 md:pb-0">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        syncQueue={syncQueue}
        isOnline={isOnline}
        isSimulatedOffline={isSimulatedOffline}
        onToggleNetworkSimulation={handleToggleNetworkSimulation}
        onManualSync={performSync}
        isSyncing={isSyncing}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Sync Status Toast Bar */}
      {syncNotification && (
        <div className="bg-emerald-500 text-slate-950 px-4 py-2 text-center text-xs font-bold font-mono transition-all animate-pulse-subtle">
          {syncNotification}
        </div>
      )}

      {/* Badge Unlocked Notification Banner */}
      {newlyUnlockedBadgeName && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 border-2 border-amber-400 rounded-2xl p-4 pixel-shadow-amber flex items-center gap-3 animate-bounce">
          <span className="text-3xl">🏆</span>
          <div>
            <div className="font-pixel text-[10px] text-amber-400 font-bold">BADGE UNLOCKED!</div>
            <div className="font-extrabold text-sm text-white">{newlyUnlockedBadgeName}</div>
          </div>
        </div>
      )}

      {/* Main View Router */}
      <main className="flex-1 overflow-x-hidden">
        {activeTab === 'quests' && (
          <QuestMap
            user={user}
            selectedCourseId={selectedCourseId}
            onSelectCourse={id => setSelectedCourseId(id)}
            onSelectLesson={handleSelectLessonFromMap}
          />
        )}

        {activeTab === 'editor' && (
          <CodeEditor
            lesson={selectedLesson}
            user={user}
            onCompleteLesson={handleCompleteLesson}
            onAskDex={handleAskDex}
            onNextLesson={handleNextLesson}
            onSaveCodeSnippet={handleSaveCodeSnippet}
          />
        )}

        {activeTab === 'leaderboard' && <LeaderboardView currentUser={user} />}

        {activeTab === 'forum' && <CommunityForum currentUser={user} isOnline={isOnline && !isSimulatedOffline} />}

        {activeTab === 'profile' && <ProfileView user={user} onUpdateUser={setUser} />}
      </main>

      {/* Floating Dex AI Mascot Trigger */}
      <DexFloatingButton
        onClick={() => {
          setAiTutorAction('chat');
          setAiCustomPrompt(undefined);
          setIsAiTutorOpen(true);
        }}
        active={isAiTutorOpen}
      />

      {/* Dex AI Tutor Dialog */}
      <AiTutorModal
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
        lesson={selectedLesson}
        currentCode={user.savedCodeSnippets[selectedLesson.id] || selectedLesson.starterCode}
        initialAction={aiTutorAction}
        customContextMessage={aiCustomPrompt}
        onApplyCode={code => handleSaveCodeSnippet(selectedLesson.id, code)}
      />

      {/* Auth & 2FA Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={user}
        onLoginSuccess={updated => setUser(updated)}
      />
    </div>
  );
}
