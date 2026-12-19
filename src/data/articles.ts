import { Article } from '../types';

export const ARTICLES: Article[] = [
  {
    id: 'best-free-ai-tools-for-students',
    slug: 'best-free-ai-tools-for-students',
    title: '10 Best Free AI Tools for Students in 2025',
    category: 'Guide',
    categoryBadge: 'GUIDE',
    excerpt:
      'Boost your studies with these free AI tools for notes, homework, citations & research.',
    author: 'Aarav Mehta',
    authorRole: 'AI Tools Editor',
    authorInitials: 'AM',
    authorColor: 'bg-blue-600',
    date: 'May 12, 2025',
    readTime: '5 min read',
    featured: true,
    illustrationKey: 'students',
    relatedToolSlugs: ['chatgpt', 'perplexity', 'notion-ai', 'grammarly'],
    sections: [
      {
        heading: 'Why Students Rely on Free AI Study Workflows',
        paragraphs: [
          'Modern coursework moves quickly. Between lecture slides, lab reports, and research papers, students spend hours just summarizing dense material before they can even start practicing.',
          'The right free AI tools act like a tireless study partner: they explain tough concepts in plain language, surface peer-reviewed citations, and clean up writing without costing a monthly subscription.',
        ],
      },
      {
        heading: '1. Research and Concept Breakdown',
        paragraphs: [
          'Start every assignment by building a reliable map of sources. Perplexity pairs fast answers with clickable web and academic citations so you can verify facts instead of guessing.',
          'When a textbook paragraph feels overly dense, paste it into ChatGPT and ask for a step-by-step explanation tailored to your class level along with three practice quiz questions.',
        ],
        bullets: [
          'Use Perplexity Academic focus to discover credible papers faster.',
          'Ask ChatGPT to quiz you with flashcards before exam week.',
          'Always double-check quotes and numbers against the primary source.',
        ],
      },
      {
        heading: '2. Clean Notes and Polished Writing',
        paragraphs: [
          'Organizing notes makes final revision dramatically easier. Notion AI turns messy lecture bullet points into clean outlines, key definitions, and action checklists inside one workspace.',
          'Before turning in an essay or scholarship email, run your draft through Grammarly to catch awkward phrasing, missing commas, and inconsistent tone.',
        ],
      },
      {
        heading: '3. Presentations and Visual Projects',
        paragraphs: [
          'Group projects stand out when visuals stay clean and consistent. Canva AI helps you build neat slide decks and diagrams in minutes, while Remove.bg clears photo backgrounds effortlessly.',
          'Stick to a simple habit: let AI handle repetitive formatting and early brainstorming, while you keep ownership of the ideas, arguments, and final voice.',
        ],
      },
    ],
  },
  {
    id: 'how-to-create-videos-with-ai',
    slug: 'how-to-create-videos-with-ai',
    title: "How to Create Videos with AI — A Beginner's Guide",
    category: 'Video',
    categoryBadge: 'VIDEO',
    excerpt:
      'Step-by-step guide to make crisp tutorials and short-form videos using free AI tools.',
    author: 'Priya Sharma',
    authorRole: 'Creator & Video Lead',
    authorInitials: 'PS',
    authorColor: 'bg-indigo-600',
    date: 'May 10, 2025',
    readTime: '6 min read',
    featured: true,
    illustrationKey: 'video',
    relatedToolSlugs: ['runway', 'capcut', 'pictory', 'elevenlabs'],
    sections: [
      {
        heading: 'Start With a Tight 60-Second Script',
        paragraphs: [
          'Great AI videos begin with clear writing, not flashy effects. Write a short hook that answers what viewers will learn in the first five seconds, followed by three concise points.',
          'Drafting in short conversational sentences makes pacing feel natural and gives voiceover tools clean breathing room.',
        ],
      },
      {
        heading: 'Generate Visuals and Voiceover Separately',
        paragraphs: [
          'Combine specialized free tools instead of relying on one app to do everything. Use ElevenLabs for warm, realistic narration and Runway to create custom B-roll clips for moments you cannot film yourself.',
        ],
        bullets: [
          'Keep Runway prompts focused on one subject and one camera motion.',
          'Export ElevenLabs audio in MP3 format for easy syncing.',
          'Try Pictory if you want to turn an existing blog article straight into scenes.',
        ],
      },
      {
        heading: 'Assemble, Caption, and Export in CapCut',
        paragraphs: [
          'Drop your audio and clips onto the CapCut timeline. Trim any dead air at the beginning and run Auto Captions so viewers scrolling on mute can still follow every line.',
          'Choose a high-contrast font at readable size and export at 1080p. Consistency in pacing and clean audio beats complex transitions every time.',
        ],
      },
    ],
  },
  {
    id: 'free-ai-image-generators',
    slug: 'free-ai-image-generators',
    title: 'Free AI Image Generators You Should Try Today',
    category: 'Photo',
    categoryBadge: 'PHOTO',
    excerpt:
      'Create stunning illustrations, product visuals, and thumbnails without Photoshop.',
    author: 'Rohan Verma',
    authorRole: 'Visual Design Writer',
    authorInitials: 'RV',
    authorColor: 'bg-emerald-600',
    date: 'May 8, 2025',
    readTime: '4 min read',
    featured: true,
    illustrationKey: 'photo',
    relatedToolSlugs: ['leonardo-ai', 'canva-ai', 'remove-bg'],
    sections: [
      {
        heading: 'Picking the Right Tool for the Job',
        paragraphs: [
          'Not every visual task needs the same AI generator. If you need original artwork, landscapes, or editorial blog thumbnails, Leonardo AI gives you daily free tokens and rich lighting presets.',
          'When you need crisp text layouts, social carousels, or presentation graphics, Canva AI keeps everything editable so headlines stay razor sharp.',
        ],
      },
      {
        heading: 'Prompt Structure That Actually Works',
        paragraphs: [
          'Vague prompts produce generic images. Organize your prompt in four short parts: subject, environment, lighting style, and framing.',
        ],
        bullets: [
          'Specify aspect ratio first (16:9 for YouTube, 4:3 for blogs, 1:1 for icons).',
          'Mention surface materials and soft lighting instead of buzzwords like "8k ultra".',
          'Use negative prompts to keep unwanted text or extra objects out.',
        ],
      },
      {
        heading: 'Clean Finishing With Transparent Cutouts',
        paragraphs: [
          'Once your visual looks close, use Remove.bg to isolate the foreground object and place it on a clean solid color or subtle gradient inside Canva. That two-step workflow powers countless modern product shots and thumbnails.',
        ],
      },
    ],
  },
  {
    id: 'best-free-ai-voice-tools',
    slug: 'best-free-ai-voice-tools',
    title: 'Best Free AI Voice & Narration Tools for Creators',
    category: 'Voice',
    categoryBadge: 'VOICE',
    excerpt:
      'Compare realistic text-to-speech generators for YouTube videos, courses, and podcasts.',
    author: 'Maya Kapoor',
    authorRole: 'Audio Reviewer',
    authorInitials: 'MK',
    authorColor: 'bg-purple-600',
    date: 'May 5, 2025',
    readTime: '5 min read',
    featured: false,
    illustrationKey: 'voice',
    relatedToolSlugs: ['elevenlabs', 'capcut', 'pictory'],
    sections: [
      {
        heading: 'What Makes an AI Voice Sound Natural',
        paragraphs: [
          'Listeners immediately notice robotic pacing and flat emphasis. Modern neural voices stand out because they vary pitch between questions, pauses, and key takeaways.',
        ],
      },
      {
        heading: 'Tips for Cleaner Narration Scripts',
        paragraphs: [
          'Write numbers and abbreviations the way they are spoken out loud. Short commas create light pauses, while separate paragraphs add a natural breath between topics.',
        ],
        bullets: [
          'Test two different voices on the first 20 seconds before generating the full script.',
          'Keep background music at -20dB or quieter so speech stays effortless to understand.',
          'Respect platform attribution guidelines when using free-tier audio.',
        ],
      },
    ],
  },
  {
    id: 'design-brand-logo-with-free-ai',
    slug: 'design-brand-logo-with-free-ai',
    title: 'How to Design a Clean Brand Logo With Free AI Tools',
    category: 'Logo',
    categoryBadge: 'LOGO',
    excerpt:
      'Build memorable wordmarks, icons, and brand color palettes in under ten minutes.',
    author: 'Daniel Brooks',
    authorRole: 'Brand Strategist',
    authorInitials: 'DB',
    authorColor: 'bg-rose-600',
    date: 'May 2, 2025',
    readTime: '4 min read',
    featured: false,
    illustrationKey: 'logo',
    relatedToolSlugs: ['logoai', 'canva-ai', 'remove-bg'],
    sections: [
      {
        heading: 'Keep Your First Logo Simple',
        paragraphs: [
          'A strong logo works at 24 pixels in a browser favicon and across a wide website header. Avoid tiny gradients or intricate illustrations that blur on small screens.',
        ],
      },
      {
        heading: 'Combine LogoAI and Canva for Final Polish',
        paragraphs: [
          'Generate 10–15 layout directions inside LogoAI to find a font pairing and icon balance you like. Then recreate clean variations in Canva for social avatars, banners, and transparent PNG exports.',
        ],
        bullets: [
          'Limit your palette to one primary accent color plus dark slate and white.',
          'Always preview your mark in both light and dark mode.',
          'Pair a bold geometric wordmark with generous letter spacing.',
        ],
      },
    ],
  },
  {
    id: 'free-ai-coding-research-workflows',
    slug: 'free-ai-coding-research-workflows',
    title: 'Free AI Coding & Research Workflows That Save Hours',
    category: 'Coding',
    categoryBadge: 'CODING',
    excerpt:
      'Debug faster, read documentation with citations, and learn new frameworks smoothly.',
    author: 'Kabir Nair',
    authorRole: 'Senior Software Engineer',
    authorInitials: 'KN',
    authorColor: 'bg-slate-800',
    date: 'Apr 28, 2025',
    readTime: '5 min read',
    featured: false,
    illustrationKey: 'coding',
    relatedToolSlugs: ['perplexity', 'chatgpt', 'notion-ai'],
    sections: [
      {
        heading: 'Use Cited Search Before Writing Code',
        paragraphs: [
          'When checking library APIs or recent framework updates, Perplexity cuts through outdated tutorials by pointing straight to current official documentation and GitHub issues.',
        ],
      },
      {
        heading: 'Debug Smarter With Minimal Context',
        paragraphs: [
          'Paste only the failing function and the exact error stack into ChatGPT. Ask it to explain the root cause first before showing the fixed snippet — you will learn the pattern and avoid repeating the bug.',
        ],
        bullets: [
          'Keep tricky snippets and verified commands inside a Notion knowledge base.',
          'Test every suggested edge case before shipping changes.',
          'Break big features into tiny pure functions so debugging stays fast.',
        ],
      },
    ],
  },
];
