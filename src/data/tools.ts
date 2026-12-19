import type { Tool } from '../types/directory';

export const TOOLS: Tool[] = [
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    tagline: 'Best AI chatbot for writing, coding, learning & more.',
    description:
      'ChatGPT is a versatile conversational AI assistant built for drafting emails, explaining tough homework concepts, debugging code, summarizing documents, and brainstorming ideas in seconds.',
    category: 'Students',
    tags: ['Writing', 'Coding'],
    rating: 4.8,
    reviewCount: '12.4k',
    freeLabel: 'Free',
    websiteUrl: 'https://chatgpt.com',
    verified: true,
    trending: true,
    freePlanDetails: {
      summary:
        'Full access to everyday chat, web search, voice conversations, and limited daily access to advanced reasoning models and file uploads.',
      limits: [
        'Generous daily message allowance with automatic fallback to fast model',
        'Limited image generation and document analysis each day',
        'Access to custom GPTs shared in the GPT Store',
        'Available on web, iOS, Android, and desktop apps',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Natural, clear explanations across virtually every subject',
      'Strong coding assistance for debugging, Python, JS, and SQL',
      'Built-in web search surfaces up-to-date answers with links',
      'Works seamlessly across mobile and desktop browsers',
    ],
    cons: [
      'Can occasionally make factual mistakes without verification',
      'Usage caps apply on the newest flagship reasoning models',
      'Free file upload and image generation quotas reset daily',
    ],
    howToUse: [
      {
        title: 'Create a free account',
        detail: 'Visit chatgpt.com and sign up using your email address, Google, or Apple account—no card needed.',
      },
      {
        title: 'Write a clear, specific prompt',
        detail: 'Include your goal, audience, and desired format (for example: "Summarize these notes as 5 bullet points for a biology quiz").',
      },
      {
        title: 'Refine with follow-up questions',
        detail: 'Ask ChatGPT to shorten, rewrite in a friendlier tone, or give worked examples until the result fits your task.',
      },
      {
        title: 'Double-check important facts',
        detail: 'Review dates, numbers, and citations before submitting essays or publishing client work.',
      },
    ],
    bestFor: 'Students, writers, developers, and everyday productivity',
    updatedAt: 'May 2025',
  },
  {
    slug: 'canva-ai',
    name: 'Canva AI',
    tagline: 'Design anything with AI — photos, presentations & logos.',
    description:
      'Canva AI blends drag-and-drop graphic design with Magic Studio tools so anyone can generate social media graphics, presentations, resumes, posters, and brand logos without design software training.',
    category: 'Photo',
    tags: ['Logo', 'Students'],
    rating: 4.7,
    reviewCount: '9.8k',
    freeLabel: 'Free',
    websiteUrl: 'https://www.canva.com',
    verified: true,
    trending: true,
    freePlanDetails: {
      summary:
        'Thousands of free templates, stock assets, collaboration tools, and starter Magic Studio AI credits to test text-to-image and writing helpers.',
      limits: [
        '250,000+ free templates for slides, flyers, YouTube thumbnails, and resumes',
        'Starter lifetime credits for Magic Media image generation',
        '5 GB of free cloud storage for uploaded images and brand files',
        'PNG, JPG, and PDF downloads with no Canva watermark on free elements',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Extremely beginner-friendly drag-and-drop canvas',
      'Huge library of ready-made layouts for students and creators',
      'Real-time collaboration for school group projects and teams',
      'Exports cleanly in print, slide, and social formats',
    ],
    cons: [
      'Best AI tools like Background Remover and Magic Resize require Pro',
      'Lifetime free AI generation credits run out quickly for heavy users',
      'Custom vector editing is less precise than dedicated tools',
    ],
    howToUse: [
      {
        title: 'Pick a canvas size or template',
        detail: 'Search for "Presentation", "Instagram Post", or "Logo" to start with the right aspect ratio.',
      },
      {
        title: 'Open Magic Studio tools',
        detail: 'Use Magic Write to draft slide copy or Magic Media to generate custom illustrations from a short prompt.',
      },
      {
        title: 'Customize fonts and colors',
        detail: 'Adjust brand colors, swap icons, and align elements using the smart snapping guides.',
      },
      {
        title: 'Export and share',
        detail: 'Click Share → Download to save a crisp PNG, JPG, or PDF, or share a live view-only link.',
      },
    ],
    bestFor: 'Creators, students, marketers, and small businesses',
    updatedAt: 'May 2025',
  },
  {
    slug: 'runway',
    name: 'Runway',
    tagline: 'Create stunning AI videos from text and images in seconds.',
    description:
      'Runway gives filmmakers and content creators AI-powered video generation, motion brush editing, green-screen removal, and frame styling right inside the browser.',
    category: 'Video',
    tags: ['Photo'],
    rating: 4.6,
    reviewCount: '6.2k',
    freeLabel: 'Free',
    websiteUrl: 'https://runwayml.com',
    verified: true,
    trending: true,
    freePlanDetails: {
      summary:
        'A free starter plan with one-time generation credits so you can test Gen-3/Gen-4 text-to-video, image-to-video, and essential editing tools.',
      limits: [
        '125 one-time starter credits (never expire until used)',
        'Standard 720p exports on the free tier',
        '3 active video projects saved in your workspace',
        '5 GB of asset storage included',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Cinematic lighting, camera control, and realistic motion',
      'Works completely in the browser with no heavy GPU needed',
      'Includes useful cleanup tools like background removal and inpainting',
      'Supports both text prompts and reference images',
    ],
    cons: [
      'Starter credits are one-time rather than renewed monthly',
      'Free video downloads include a subtle Runway watermark',
      'Longer clips require stitching multiple short generations',
    ],
    howToUse: [
      {
        title: 'Open Generative Video',
        detail: 'Sign in at runwayml.com and select Text/Image to Video from the dashboard.',
      },
      {
        title: 'Upload a starting image or write a scene prompt',
        detail: 'Describe the subject, movement, camera angle, and lighting clearly in 1–2 sentences.',
      },
      {
        title: 'Set clip length and generate',
        detail: 'Choose a 5-second preview to conserve credits and wait roughly 30–60 seconds for rendering.',
      },
      {
        title: 'Download or refine',
        detail: 'Save the MP4 or chain another shot using the last frame for seamless storytelling.',
      },
    ],
    bestFor: 'Video editors, filmmakers, ad creators, and storytellers',
    updatedAt: 'May 2025',
  },
  {
    slug: 'leonardo-ai',
    name: 'Leonardo AI',
    tagline: 'Generate high-quality AI art & images with daily free tokens.',
    description:
      'Leonardo AI is a creative image generator loved for crisp product mockups, game assets, illustrations, and photorealistic visuals backed by generous daily refreshing tokens.',
    category: 'Photo',
    tags: ['Logo'],
    rating: 4.7,
    reviewCount: '8.1k',
    freeLabel: 'Free',
    websiteUrl: 'https://leonardo.ai',
    verified: true,
    trending: true,
    freePlanDetails: {
      summary:
        '150 free tokens reset every 24 hours, giving you room to generate dozens of high-resolution images, illustrations, and concept visuals daily.',
      limits: [
        '150 fast tokens renewed automatically every day',
        'Access to Phoenix, Anime, Graphic Design, and Photo presets',
        'Generated images are visible in the public community feed',
        'High-resolution PNG downloads included',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Generous daily resetting tokens beat one-time trial limits',
      'Built-in style presets deliver reliable results without complex prompting',
      'Great for blog thumbnails, game sprites, and product concepts',
      'Clean web canvas with upscaling and prompt enhance helper',
    ],
    cons: [
      'Free generations are public rather than private',
      'Advanced upscalers and Flow State eat through tokens faster',
      'Can feel busy for absolute beginners at first glance',
    ],
    howToUse: [
      {
        title: 'Sign up and claim daily tokens',
        detail: 'Log in at leonardo.ai; your 150 daily tokens are ready immediately.',
      },
      {
        title: 'Choose Image Creation & preset style',
        detail: 'Pick a preset like Graphic Design, Dynamic, or Cinematic Kino depending on your project.',
      },
      {
        title: 'Describe subject and composition',
        detail: 'Include colors, mood, aspect ratio, and what you want centered or excluded.',
      },
      {
        title: 'Download your favorite variation',
        detail: 'Inspect the batch of 2–4 images, keep the sharpest result, and download as PNG.',
      },
    ],
    bestFor: 'Designers, bloggers, indie game developers, and social creators',
    updatedAt: 'May 2025',
  },
  {
    slug: 'grammarly',
    name: 'Grammarly',
    tagline: 'Fix grammar, improve writing & write better faster.',
    description:
      'Grammarly checks spelling, punctuation, clarity, and tone directly inside Google Docs, Gmail, browsers, and desktop apps so every email, essay, or post reads cleanly.',
    category: 'Writing',
    tags: ['Students'],
    rating: 4.6,
    reviewCount: '7.3k',
    freeLabel: 'Free',
    websiteUrl: 'https://www.grammarly.com',
    verified: true,
    trending: true,
    freePlanDetails: {
      summary:
        'Real-time grammar, spelling, punctuation, and conciseness suggestions plus tone detection and 100 monthly generative AI rewriting prompts.',
      limits: [
        'Unlimited basic spelling, grammar, and punctuation checks',
        '100 AI writing/rewriting prompts per month',
        'Browser extensions for Chrome, Safari, Edge, and Firefox',
        'Works inside Gmail, Google Docs, Slack, and Word',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Catches subtle typos and wordiness instantly as you type',
      'Simple one-click accept fixes speed up proofreading',
      'Tone detector helps keep emails polite and confident',
      'Seamless browser extension works nearly everywhere online',
    ],
    cons: [
      'Plagiarism checker and full-sentence rewrites require Premium',
      'Sometimes suggests overly formal phrasing for casual posts',
      'Free AI prompt allowance is capped at 100 per month',
    ],
    howToUse: [
      {
        title: 'Install the extension or use the web editor',
        detail: 'Create a free account at grammarly.com and add the Chrome extension or paste text online.',
      },
      {
        title: 'Set your writing goals',
        detail: 'Choose Audience (General or Knowledgeable), Formality, and Intent before editing.',
      },
      {
        title: 'Review underlined suggestions',
        detail: 'Click each red or blue underline to read why a change helps before accepting it.',
      },
      {
        title: 'Use AI rewrite sparingly',
        detail: 'Save your 100 monthly AI prompts for tricky introductions or shortening dense paragraphs.',
      },
    ],
    bestFor: 'Students, professionals, non-native speakers, and bloggers',
    updatedAt: 'May 2025',
  },
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    tagline: 'Realistic AI voice generation & natural text to speech.',
    description:
      'ElevenLabs turns scripts into remarkably lifelike spoken audio with natural pacing, breathing, and emotion across dozens of languages for YouTube, podcasts, and e-learning.',
    category: 'Voice',
    tags: ['Video'],
    rating: 4.8,
    reviewCount: '5.6k',
    freeLabel: 'Free',
    websiteUrl: 'https://elevenlabs.io',
    verified: true,
    trending: true,
    freePlanDetails: {
      summary:
        '10,000 monthly text-to-speech characters (~10 minutes of studio-quality narration) across core preset voices and 29+ languages.',
      limits: [
        '10,000 characters per month (resets every billing cycle)',
        'Standard MP3 audio downloads included',
        'Access to pre-made multilingual narration voices',
        'Non-commercial use with attribution required on Free plan',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Industry-leading natural intonation and realistic pacing',
      'Supports 29+ languages with consistent voice quality',
      'Fast browser generation with clean MP3 download',
      'Simple sliders for stability, clarity, and speaking style',
    ],
    cons: [
      'Free tier does not include a commercial usage license',
      'Instant voice cloning and longer quotas require Starter or above',
      '10,000 characters fills up quickly on full podcasts',
    ],
    howToUse: [
      {
        title: 'Paste your script into Text to Speech',
        detail: 'Open the Speech Synthesis studio after creating a free account at elevenlabs.io.',
      },
      {
        title: 'Select a matching voice',
        detail: 'Preview preset voices filtered by accent, gender, and style (narration, news, conversational).',
      },
      {
        title: 'Add natural punctuation',
        detail: 'Use commas, ellipses, and short sentences to control pauses and emphasis naturally.',
      },
      {
        title: 'Generate and download MP3',
        detail: 'Click Generate, listen back, and export the audio file to drop into CapCut or Premiere.',
      },
    ],
    bestFor: 'YouTubers, educators, podcasters, and indie creators',
    updatedAt: 'May 2025',
  },
  {
    slug: 'notion-ai',
    name: 'Notion AI',
    tagline: 'Write, plan & organize with an AI-powered workspace.',
    description:
      'Notion combines notes, wikis, task boards, and databases with built-in AI helpers to summarize lecture notes, draft project outlines, extract action items, and answer questions across your pages.',
    category: 'Writing',
    tags: ['Students', 'Coding'],
    rating: 4.6,
    reviewCount: '6.9k',
    freeLabel: 'Free',
    websiteUrl: 'https://www.notion.so',
    verified: true,
    trending: true,
    freePlanDetails: {
      summary:
        'Forever-free personal workspace with unlimited pages and blocks, plus a free trial quota of Notion AI responses to summarize, draft, and brainstorm inside your notes.',
      limits: [
        'Unlimited individual pages, docs, and kanban boards free forever',
        'Starter complimentary Notion AI responses per workspace',
        '5 MB file upload size per attachment on free plan',
        'Up to 10 guest collaborators included',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Unifies notes, tasks, study schedules, and documentation in one place',
      'AI understands context from the page you are currently editing',
      'Hundreds of free student and developer templates ready to duplicate',
      'Clean distraction-free writing experience with markdown shortcuts',
    ],
    cons: [
      'Ongoing unlimited AI usage requires a paid add-on',
      'Mobile app feels slightly slower on very large databases',
      'Initial setup takes time if you build custom databases from scratch',
    ],
    howToUse: [
      {
        title: 'Set up a free personal workspace',
        detail: 'Register at notion.so and pick a template like Class Notes, Study Planner, or Project Tracker.',
      },
      {
        title: 'Summon AI with the Spacebar',
        detail: 'On a blank line, press Space to draft outlines, brainstorm ideas, or generate a checklist table.',
      },
      {
        title: 'Summarize messy notes',
        detail: 'Highlight lecture notes or meeting transcripts and select Ask AI → Summarize or Find Action Items.',
      },
      {
        title: 'Organize with linked pages',
        detail: 'Group related docs inside folders or databases so your knowledge stays searchable.',
      },
    ],
    bestFor: 'Students, solo founders, writers, and engineering teams',
    updatedAt: 'May 2025',
  },
  {
    slug: 'capcut',
    name: 'CapCut',
    tagline: 'Free AI video editor with auto-captions, templates & effects.',
    description:
      'CapCut is a fast all-in-one video editor for TikTok, Reels, YouTube Shorts, and desktop projects featuring one-click auto-captions, smart background removal, and trending templates.',
    category: 'Video',
    tags: ['Students'],
    rating: 4.7,
    reviewCount: '11.2k',
    freeLabel: 'Free',
    websiteUrl: 'https://www.capcut.com',
    verified: true,
    trending: true,
    freePlanDetails: {
      summary:
        'Full timeline editing across web, desktop, and mobile with free templates, stock audio, transitions, and starter auto-captioning tools.',
      limits: [
        'Multi-track video and audio timeline on desktop, web, and mobile',
        '1080p MP4 exports with no watermark when sticking to free assets',
        'Free stock stickers, sound effects, and basic color adjustments',
        'Cloud drafts sync across devices with free storage',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Fastest workflow for turning raw clips into vertical short videos',
      'Accurate auto-captions make videos accessible and boost retention',
      'Runs smoothly even on modest laptops and phones',
      'Huge library of ready-to-edit viral templates',
    ],
    cons: [
      'Many newer effects, fonts, and unlimited captions now carry a Pro tag',
      'Desktop interface is crowded with promotional badges',
      'Check asset icons before exporting to avoid accidental Pro locks',
    ],
    howToUse: [
      {
        title: 'Import your clips and audio',
        detail: 'Open CapCut Web, Desktop, or Mobile and drag your raw MP4 footage onto the timeline.',
      },
      {
        title: 'Trim pauses and add auto-captions',
        detail: 'Use Split to cut dead air, then open Text → Auto Captions to generate timed subtitles.',
      },
      {
        title: 'Apply subtle transitions and music',
        detail: 'Pick free-labeled audio tracks and clean cross-dissolves to keep pacing crisp.',
      },
      {
        title: 'Export in 1080p',
        detail: 'Choose 1080p at 30 or 60 fps and export straight to your device or social platform.',
      },
    ],
    bestFor: 'Short-form creators, students, educators, and small shops',
    updatedAt: 'May 2025',
  },
  {
    slug: 'pictory',
    name: 'Pictory',
    tagline: 'Turn scripts and blog posts into short branded videos automatically.',
    description:
      'Pictory transforms long blog posts, scripts, or Zoom recordings into bite-sized social videos paired with stock B-roll, subtitles, and background music—no filming required.',
    category: 'Video',
    tags: ['Voice'],
    rating: 4.5,
    reviewCount: '3.4k',
    freeLabel: 'Free',
    websiteUrl: 'https://pictory.ai',
    verified: true,
    trending: false,
    freePlanDetails: {
      summary:
        'Free trial plan lets you build and preview up to 3 complete AI video projects (up to 10 minutes each) with stock media and auto-captions.',
      limits: [
        '3 complete video projects included free',
        'Up to 10 minutes duration per video project',
        'Access to built-in stock video clips and royalty-free music',
        'Automatic subtitle generation and highlight clipping',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Great for repurposing written blog posts into video summaries',
      'Automatically matches relevant stock footage to each sentence',
      'Includes readable baked-in captions for muted social feeds',
      'No editing timeline experience required',
    ],
    cons: [
      'Free tier is a limited 3-video trial rather than ongoing monthly exports',
      'Exports on the free trial include a Pictory watermark',
      'Automated stock clip picks occasionally need manual swaps',
    ],
    howToUse: [
      {
        title: 'Choose Script to Video or Article to Video',
        detail: 'Paste your blog URL or script paragraphs into the Pictory workspace.',
      },
      {
        title: 'Select a caption template',
        detail: 'Pick landscape (16:9) for YouTube or vertical (9:16) for Shorts and LinkedIn.',
      },
      {
        title: 'Swap mismatched scenes',
        detail: 'Preview each storyboard slide and replace any stock clip that misses your topic.',
      },
      {
        title: 'Add voiceover and export',
        detail: 'Pair with a built-in AI voice or upload your ElevenLabs MP3 before generating the final file.',
      },
    ],
    bestFor: 'Bloggers, course creators, social media managers, and marketers',
    updatedAt: 'May 2025',
  },
  {
    slug: 'logoai',
    name: 'LogoAI',
    tagline: 'Design smart, balanced brand logos and identity kits in minutes.',
    description:
      'LogoAI generates clean typography and icon logo pairings tailored to your business name and industry, along with matching color palettes, font specs, and social preview mockups.',
    category: 'Logo',
    tags: ['Photo'],
    rating: 4.5,
    reviewCount: '2.9k',
    freeLabel: 'Free',
    websiteUrl: 'https://www.logoai.com',
    verified: true,
    trending: false,
    freePlanDetails: {
      summary:
        'Unlimited free logo concept generation, editing, color testing, and real-world mockup previews before you ever decide to purchase vector files.',
      limits: [
        'Unlimited logo ideas generated for free',
        'Full access to font, icon, spacing, and color customization',
        'Live mockups on business cards, websites, and apparel',
        'Paid upgrade only needed for high-res SVG/transparent PNG downloads',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Produces balanced, modern wordmarks and minimalist icons quickly',
      'Preview your logo across social avatars and print mockups instantly',
      'Easy color harmony and typography controls',
      'No signup required just to explore logo directions',
    ],
    cons: [
      'High-resolution transparent and SVG downloads require a one-time fee',
      'Generated icons can feel similar to other startup generators',
      'Limited freeform vector path editing inside the browser',
    ],
    howToUse: [
      {
        title: 'Enter your brand name and slogan',
        detail: 'Type your company or project name and optional tagline on logoai.com.',
      },
      {
        title: 'Pick your industry and color vibe',
        detail: 'Select categories like Tech, Education, or Food and choose preferred color tones.',
      },
      {
        title: 'Customize your top picks',
        detail: 'Click Edit on a layout to tweak icon placement, font weight, and letter spacing.',
      },
      {
        title: 'Test on mockups',
        detail: 'Review how the logo looks on dark headers, mobile icons, and favicons before finalizing.',
      },
    ],
    bestFor: 'Founders, side projects, YouTube channels, and freelancers',
    updatedAt: 'May 2025',
  },
  {
    slug: 'remove-bg',
    name: 'Remove.bg',
    tagline: 'Erase image backgrounds cleanly in 5 seconds with one click.',
    description:
      'Remove.bg uses specialized foreground detection to cut out people, products, logos, and pets—handling tricky hair edges cleanly without manual Photoshop lasso work.',
    category: 'Photo',
    tags: ['Logo'],
    rating: 4.8,
    reviewCount: '9.1k',
    freeLabel: 'Free',
    websiteUrl: 'https://www.remove.bg',
    verified: true,
    trending: false,
    freePlanDetails: {
      summary:
        'Unlimited free preview cutouts at standard web resolution (up to ~0.25 MP) plus 1 free full-HD credit upon creating an account.',
      limits: [
        'Unlimited standard-resolution transparent PNG downloads',
        'No account required for instant browser background removal',
        '1 complimentary full-resolution HD credit on signup',
        'Quick in-browser background color and blur replacements',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Remarkably clean edge detection around hair, fur, and transparent items',
      'Fastest workflow—drop an image and download in under 5 seconds',
      'Zero signup needed for quick web-size cutouts',
      'Handy plugins for Figma, Photoshop, and mobile',
    ],
    cons: [
      'Free downloads are resized to preview resolution (~625×400px)',
      'Bulk batch processing and full HD exports cost credits',
      'Very complex cluttered backgrounds may need minor touch-ups',
    ],
    howToUse: [
      {
        title: 'Upload or drag your photo',
        detail: 'Visit remove.bg and drop any JPG or PNG file directly onto the uploader box.',
      },
      {
        title: 'Wait 3–5 seconds for processing',
        detail: 'The foreground subject is automatically isolated onto a transparent checkerboard.',
      },
      {
        title: 'Optionally add a background or shadow',
        detail: 'Use Edit to place a clean solid color, studio backdrop, or soft drop shadow.',
      },
      {
        title: 'Download PNG',
        detail: 'Click Download for the free transparent PNG ready for slides, thumbnails, or stores.',
      },
    ],
    bestFor: 'E-commerce sellers, YouTubers, designers, and everyday photo edits',
    updatedAt: 'May 2025',
  },
  {
    slug: 'perplexity',
    name: 'Perplexity',
    tagline: 'AI answer engine with live web search and verified source citations.',
    description:
      'Perplexity combines conversational AI with live search indexing to answer research questions with clickable numbered citations, helping students, writers, and developers verify facts quickly.',
    category: 'Students',
    tags: ['Writing', 'Coding'],
    rating: 4.8,
    reviewCount: '7.8k',
    freeLabel: 'Free',
    websiteUrl: 'https://www.perplexity.ai',
    verified: true,
    trending: false,
    freePlanDetails: {
      summary:
        'Unlimited standard web-grounded AI searches with inline source links, plus 5 free Pro Deep Searches every 4 hours and file uploads.',
      limits: [
        'Unlimited quick cited searches without a credit card',
        'Rolling daily allowance of multi-step Pro Searches',
        'Filter results by Web, Academic papers, Reddit, or YouTube',
        'Clean thread sharing for study groups and teams',
      ],
      creditCardRequired: false,
    },
    pros: [
      'Every claim links directly to real web sources for fast fact-checking',
      'Academic Focus mode finds peer-reviewed papers and studies',
      'Saves hours compared to scanning ten separate search result tabs',
      'Clean, ad-free reading experience with helpful follow-up suggestions',
    ],
    cons: [
      'Still important to click primary citations for critical academic work',
      'Heavy Pro Search and custom model switching require a paid tier',
      'Less creative for fiction writing compared to pure chat models',
    ],
    howToUse: [
      {
        title: 'Ask a direct research question',
        detail: 'Open perplexity.ai and enter a question just as you would ask a librarian or tutor.',
      },
      {
        title: 'Switch Focus mode if needed',
        detail: 'Use Academic for papers, Social for real user opinions, or Web for general up-to-date facts.',
      },
      {
        title: 'Verify via inline citation numbers',
        detail: 'Click any numbered source badge to inspect the original article before quoting it.',
      },
      {
        title: 'Ask follow-up comparisons',
        detail: 'Build tables, compare tools, or narrow down answers within the same search thread.',
      },
    ],
    bestFor: 'Students, researchers, journalists, and developers',
    updatedAt: 'May 2025',
  },
];
