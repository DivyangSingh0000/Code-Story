import React, { useState } from 'react';
import {
  MessageSquare,
  Search,
  Plus,
  ThumbsUp,
  CheckCircle2,
  Tag,
  Code2,
  Share2,
  Clock,
  Sparkles,
  Send,
  X,
  ShieldCheck,
  Filter,
} from 'lucide-react';
import { ForumPost, ForumComment, UserProfile } from '../types';
import { getStoredForumPosts, saveStoredForumPosts, enqueueSyncAction } from '../services/storage';

interface CommunityForumProps {
  currentUser: UserProfile;
  isOnline: boolean;
}

export const CommunityForum: React.FC<CommunityForumProps> = ({ currentUser, isOnline }) => {
  const [posts, setPosts] = useState<ForumPost[]>(getStoredForumPosts());
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreatingPost, setIsCreatingPost] = useState(false);

  // New Post Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ForumPost['category']>('Python');
  const [newContent, setNewContent] = useState('');
  const [newCodeSnippet, setNewCodeSnippet] = useState('');
  const [newTags, setNewTags] = useState('python, beginner');

  // Comment Form State
  const [commentText, setCommentText] = useState('');
  const [commentCode, setCommentCode] = useState('');
  const [isGeneratingDexAnswer, setIsGeneratingDexAnswer] = useState(false);

  const handleSummonDexAnswer = async () => {
    if (!selectedPost || isGeneratingDexAnswer) return;

    setIsGeneratingDexAnswer(true);

    try {
      const res = await fetch('/api/gemini/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat',
          personaMode: 'mentor',
          lessonTitle: selectedPost.title,
          language: selectedPost.language || 'python',
          chatMessage: `Please write a comprehensive, encouraging master-level mentor answer for this community forum question:
Title: "${selectedPost.title}"
Category: ${selectedPost.category}
Question:
"${selectedPost.content}"
${selectedPost.codeSnippet ? `Code snippet:\n${selectedPost.codeSnippet}` : ''}

Provide a clear explanation, practical tips, and a clean code example if relevant.`,
        }),
      });

      const data = await res.json();
      const answerText = data.reply || 'Here is the mentor guidance for your question!';

      const dexCommentObj: ForumComment = {
        id: 'dex-' + Date.now(),
        postId: selectedPost.id,
        authorId: 'dex-ai-mentor',
        authorName: 'Dex AI Mentor',
        authorAvatar: '🧙‍♂️',
        authorTitle: 'Grand Coding Master • Gemini 3.7 Flash',
        content: answerText,
        createdAt: 'Just now',
        upvotes: 5,
        isMentorAnswer: true,
        userHasUpvoted: false,
      };

      const updatedPosts = posts.map(p => {
        if (p.id === selectedPost.id) {
          const comments = p.comments || [];
          return {
            ...p,
            commentCount: p.commentCount + 1,
            comments: [...comments, dexCommentObj],
          };
        }
        return p;
      });

      setPosts(updatedPosts);
      saveStoredForumPosts(updatedPosts);
      setSelectedPost(updatedPosts.find(p => p.id === selectedPost.id) || null);
    } catch (err) {
      console.error('Dex forum answer failed:', err);
    } finally {
      setIsGeneratingDexAnswer(false);
    }
  };

  const handleUpvotePost = (postId: string) => {
    const updated = posts.map(p => {
      if (p.id === postId) {
        const hasUpvoted = p.userHasUpvoted;
        return {
          ...p,
          upvotes: hasUpvoted ? p.upvotes - 1 : p.upvotes + 1,
          userHasUpvoted: !hasUpvoted,
        };
      }
      return p;
    });

    setPosts(updated);
    saveStoredForumPosts(updated);

    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost(updated.find(p => p.id === postId) || null);
    }

    enqueueSyncAction({
      type: 'FORUM_UPVOTE',
      payload: { postId, userId: currentUser.id },
    });
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const parsedTags = newTags
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const getCategoryLanguage = (cat: string) => {
      if (cat === 'Python' || cat === 'Data Science') return 'python';
      if (cat === 'JavaScript') return 'javascript';
      if (cat === 'SQL') return 'sql';
      if (cat === 'C++') return 'cpp';
      if (cat === 'Git & CLI') return 'bash';
      return 'html';
    };

    const newPostObj: ForumPost = {
      id: 'post-' + Date.now(),
      title: newTitle.trim(),
      authorId: currentUser.id,
      authorName: currentUser.username,
      authorAvatar: currentUser.avatar,
      authorTitle: currentUser.title,
      category: newCategory,
      tags: parsedTags,
      content: newContent.trim(),
      codeSnippet: newCodeSnippet.trim() || undefined,
      language: getCategoryLanguage(newCategory),
      createdAt: 'Just now',
      upvotes: 1,
      commentCount: 0,
      isSolved: false,
      userHasUpvoted: true,
      comments: [],
    };

    const updated = [newPostObj, ...posts];
    setPosts(updated);
    saveStoredForumPosts(updated);

    enqueueSyncAction({
      type: 'CREATE_FORUM_POST',
      payload: newPostObj,
    });

    // Reset
    setNewTitle('');
    setNewContent('');
    setNewCodeSnippet('');
    setIsCreatingPost(false);
    setSelectedPost(newPostObj);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !selectedPost) return;

    const newCommentObj: ForumComment = {
      id: 'c-' + Date.now(),
      postId: selectedPost.id,
      authorId: currentUser.id,
      authorName: currentUser.username,
      authorAvatar: currentUser.avatar,
      authorTitle: currentUser.title,
      content: commentText.trim(),
      codeSnippet: commentCode.trim() || undefined,
      createdAt: 'Just now',
      upvotes: 0,
      isMentorAnswer: currentUser.level >= 10,
      userHasUpvoted: false,
    };

    const updatedPosts = posts.map(p => {
      if (p.id === selectedPost.id) {
        const comments = p.comments || [];
        return {
          ...p,
          commentCount: p.commentCount + 1,
          comments: [...comments, newCommentObj],
        };
      }
      return p;
    });

    setPosts(updatedPosts);
    saveStoredForumPosts(updatedPosts);
    setSelectedPost(updatedPosts.find(p => p.id === selectedPost.id) || null);

    setCommentText('');
    setCommentCode('');
  };

  const categories = [
    'All',
    'Python',
    'JavaScript',
    'Web',
    'SQL',
    'C++',
    'Git & CLI',
    'Data Science',
    'Projects',
    'Mentorship',
  ];

  const filteredPosts = posts.filter(p => {
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 pixel-shadow flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-pixel text-xs text-amber-400">COMMUNITY TAVERN</span>
            <span className="text-slate-500">•</span>
            <span className="text-xs font-mono text-emerald-400">Peer Support & Mentorship</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-amber-400" />
            Adventurer Forum
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
            Ask coding questions, share project solutions, get feedback from senior mentors, and help fellow learners level up!
          </p>
        </div>

        <button
          id="btn-new-forum-post"
          onClick={() => setIsCreatingPost(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs pixel-shadow-sm cursor-pointer transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Ask Question / Post</span>
        </button>
      </div>

      {/* Category Filter Pills & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search tags, topics, questions..."
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* Posts List & Thread View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Post Feed */}
        <div className={`space-y-3 ${selectedPost ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
          {filteredPosts.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center text-slate-400 space-y-3">
              <span className="text-4xl">📜</span>
              <p className="font-semibold text-sm">No scrolls found matching your search.</p>
              <button
                onClick={() => setIsCreatingPost(true)}
                className="px-4 py-2 bg-amber-500 text-slate-950 rounded-lg text-xs font-bold"
              >
                Be the first to post!
              </button>
            </div>
          ) : (
            filteredPosts.map(post => {
              const isSelected = selectedPost?.id === post.id;
              return (
                <div
                  key={post.id}
                  id={`post-item-${post.id}`}
                  onClick={() => setSelectedPost(post)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                    isSelected
                      ? 'bg-slate-900 border-amber-400/80 pixel-shadow-sm'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{post.authorAvatar}</span>
                      <div>
                        <div className="font-bold text-xs text-slate-200">{post.authorName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{post.authorTitle}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {post.isSolved && (
                        <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          SOLVED
                        </span>
                      )}
                      <span className="text-[10px] text-slate-500 font-mono">{post.createdAt}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-sm text-slate-100 line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {post.content}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {post.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800 text-[10px] font-mono"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          handleUpvotePost(post.id);
                        }}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          post.userHasUpvoted
                            ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                            : 'bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <ThumbsUp className="w-3 h-3" />
                        <span className="font-mono">{post.upvotes}</span>
                      </button>

                      <div className="flex items-center gap-1 text-slate-400 font-mono text-xs">
                        <MessageSquare className="w-3 h-3" />
                        <span>{post.commentCount}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Selected Thread Deep Dive */}
        {selectedPost && (
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6 pixel-shadow">
            <div className="space-y-5">
              {/* Thread Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold">
                      {selectedPost.category.toUpperCase()}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-xs text-slate-400 font-mono">{selectedPost.createdAt}</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-100 leading-snug">
                    {selectedPost.title}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3">
                <div className="text-3xl">{selectedPost.authorAvatar}</div>
                <div>
                  <div className="font-bold text-xs text-slate-200">{selectedPost.authorName}</div>
                  <div className="text-[11px] text-slate-400 font-mono">{selectedPost.authorTitle}</div>
                </div>
              </div>

              {/* Content Body */}
              <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                {selectedPost.content}
              </div>

              {/* Embedded Code Snippet */}
              {selectedPost.codeSnippet && (
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                  <div className="px-3 py-1.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <Code2 className="w-3.5 h-3.5" />
                      Code Snippet ({selectedPost.language || 'code'})
                    </span>
                  </div>
                  <pre className="p-3 font-mono text-xs text-emerald-300 overflow-x-auto">
                    <code>{selectedPost.codeSnippet}</code>
                  </pre>
                </div>
              )}

              {/* Comments Section */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Discussion & Mentor Answers ({selectedPost.comments?.length || 0})</span>
                  </h4>

                  <button
                    onClick={handleSummonDexAnswer}
                    disabled={isGeneratingDexAnswer}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-amber-500/20 via-indigo-500/20 to-purple-500/20 hover:from-amber-500/30 hover:to-purple-500/30 border border-amber-500/30 text-amber-300 text-xs font-bold cursor-pointer transition-all disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isGeneratingDexAnswer ? 'Dex is channeling...' : 'Summon Dex AI Mentor'}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {selectedPost.comments && selectedPost.comments.length > 0 ? (
                    selectedPost.comments.map(c => (
                      <div
                        key={c.id}
                        className={`p-4 rounded-xl space-y-2 text-xs border ${
                          c.isMentorAnswer
                            ? 'bg-indigo-950/40 border-indigo-500/40'
                            : 'bg-slate-950/70 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{c.authorAvatar}</span>
                            <div>
                              <div className="font-bold text-slate-200 flex items-center gap-1.5">
                                <span>{c.authorName}</span>
                                {c.isMentorAnswer && (
                                  <span className="flex items-center gap-1 px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[9px] font-bold">
                                    <ShieldCheck className="w-3 h-3 text-indigo-400" />
                                    MENTOR
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-slate-400 font-mono">{c.authorTitle}</div>
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-500 font-mono">{c.createdAt}</span>
                        </div>

                        <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{c.content}</p>

                        {c.codeSnippet && (
                          <pre className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-emerald-300 font-mono text-[11px] overflow-x-auto">
                            <code>{c.codeSnippet}</code>
                          </pre>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-slate-500 italic p-3 bg-slate-950/40 rounded-lg text-center">
                      No replies yet. Be the first mentor to offer wisdom!
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Comment Input Form */}
            <form onSubmit={handleAddComment} className="pt-4 border-t border-slate-800 space-y-2">
              <textarea
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Share your answer, tips, or guidance..."
                rows={2}
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-400"
              />
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={commentCode}
                  onChange={e => setCommentCode(e.target.value)}
                  placeholder="Optional code snippet..."
                  className="flex-1 mr-2 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-[11px] text-slate-300 font-mono focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Reply</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* New Post Modal */}
      {isCreatingPost && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl p-6 space-y-4 pixel-shadow relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
                <span>📜</span>
                <span>Craft a New Scroll / Question</span>
              </h3>
              <button
                onClick={() => setIsCreatingPost(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Quest / Post Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g., How do I format strings with f-strings in Python?"
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-amber-400"
                  >
                    <option value="Python">Python</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="Web">HTML & Web</option>
                    <option value="SQL">SQL & Databases</option>
                    <option value="C++">C++ & Systems</option>
                    <option value="Git & CLI">Git & Command Line</option>
                    <option value="Data Science">NumPy & Data Science</option>
                    <option value="Projects">Projects / Showcase</option>
                    <option value="Mentorship">Mentorship</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={newTags}
                    onChange={e => setNewTags(e.target.value)}
                    placeholder="python, loops, debug"
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Question Details / Markdown</label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={e => setNewContent(e.target.value)}
                  placeholder="Describe what you are trying to accomplish and what error you encountered..."
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Attached Code Snippet (Optional)</label>
                <textarea
                  rows={3}
                  value={newCodeSnippet}
                  onChange={e => setNewCodeSnippet(e.target.value)}
                  placeholder="# Paste your code here..."
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[11px] text-emerald-300 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreatingPost(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold cursor-pointer"
                >
                  Publish to Tavern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
