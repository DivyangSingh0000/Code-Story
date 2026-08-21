import { ForumPost } from '../types';

export const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: 'post-1',
    title: '🐍 How to make the Python Dungeon Crawler have random loot drops?',
    authorId: 'user-kai',
    authorName: 'Kai_Shadowstride',
    authorAvatar: '🥷',
    authorTitle: 'Lvl 8 Rogue Dev',
    category: 'Python',
    tags: ['python', 'game-dev', 'random', 'beginner'],
    content: `Hey everyone! I just finished the Chapter 2 capstone project (Dungeon Crawler). It works great, but I want to add random loot drops after defeating an enemy. How can I pick a random item from a list in Python?`,
    codeSnippet: `import random

loot_table = ["Common Dagger", "Elixir of Vitality", "Ruby Gem", "Dragon Scale"]
# How do I pick one randomly?`,
    language: 'python',
    createdAt: '2 hours ago',
    upvotes: 18,
    commentCount: 2,
    isSolved: true,
    userHasUpvoted: false,
    comments: [
      {
        id: 'c-1',
        postId: 'post-1',
        authorId: 'mentor-elena',
        authorName: 'Elena_Archmage',
        authorAvatar: '🧙‍♀️',
        authorTitle: 'Senior Mentor & Code Sage',
        content: `Great question, Kai! You can use \`random.choice(loot_table)\`. It returns a single random element from any sequence. Here's a clean snippet:`,
        codeSnippet: `import random

loot_table = ["Common Dagger", "Elixir of Vitality", "Ruby Gem", "Dragon Scale"]
dropped_item = random.choice(loot_table)
print(f"✨ The enemy dropped: {dropped_item}!")`,
        createdAt: '1 hour ago',
        upvotes: 12,
        isMentorAnswer: true,
        userHasUpvoted: true,
      },
      {
        id: 'c-2',
        postId: 'post-1',
        authorId: 'user-kai',
        authorName: 'Kai_Shadowstride',
        authorAvatar: '🥷',
        authorTitle: 'Lvl 8 Rogue Dev',
        content: `Awesome! That worked on the first try! Thanks Elena!`,
        createdAt: '45 mins ago',
        upvotes: 4,
        isMentorAnswer: false,
        userHasUpvoted: false,
      },
    ],
  },
  {
    id: 'post-2',
    title: '⚡ JavaScript `.map()` vs `.forEach()` — Which one should I use?',
    authorId: 'user-maya',
    authorName: 'Maya_ByteWizard',
    authorAvatar: '⚡',
    authorTitle: 'Lvl 12 Elementalist',
    category: 'JavaScript',
    tags: ['javascript', 'es6', 'arrays', 'best-practices'],
    content: `I sometimes get confused about when to use \`.map()\` and when to use \`.forEach()\`. Both loop through arrays, but Dex mentioned that \`.map()\` creates a new array while \`.forEach()\` just performs side effects. Can someone explain with a real quest example?`,
    language: 'javascript',
    createdAt: '5 hours ago',
    upvotes: 24,
    commentCount: 1,
    isSolved: true,
    userHasUpvoted: false,
    comments: [
      {
        id: 'c-3',
        postId: 'post-2',
        authorId: 'mentor-rex',
        authorName: 'Rex_PixelKnight',
        authorAvatar: '🛡️',
        authorTitle: 'Lead Community Guide',
        content: `Think of it like this:
- Use **\`.map()\`** when you want to transform each item into a NEW item (e.g. doubling all mana values).
- Use **\`.forEach()\`** when you just want to do an action for each item without making a new list (e.g. logging to the terminal).`,
        codeSnippet: `const baseDamage = [10, 20, 30];

// .map returns a brand new transformed array:
const critDamage = baseDamage.map(dmg => dmg * 2); // [20, 40, 60]

// .forEach does not return anything:
baseDamage.forEach(dmg => console.log("Attacking with:", dmg));`,
        createdAt: '3 hours ago',
        upvotes: 19,
        isMentorAnswer: true,
        userHasUpvoted: false,
      },
    ],
  },
  {
    id: 'post-3',
    title: '🎨 Show & Tell: Built a Cyberpunk Neon Quest Dashboard with CSS Grid!',
    authorId: 'user-zane',
    authorName: 'Zane_CyberAlchemist',
    authorAvatar: '🤖',
    authorTitle: 'Lvl 15 Cyber Artificer',
    category: 'Projects',
    tags: ['html-css', 'showcase', 'responsive', 'cyberpunk'],
    content: `Just wrapped up the HTML/CSS archipelago and built a live retro terminal portfolio with glowing amber borders and CRT scanline effects. Check out how CSS Grid makes responsive multi-column layouts effortless! Feel free to copy the style rules for your own cards!`,
    codeSnippet: `.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}`,
    language: 'html',
    createdAt: '1 day ago',
    upvotes: 38,
    commentCount: 0,
    isSolved: false,
    userHasUpvoted: true,
    comments: [],
  },
];
