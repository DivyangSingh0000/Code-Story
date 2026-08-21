import { UserProfile, SyncQueueItem, ForumPost } from '../types';
import { ALL_BADGES } from '../data/badges';
import { INITIAL_FORUM_POSTS } from '../data/initialForum';

const PROFILE_KEY = 'codedex_user_profile_v2';
const SYNC_QUEUE_KEY = 'codedex_sync_queue_v2';
const FORUM_POSTS_KEY = 'codedex_forum_posts_v2';
const NETWORK_SIMULATION_KEY = 'codedex_network_mode';

export const INITIAL_USER: UserProfile = {
  id: 'user-dex-hero',
  username: 'PixelAdventurer',
  name: 'Hero Coder',
  avatar: '🧙‍♂️',
  bannerTheme: 'cyber-forest',
  title: 'Apprentice Scribe (Lvl 1)',
  level: 1,
  xp: 120,
  streakDays: 3,
  lastActiveDate: new Date().toISOString().split('T')[0],
  streakFreezeActive: false,
  completedLessonIds: [],
  savedCodeSnippets: {},
  unlockedBadgeIds: ['first-spell'],
  followersCount: 14,
  followingCount: 6,
  twoFactorEnabled: false,
  twoFactorSecret: undefined,
  twoFactorBackupCodes: [],
  isGuest: false,
};

export const getStoredProfile = (): UserProfile => {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return INITIAL_USER;
    const parsed = JSON.parse(raw);
    return { ...INITIAL_USER, ...parsed };
  } catch {
    return INITIAL_USER;
  }
};

export const saveStoredProfile = (profile: UserProfile): void => {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile locally:', e);
  }
};

export const getSyncQueue = (): SyncQueueItem[] => {
  try {
    const raw = localStorage.getItem(SYNC_QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveSyncQueue = (queue: SyncQueueItem[]): void => {
  try {
    localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue));
  } catch (e) {
    console.error('Failed to save sync queue:', e);
  }
};

export const enqueueSyncAction = (action: Omit<SyncQueueItem, 'id' | 'timestamp' | 'synced'>): void => {
  const queue = getSyncQueue();
  const newItem: SyncQueueItem = {
    ...action,
    id: 'sync-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    timestamp: Date.now(),
    synced: false,
  };
  queue.push(newItem);
  saveSyncQueue(queue);
};

export const getStoredForumPosts = (): ForumPost[] => {
  try {
    const raw = localStorage.getItem(FORUM_POSTS_KEY);
    return raw ? JSON.parse(raw) : INITIAL_FORUM_POSTS;
  } catch {
    return INITIAL_FORUM_POSTS;
  }
};

export const saveStoredForumPosts = (posts: ForumPost[]): void => {
  try {
    localStorage.setItem(FORUM_POSTS_KEY, JSON.stringify(posts));
  } catch (e) {
    console.error('Failed to save forum posts:', e);
  }
};

export const getNetworkSimulationMode = (): 'online' | 'offline' => {
  return (localStorage.getItem(NETWORK_SIMULATION_KEY) as 'online' | 'offline') || 'online';
};

export const setNetworkSimulationMode = (mode: 'online' | 'offline'): void => {
  localStorage.setItem(NETWORK_SIMULATION_KEY, mode);
};

// Calculate level from XP (100 XP per level with scaling)
export const calculateLevel = (xp: number): { level: number; currentLevelXp: number; nextLevelXp: number; progressPercent: number } => {
  let level = 1;
  let threshold = 100;
  let remainingXp = xp;

  while (remainingXp >= threshold) {
    remainingXp -= threshold;
    level++;
    threshold = Math.floor(threshold * 1.25);
  }

  const progressPercent = Math.min(100, Math.max(0, Math.round((remainingXp / threshold) * 100)));
  return {
    level,
    currentLevelXp: remainingXp,
    nextLevelXp: threshold,
    progressPercent,
  };
};

export const checkNewBadges = (profile: UserProfile): { updatedProfile: UserProfile; newlyUnlocked: typeof ALL_BADGES } => {
  const newlyUnlocked: typeof ALL_BADGES = [];
  const currentBadgeIds = new Set(profile.unlockedBadgeIds);

  for (const badge of ALL_BADGES) {
    if (currentBadgeIds.has(badge.id)) continue;

    let unlocked = false;

    if (badge.id === 'first-spell' && profile.completedLessonIds.length >= 1) {
      unlocked = true;
    } else if (badge.id === 'streak-flame' && profile.streakDays >= 3) {
      unlocked = true;
    } else if (badge.id === 'streak-titan' && profile.streakDays >= 7) {
      unlocked = true;
    } else if (badge.id === 'python-initiate' && profile.completedLessonIds.filter(id => id.startsWith('py-')).length >= 2) {
      unlocked = true;
    } else if (badge.id === 'py-odyssey' && profile.completedLessonIds.filter(id => id.startsWith('py2-')).length >= 1) {
      unlocked = true;
    } else if (badge.id === 'js-sorcerer' && profile.completedLessonIds.filter(id => id.startsWith('js-')).length >= 1) {
      unlocked = true;
    } else if (badge.id === 'pixel-architect' && profile.completedLessonIds.filter(id => id.startsWith('html-') || id.startsWith('web-')).length >= 1) {
      unlocked = true;
    } else if (badge.id === 'css-stylist' && profile.completedLessonIds.filter(id => id.startsWith('css-')).length >= 1) {
      unlocked = true;
    } else if (badge.id === 'sql-titan' && profile.completedLessonIds.filter(id => id.startsWith('sql-')).length >= 1) {
      unlocked = true;
    } else if (badge.id === 'cpp-berserker' && profile.completedLessonIds.filter(id => id.startsWith('cpp-')).length >= 1) {
      unlocked = true;
    } else if (badge.id === 'terminal-wizard' && profile.completedLessonIds.filter(id => id.startsWith('cli-')).length >= 1) {
      unlocked = true;
    } else if (badge.id === 'git-timetraveler' && profile.completedLessonIds.filter(id => id.startsWith('git-')).length >= 1) {
      unlocked = true;
    } else if (badge.id === 'data-alchemist' && profile.completedLessonIds.filter(id => id.startsWith('numpy-')).length >= 1) {
      unlocked = true;
    } else if (badge.id === 'vault-guardian' && profile.twoFactorEnabled) {
      unlocked = true;
    } else if (badge.id === 'grandmaster-coder' && profile.xp >= 1500) {
      unlocked = true;
    }

    if (unlocked) {
      currentBadgeIds.add(badge.id);
      newlyUnlocked.push(badge);
    }
  }

  const updatedProfile = {
    ...profile,
    unlockedBadgeIds: Array.from(currentBadgeIds),
  };

  return { updatedProfile, newlyUnlocked };
};
