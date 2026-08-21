export type Language =
  | 'python'
  | 'javascript'
  | 'html'
  | 'css'
  | 'sql'
  | 'cpp'
  | 'bash'
  | 'git';

export type CourseId =
  | 'python'
  | 'python-intermediate'
  | 'html-101'
  | 'css-101'
  | 'javascript'
  | 'react'
  | 'sql'
  | 'cpp'
  | 'command-line'
  | 'git'
  | 'numpy';

export interface TestCase {
  id: string;
  description: string;
  expectedPattern?: RegExp | string;
  testFn?: string; // Evaluated in runner
  hidden?: boolean;
}

export interface Lesson {
  id: string;
  courseId: CourseId;
  chapterNumber: number;
  lessonNumber: number;
  title: string;
  subtitle: string;
  description: string;
  storyContext?: string; // RPG context
  theory: string;
  codeSnippetExample?: string;
  starterCode: string;
  solutionCode: string;
  language: Language;
  xpReward: number;
  objectives: string[];
  hints: string[];
  testCases: TestCase[];
  isProject?: boolean;
}

export interface Chapter {
  id: string;
  courseId: CourseId;
  number: number;
  title: string;
  description: string;
  iconName: string;
  lessons: Lesson[];
}

export interface Course {
  id: CourseId;
  title: string;
  tagline: string;
  description: string;
  badgeId: string;
  iconName: string;
  color: string;
  level: 'Beginner' | 'Intermediate' | 'Mastery';
  estimatedHours: number;
  totalXp: number;
  chapters: Chapter[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'starter' | 'streak' | 'course' | 'community' | 'mastery';
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  xpBonus: number;
  unlockedAt?: string;
}

export interface UserProfile {
  id: string;
  username: string;
  name: string;
  avatar: string; // pixel avatar identifier or emoji
  bannerTheme: string;
  title: string;
  level: number;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  streakFreezeActive: boolean;
  completedLessonIds: string[];
  savedCodeSnippets: Record<string, string>;
  unlockedBadgeIds: string[];
  followersCount: number;
  followingCount: number;
  twoFactorEnabled: boolean;
  twoFactorSecret?: string;
  twoFactorBackupCodes?: string[];
  isGuest?: boolean;
}

export type LeagueTier = 'Bronze' | 'Silver' | 'Gold' | 'Diamond' | 'Grandmaster';

export interface LeaderboardUser {
  id: string;
  username: string;
  name: string;
  avatar: string;
  title: string;
  league: LeagueTier;
  weeklyXp: number;
  totalXp: number;
  streakDays: number;
  rank: number;
  isCurrentUser?: boolean;
  cheersReceived: number;
  badgesCount: number;
}

export interface ForumComment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorTitle: string;
  content: string;
  codeSnippet?: string;
  createdAt: string;
  upvotes: number;
  isMentorAnswer?: boolean;
  userHasUpvoted?: boolean;
}

export interface ForumPost {
  id: string;
  title: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorTitle: string;
  category: 'Python' | 'JavaScript' | 'Web' | 'SQL' | 'C++' | 'Git & CLI' | 'Data Science' | 'Projects' | 'Mentorship' | 'General';
  tags: string[];
  content: string;
  codeSnippet?: string;
  language?: Language;
  createdAt: string;
  upvotes: number;
  commentCount: number;
  isSolved: boolean;
  comments?: ForumComment[];
  userHasUpvoted?: boolean;
}

export interface SyncQueueItem {
  id: string;
  type: 'COMPLETE_LESSON' | 'SAVE_CODE' | 'CREATE_FORUM_POST' | 'FORUM_UPVOTE' | 'CLAIM_DAILY_STREAK';
  payload: any;
  timestamp: number;
  synced: boolean;
}

export type ActiveTab = 'quests' | 'editor' | 'leaderboard' | 'forum' | 'profile';
