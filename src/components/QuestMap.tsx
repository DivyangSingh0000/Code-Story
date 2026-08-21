import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Terminal,
  Zap,
  Layout,
  Atom,
  Clock,
  Award,
  ChevronRight,
  BookOpen,
  Database,
  Cpu,
  GitBranch,
  BarChart,
  Palette,
  Code2,
  Layers,
  Compass,
  Filter,
} from 'lucide-react';
import { CourseId, Lesson, UserProfile } from '../types';
import { COURSES } from '../data/courses';

interface QuestMapProps {
  user: UserProfile;
  selectedCourseId: CourseId;
  onSelectCourse: (courseId: CourseId) => void;
  onSelectLesson: (lesson: Lesson) => void;
}

type CourseCategoryFilter = 'all' | 'python' | 'web' | 'systems' | 'data';

export const QuestMap: React.FC<QuestMapProps> = ({
  user,
  selectedCourseId,
  onSelectCourse,
  onSelectLesson,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategoryFilter>('all');

  const currentCourse = COURSES.find(c => c.id === selectedCourseId) || COURSES[0];

  const totalLessonsInCourse = currentCourse.chapters.reduce(
    (acc, ch) => acc + ch.lessons.length,
    0
  );

  const completedLessonsInCourse = currentCourse.chapters.reduce(
    (acc, ch) =>
      acc + ch.lessons.filter(l => user.completedLessonIds.includes(l.id)).length,
    0
  );

  const courseProgressPct = Math.round(
    (completedLessonsInCourse / (totalLessonsInCourse || 1)) * 100
  );

  const filteredCourses = COURSES.filter(course => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'python') return course.id === 'python' || course.id === 'python-intermediate' || course.id === 'numpy';
    if (selectedCategory === 'web') return course.id === 'html-101' || course.id === 'css-101' || course.id === 'javascript' || course.id === 'react';
    if (selectedCategory === 'systems') return course.id === 'cpp' || course.id === 'command-line' || course.id === 'git';
    if (selectedCategory === 'data') return course.id === 'sql' || course.id === 'numpy' || course.id === 'python';
    return true;
  });

  const getCourseEmoji = (id: CourseId) => {
    switch (id) {
      case 'python': return '🐍';
      case 'python-intermediate': return '🔮';
      case 'sql': return '🗄️';
      case 'cpp': return '⚔️';
      case 'command-line': return '💻';
      case 'git': return '🐙';
      case 'numpy': return '📊';
      case 'html-101': return '📄';
      case 'css-101': return '🎨';
      case 'javascript': return '⚡';
      case 'react': return '⚛️';
      default: return '📜';
    }
  };

  const getCourseIcon = (id: CourseId) => {
    switch (id) {
      case 'python': return <Terminal className="w-7 h-7 text-emerald-400" />;
      case 'python-intermediate': return <Code2 className="w-7 h-7 text-emerald-400" />;
      case 'sql': return <Database className="w-7 h-7 text-sky-400" />;
      case 'cpp': return <Cpu className="w-7 h-7 text-indigo-400" />;
      case 'command-line': return <Terminal className="w-7 h-7 text-emerald-400" />;
      case 'git': return <GitBranch className="w-7 h-7 text-amber-400" />;
      case 'numpy': return <BarChart className="w-7 h-7 text-sky-400" />;
      case 'html-101': return <Layout className="w-7 h-7 text-sky-400" />;
      case 'css-101': return <Palette className="w-7 h-7 text-sky-400" />;
      case 'javascript': return <Zap className="w-7 h-7 text-amber-400" />;
      case 'react': return <Atom className="w-7 h-7 text-purple-400" />;
      default: return <Sparkles className="w-7 h-7 text-amber-400" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Course Banner */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-6 sm:p-8 pixel-shadow relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-pixel text-xs text-amber-400">CODESTORY CURRICULUM</span>
              <span className="text-slate-500">•</span>
              <span className="text-xs font-mono text-emerald-400 font-semibold">{currentCourse.level} Tier</span>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-slate-400 font-mono">11 Courses Available</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center gap-3">
              {getCourseIcon(currentCourse.id)}
              <span>{currentCourse.title}</span>
            </h1>
            
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              {currentCourse.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-1.5 bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>~{currentCourse.estimatedHours} Hours</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>{currentCourse.totalXp} XP Available</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>{completedLessonsInCourse}/{totalLessonsInCourse} Quests Cleared ({courseProgressPct}%)</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Progress Ring */}
          <div className="flex items-center gap-4 bg-slate-950/80 p-4 rounded-xl border border-slate-800/90 self-start lg:self-center">
            <div className="text-center">
              <div className="text-2xl font-black text-amber-400 font-mono">{courseProgressPct}%</div>
              <div className="text-[11px] text-slate-400 font-mono">Mastery</div>
            </div>
            <div className="w-24 bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${courseProgressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Realm Category Switcher & Course Selector Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono font-bold uppercase text-slate-300">Course Realms & Repositories</span>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All (11)' },
              { id: 'python', label: 'Python & Data' },
              { id: 'web', label: 'Web & React' },
              { id: 'systems', label: 'Systems & Git' },
              { id: 'data', label: 'Databases & SQL' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id as CourseCategoryFilter)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Course Cards Deck */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {filteredCourses.map(course => {
            const isSelected = course.id === selectedCourseId;
            const completedCount = course.chapters.reduce(
              (acc, ch) => acc + ch.lessons.filter(l => user.completedLessonIds.includes(l.id)).length,
              0
            );
            const totalCount = course.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0);

            return (
              <button
                key={course.id}
                id={`course-card-${course.id}`}
                onClick={() => onSelectCourse(course.id)}
                className={`flex flex-col items-start text-left p-3 rounded-xl border transition-all cursor-pointer relative group ${
                  isSelected
                    ? 'bg-slate-800/95 border-amber-400 shadow-md shadow-amber-500/10'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span className="text-2xl">{getCourseEmoji(course.id)}</span>
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                    {course.level}
                  </span>
                </div>

                <div className="font-bold text-xs text-slate-100 group-hover:text-amber-400 line-clamp-1">
                  {course.title}
                </div>

                <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                  {course.tagline}
                </div>

                <div className="mt-2 pt-2 border-t border-slate-800/60 w-full flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>{completedCount}/{totalCount} Quests</span>
                  <span className="text-amber-400 font-bold">+{course.totalXp} XP</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Current Course Chapters & Quest Island Nodes */}
      <div className="space-y-10">
        {currentCourse.chapters.map((chapter) => (
          <div key={chapter.id} className="space-y-5">
            {/* Chapter Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                  Chapter {chapter.number}
                </div>
                <h2 className="text-xl font-bold text-slate-100">{chapter.title}</h2>
                <p className="text-xs text-slate-400 mt-0.5">{chapter.description}</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono">
                {chapter.lessons.filter(l => user.completedLessonIds.includes(l.id)).length}/{chapter.lessons.length} Completed
              </div>
            </div>

            {/* Visual Quest Map Trail */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 relative">
              {chapter.lessons.map((lesson, lessonIdx) => {
                const isCompleted = user.completedLessonIds.includes(lesson.id);

                return (
                  <div
                    key={lesson.id}
                    id={`quest-node-${lesson.id}`}
                    onClick={() => {
                      onSelectLesson(lesson);
                    }}
                    className={`group relative rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                      isCompleted
                        ? 'bg-slate-900/90 border-emerald-500/40 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/5'
                        : 'bg-slate-900/70 border-slate-800 hover:border-amber-500/50 hover:bg-slate-900'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm pixel-shadow-sm ${
                              isCompleted
                                ? 'bg-emerald-500 text-slate-950'
                                : 'bg-slate-800 text-amber-400 border border-slate-700'
                            }`}
                          >
                            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : lesson.lessonNumber}
                          </div>
                          {lesson.isProject && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-pixel bg-purple-500/20 text-purple-300 border border-purple-500/30">
                              BOSS QUEST
                            </span>
                          )}
                        </div>

                        <span className="flex items-center gap-1 text-xs font-mono font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-lg border border-amber-400/20">
                          <Sparkles className="w-3 h-3" />
                          +{lesson.xpReward} XP
                        </span>
                      </div>

                      <h3 className="font-bold text-base text-slate-100 group-hover:text-amber-400 transition-colors">
                        {lesson.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {lesson.subtitle}
                      </p>

                      {lesson.storyContext && (
                        <div className="mt-3 p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80 text-[11px] text-slate-300 italic font-mono flex items-start gap-2">
                          <span className="text-amber-400 text-xs">📜</span>
                          <span className="line-clamp-2">{lesson.storyContext}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="text-slate-400 flex items-center gap-1 font-mono uppercase text-[11px]">
                        <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                        {lesson.language}
                      </span>

                      <button
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold transition-all ${
                          isCompleted
                            ? 'bg-slate-800 text-emerald-300 group-hover:bg-emerald-500 group-hover:text-slate-950'
                            : 'bg-amber-500 text-slate-950 group-hover:bg-amber-400'
                        }`}
                      >
                        <span>{isCompleted ? 'Replay' : 'Start Quest'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
