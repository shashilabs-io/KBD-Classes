import type {
  CourseTrackRecommendation,
  FaqItem,
  PillarProgram,
  VedicTrick,
  YoutubeCategory,
} from '../data/kbdData';

export type Locale = 'en' | 'hi';

export function resolveLocale(currentLocale?: string): Locale {
  return currentLocale === 'hi' ? 'hi' : 'en';
}

export interface SiteContent {
  meta: {
    homeTitle: string;
    homeDesc: string;
    keywords: string;
    ogImageAlt: string;
    programsTitle: string;
    programsDesc: string;
    labTitle: string;
    labDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    contactTitle: string;
    contactDesc: string;
  };
  common: {
    skipLink: string;
    brandName: string;
    tagline: string;
    thinkSmart: string;
    growBright: string;
    pillarsShort: string;
    bookDemoShort: string;
    bookDemoCta: string;
    youtubeLabel: string;
    toggleMenuLabel: string;
    navAriaLabel: string;
    mobileNavAriaLabel: string;
    langSwitchLabel: string;
    otherLangLabel: string;
  };
  nav: {
    programs: string;
    lab: string;
    curriculum: string;
    about: string;
    contact: string;
  };
  footer: {
    summary: string;
    programsHeading: string;
    exploreHeading: string;
    connectHeading: string;
    subscribeLabel: string;
    websiteLabel: string;
    phoneLabel: string;
    emailLabel: string;
    rights: string;
    links: {
      brainScience: string;
      abacus: string;
      vedic: string;
      lab: string;
      finder: string;
      youtube: string;
      about: string;
      faq: string;
      demoCta: string;
    };
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    descriptionBefore: string;
    brainScience: string;
    abacus: string;
    vedicMaths: string;
    descriptionAfter: string;
    primaryCta: string;
    secondaryCta: string;
    trustAgesTitle: string;
    trustAgesSub: string;
    trustBoardsTitle: string;
    trustBoardsSub: string;
    trustYoutubeSub: string;
    cardSub: string;
    cardPillars: {
      brainTitle: string;
      brainSub: string;
      abacusTitle: string;
      abacusSub: string;
      vedicTitle: string;
      vedicSub: string;
    };
  };
  programsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreSyllabus: string;
    tryFreeDemo: string;
    items: PillarProgram[];
  };
  lab: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tablistLabel: string;
    tabAbacus: string;
    tabVedic: string;
    abacusTitle: string;
    abacusHintBefore: string;
    abacusHintTop: string;
    abacusHintBottom: string;
    currentValue: string;
    miniChallenge: string;
    showLabel: string;
    matched: string;
    tryTargets: string;
    randomBtn: string;
    resetBtn: string;
    rodLabels: string[];
    heavenAria: string;
    earthAria: string;
    vedicTitle: string;
    vedicSubtitle: string;
    vedicGroupAria: string;
    traditionalBadge: string;
    vedicBadge: string;
    quizPrompt: string;
    quizVerify: string;
    quizInitialHint: string;
    quizEmptyMsg: string;
    quizCorrectMsg: string;
    quizWrongPrefix: string;
    quizPairs: { q: string; ans: number; hint: string }[];
    tricks: VedicTrick[];
  };
  finder: {
    eyebrow: string;
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    gradeGroupAria: string;
    goalGroupAria: string;
    grades: { key: string; label: string; sub: string }[];
    goals: { key: string; label: string; desc: string }[];
    recBadge: string;
    bookTrackCta: string;
    viewSyllabus: string;
    matrix: Record<string, CourseTrackRecommendation>;
  };
  growth: {
    eyebrow: string;
    title: string;
    subtitle: string;
    advantages: { title: string; desc: string }[];
    previewLabel: string;
    previewTitle: string;
    previewBadge: string;
    metrics: { label: string; value: string; note: string }[];
    bars: { label: string; pct: string }[];
    mentorLabel: string;
    mentorNote: string;
  };
  youtube: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visitCta: string;
    tracks: YoutubeCategory[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  demo: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bullets: string[];
    studentLabel: string;
    studentPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    classLabel: string;
    classOptions: { value: string; label: string }[];
    programLabel: string;
    programOptions: { value: string; label: string }[];
    slotLabel: string;
    slotOptions: { value: string; label: string }[];
    submitBtn: string;
    footnote: string;
    errName: string;
    errPhone: string;
    successBadge: string;
    successTitle: string;
    successBtnWa: string;
    successBtnReset: string;
    summaryTemplate: string;
    waTemplate: string;
  };
  pages: {
    programs: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tableTitle: string;
      tableSubtitle: string;
      headers: string[];
      rows: { track: string; classes: string; focus: string; levels: string; weekly: string }[];
    };
    lab: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    about: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      descriptionBefore: string;
      descriptionAfter: string;
      card1Title: string;
      card1Desc: string;
      card2Title: string;
      card2Desc: string;
      logoCaption: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      callTitle: string;
      callNote: string;
      emailTitle: string;
      emailNote: string;
      youtubeTitle: string;
      youtubeNote: string;
      whatsappCta: string;
    };
  };
}

export const TRANSLATIONS: Record<Locale, SiteContent> = {
  en: {
    meta: {
      homeTitle: 'KBD Classes — Vedic Math, Abacus & Mnemonics | Vedic Maths Classes & Interactive Tool',
      homeDesc:
        'Master vedic maths, vedic maths tricks, and Abacus with KBD Classes. Try our interactive tool, explore our tricks vedic maths chart & formulas, compare vedic maths vs abacus, and book a free live demo.',
      keywords:
        'KBD Classes, vedic maths, vedic maths tricks, vedic maths classes near me, tricks vedic maths chart, Vedic Math Abacus & Mnemonics, vedic maths formulas, vedic maths vs abacus',
      ogImageAlt: 'KBD Classes official emblem — Learn Today, Lead Tomorrow. Brain Science, Abacus, Vedic Maths',
      programsTitle: 'Vedic Math, Abacus & Mnemonics Syllabus — KBD Classes',
      programsDesc:
        'Compare Brain Science, Abacus (Levels 1–8), and Vedic Maths formulas & classes at KBD Classes for Classes 1–10. Book a free live demo class online.',
      labTitle: 'Interactive Abacus & Vedic Maths Tricks Tool — KBD Classes',
      labDesc:
        'Practice on the KBD Classes virtual Soroban Abacus and step-by-step Vedic Maths tricks tool. Compare traditional steps vs. vedic maths formulas live.',
      aboutTitle: 'About KBD Classes — Vedic Math, Abacus & Mnemonics Experts',
      aboutDesc:
        'Learn how KBD Classes helps students master vedic maths, abacus, and brain science mnemonics with live small-group batches and @kbdclasses video lessons.',
      contactTitle: 'Book Free Demo | Vedic Maths Classes Near Me (Live Online) — KBD Classes',
      contactDesc:
        'Searching for vedic maths classes near me? Book a free 45-minute live KBD Classes demo for Brain Science, Abacus, and Vedic Maths.',
    },
    common: {
      skipLink: 'Skip to main content',
      brandName: 'KBD Classes',
      tagline: 'Learn Today, Lead Tomorrow.',
      thinkSmart: 'Think Smart, Learn Better',
      growBright: 'Grow Bright, Achieve More',
      pillarsShort: 'Brain Science · Abacus · Vedic Maths',
      bookDemoShort: 'Book Free Demo',
      bookDemoCta: 'Book a Free Demo Class',
      youtubeLabel: 'YouTube',
      toggleMenuLabel: 'Toggle navigation menu',
      navAriaLabel: 'Primary Navigation',
      mobileNavAriaLabel: 'Mobile Navigation',
      langSwitchLabel: 'Switch language',
      otherLangLabel: 'हिंदी',
    },
    nav: {
      programs: 'Programs',
      lab: 'Math Lab',
      curriculum: 'Curriculum',
      about: 'About',
      contact: 'Contact',
    },
    footer: {
      summary:
        'Helping school students (Classes 1–10) unlock faster calculation, photographic recall, and fearless problem solving through Brain Science, Abacus, and Vedic Maths.',
      programsHeading: 'Core Programs',
      exploreHeading: 'Explore',
      connectHeading: 'Connect',
      subscribeLabel: 'Subscribe',
      websiteLabel: 'Website',
      phoneLabel: 'Phone / WhatsApp',
      emailLabel: 'Email',
      rights: 'All rights reserved.',
      links: {
        brainScience: 'Brain Science & Memory',
        abacus: 'Abacus Mastery (Levels 1–8)',
        vedic: 'Vedic Maths & Sutras',
        lab: 'Interactive Abacus & Vedic Lab',
        finder: '3-Step Course Finder',
        youtube: 'YouTube Learning Hub',
        about: 'About KBD Methodology',
        faq: 'Parent FAQs',
        demoCta: 'Book a Free Live Demo →',
      },
    },
    hero: {
      badge: 'Think Smart, Learn Better · Classes 1–10',
      titleStart: 'Build Rapid Mental Math & Sharp Focus—',
      titleHighlight: 'Without Finger Counting',
      descriptionBefore: 'blends',
      brainScience: 'Brain Science',
      abacus: 'Abacus',
      vedicMaths: 'Vedic Maths',
      descriptionAfter:
        'to help school students calculate faster, retain concepts effortlessly, and love mathematics.',
      primaryCta: 'Book a Free Live Demo',
      secondaryCta: 'Try Interactive Abacus & Vedic Lab',
      trustAgesTitle: 'Ages 5–16',
      trustAgesSub: 'Structured Class 1–10 Tracks',
      trustBoardsTitle: 'CBSE · ICSE · State',
      trustBoardsSub: 'Aligned to School Speed Needs',
      trustYoutubeSub: 'Free Video Lessons & Tricks',
      cardSub: 'Grow Bright, Achieve More · Whole-Brain Math Training',
      cardPillars: {
        brainTitle: 'Brain Science',
        brainSub: 'Memory & Focus',
        abacusTitle: 'Abacus',
        abacusSub: 'Visual Speed',
        vedicTitle: 'Vedic Maths',
        vedicSub: '1-Line Sutras',
      },
    },
    programsSection: {
      eyebrow: 'Three Pillars of Cognitive Excellence',
      title: 'Brain Science · Abacus · Vedic Maths',
      subtitle:
        'Each program strengthens a distinct cognitive gear—together they turn hesitant learners into confident, fast thinkers.',
      exploreSyllabus: 'Explore Syllabus →',
      tryFreeDemo: 'Try Free Demo',
      items: [
        {
          id: 'brain-science',
          slug: 'brain-science',
          badge: 'Cognitive Foundation',
          title: 'Brain Science',
          ageGroup: 'Classes 1–10 (Ages 6–16)',
          summary:
            'Whole-brain stimulation combining visualization drills, memory hooks, and attention exercises so students focus longer and absorb concepts faster.',
          outcomes: [
            'Strengthens working memory and photographic recall',
            'Builds sustained concentration for school & competitive exams',
            'Removes fear of numbers through multisensory pattern games',
          ],
          levels: '3 Progressive Modules (Foundation → Focus → Peak Recall)',
          format: 'Live Interactive Batches · 2 Sessions / Week',
          accent: 'navy',
        },
        {
          id: 'abacus',
          slug: 'abacus',
          badge: 'Visual Mental Math',
          title: 'Abacus Mastery',
          ageGroup: 'Classes 1–8 (Ages 5–14)',
          summary:
            'Structured Soroban training that transitions students from physical bead manipulation to rapid mental visualization (Anzan) for multi-digit arithmetic.',
          outcomes: [
            'Activates both left (logical) & right (visual) brain hemispheres',
            'Accurate mental addition, subtraction, multiplication & division',
            'Builds listening speed through flash-number and dictation drills',
          ],
          levels: '8 Structured Levels + Certification Assessments',
          format: 'Live Small-Group Batches + Practice Sheets',
          accent: 'gold',
        },
        {
          id: 'vedic-maths',
          slug: 'vedic-maths',
          badge: 'High-Speed Sutras',
          title: 'Vedic Maths',
          ageGroup: 'Classes 4–10 (Ages 9–16)',
          summary:
            'Ancient Indian mental math sutras simplified for modern CBSE, ICSE, and Olympiad learners—turning lengthy multi-step problems into single-line solutions.',
          outcomes: [
            'Master 16 core Sutras for squares, cubes, roots & percentages',
            'Cross-verify school exam answers in seconds to prevent silly mistakes',
            'Accelerates algebra, ratios, and Olympiad quantitative speed',
          ],
          levels: '4 Tiers (Starter → Intermediate → Advanced → Olympiad)',
          format: 'Live Concept Sessions + Timed Speed Drills',
          accent: 'crimson',
        },
      ],
    },
    lab: {
      eyebrow: 'Interactive Experience · Try Before Your Demo',
      title: 'Experience Abacus & Vedic Maths Live',
      subtitle:
        'Don’t just read about faster calculation—click the beads on our virtual Soroban or compare a 1-line Vedic Sutra against traditional steps.',
      tablistLabel: 'Interactive math lab modes',
      tabAbacus: '1. Virtual Soroban Abacus',
      tabVedic: '2. Vedic Speed Visualizer',
      abacusTitle: 'Interactive 5-Rod Soroban Abacus',
      abacusHintBefore: 'Click beads toward the center gold bar to count:',
      abacusHintTop: 'Top bead = 5',
      abacusHintBottom: 'bottom bead = 1',
      currentValue: 'Current Value',
      miniChallenge: 'Mini Challenge',
      showLabel: 'Show',
      matched: 'Matched!',
      tryTargets: 'Try Targets:',
      randomBtn: 'Random Number',
      resetBtn: 'Reset to 0',
      rodLabels: ['10,000s', '1,000s', '100s', '10s', '1s'],
      heavenAria: 'heaven bead (worth 5)',
      earthAria: 'earth bead',
      vedicTitle: 'Traditional Steps vs. Vedic Sutra',
      vedicSubtitle: 'Select a problem to see how Vedic Maths eliminates long carry-over multiplication.',
      vedicGroupAria: 'Select Vedic Maths problem',
      traditionalBadge: 'Traditional School Steps',
      vedicBadge: 'KBD Vedic Sutra',
      quizPrompt: 'Quick Check: Solve',
      quizVerify: 'Verify Answer',
      quizInitialHint: 'Hint: 99 (−1) and 96 (−4) → 95 and 04!',
      quizEmptyMsg: 'Enter your mental answer for',
      quizCorrectMsg: 'Correct! Try the next one!',
      quizWrongPrefix: 'Not quite — Hint:',
      quizPairs: [
        { q: '99 × 96', ans: 9504, hint: '99 (−1) and 96 (−4) → 95 and 04!' },
        { q: '85 × 85', ans: 7225, hint: '8 × 9 = 72, append 25 → 7225!' },
        { q: '45 × 11', ans: 495, hint: '4 _ 5 with (4 + 5) in the middle → 495!' },
      ],
      tricks: [
        {
          id: 'base-100',
          label: '98 × 97',
          sutra: 'Nikhilam Navatashcaramam Dashatah (Base 100)',
          problem: '98 × 97',
          answer: 9506,
          traditionalSteps: [
            'Multiply 98 × 7 = 686 (carry 5, write 686)',
            'Multiply 98 × 90 = 8820 (shift one place left)',
            'Add 686 + 8820 carefully without carry errors = 9,506',
          ],
          vedicSteps: [
            {
              title: '1. Find deficits from 100',
              detail: '98 is 2 below 100 (−2); 97 is 3 below 100 (−3)',
              highlight: '−2 and −3',
            },
            {
              title: '2. Cross-subtract for left part',
              detail: '98 − 3 = 95 (or 97 − 2 = 95)',
              highlight: '95__',
            },
            {
              title: '3. Multiply deficits for right part',
              detail: '(−2) × (−3) = 06 (two digits for base 100)',
              highlight: '9506',
            },
          ],
          timeSaved: 'Solved mentally in ~4 seconds vs. 25 seconds on paper',
        },
        {
          id: 'square-5',
          label: '75²',
          sutra: 'Ekadhikena Purvena (Squares Ending in 5)',
          problem: '75 × 75',
          answer: 5625,
          traditionalSteps: [
            'Multiply 75 × 5 = 375',
            'Multiply 75 × 70 = 5250',
            'Add 375 + 5250 = 5,625',
          ],
          vedicSteps: [
            {
              title: '1. Take the tens digit & add 1',
              detail: 'Tens digit is 7; next consecutive number is 8',
              highlight: '7 × (7 + 1)',
            },
            {
              title: '2. Multiply for the left digits',
              detail: '7 × 8 = 56',
              highlight: '56__',
            },
            {
              title: '3. Always append 25',
              detail: '5 × 5 = 25 placed at the end',
              highlight: '5625',
            },
          ],
          timeSaved: 'Solved mentally in ~2 seconds vs. 20 seconds on paper',
        },
        {
          id: 'multiply-11',
          label: '63 × 11',
          sutra: 'Adjacent Digit Sum (Multiply by 11)',
          problem: '63 × 11',
          answer: 693,
          traditionalSteps: [
            'Write 63 × 1 = 63',
            'Write 63 × 10 = 630',
            'Add 63 + 630 = 693',
          ],
          vedicSteps: [
            {
              title: '1. Keep outer digits apart',
              detail: 'First digit 6 on left, last digit 3 on right',
              highlight: '6 _ 3',
            },
            {
              title: '2. Add the two digits together',
              detail: '6 + 3 = 9 goes right in the middle',
              highlight: '693',
            },
            {
              title: '3. Instant check!',
              detail: 'Works for any 2-digit number (with carry if sum ≥ 10)',
              highlight: '693',
            },
          ],
          timeSaved: 'Solved in 1 glance (~1.5 seconds)',
        },
      ],
    },
    finder: {
      eyebrow: 'Personalized Learning Path',
      title: 'Find Your Child’s Ideal KBD Track in 15 Seconds',
      subtitle:
        'Select your child’s school grade and primary goal—we’ll recommend the exact Brain Science, Abacus, or Vedic Maths pathway.',
      step1: 'Step 1 · Select Student Class',
      step2: 'Step 2 · Choose Primary Goal',
      gradeGroupAria: 'Select student class',
      goalGroupAria: 'Select learning goal',
      grades: [
        { key: '1-3', label: 'Class 1–3', sub: 'Ages 5–8' },
        { key: '4-6', label: 'Class 4–6', sub: 'Ages 9–11' },
        { key: '7-10', label: 'Class 7–10', sub: 'Ages 12–16' },
      ],
      goals: [
        { key: 'speed', label: 'Speed & Mental Accuracy', desc: 'Beat finger counting & slow math' },
        { key: 'marks', label: 'Focus, Memory & School Marks', desc: 'Stronger concentration & boards' },
      ],
      recBadge: 'Recommended KBD Track',
      bookTrackCta: 'Book Free Demo for This Track',
      viewSyllabus: 'View Full Syllabus',
      matrix: {
        '1-3_speed': {
          title: 'Junior Abacus + Brain Spark',
          subtitle: 'Ideal for Classes 1–3 building number confidence & finger-to-brain speed',
          duration: 'Levels 1–4 · 2 Live Classes / Week',
          highlights: [
            'Physical & Virtual Soroban basics',
            'Visual memory & listening drills',
            'Zero finger-counting habits',
          ],
          programKey: 'Abacus Mastery',
        },
        '1-3_focus': {
          title: 'Brain Science Focus Foundation',
          subtitle: 'Designed for young learners (Classes 1–3) to boost attention span & recall',
          duration: '12-Week Module · Interactive Small Batch',
          highlights: [
            'Bilateral brain coordination games',
            'Photographic number recall',
            'Playful daily 10-min brain gym',
          ],
          programKey: 'Brain Science',
        },
        '4-6_speed': {
          title: 'Abacus + Vedic Starter Dual Track',
          subtitle: 'Power combo for Classes 4–6 to jump ahead in arithmetic speed & accuracy',
          duration: 'Structured Level Progression · Live + Worksheets',
          highlights: [
            'Mental Abacus visualization (Anzan)',
            'Core Vedic multiplication & squaring',
            'Weekly timed speed challenges',
          ],
          programKey: 'Abacus Mastery',
        },
        '4-6_marks': {
          title: 'Vedic Maths + School Concept Accelerator',
          subtitle: 'Built for Classes 4–6 to eliminate silly calculation errors in school tests',
          duration: '16-Week Track · CBSE / ICSE / State Aligned',
          highlights: [
            'Fraction, decimal & percentage speed tricks',
            'Digit-sum answer verification',
            'Guided weekly practice sheets',
          ],
          programKey: 'Vedic Maths',
        },
        '7-10_speed': {
          title: 'Vedic Maths Mastery & Olympiad Speed',
          subtitle: 'High-impact mental math for Classes 7–10 facing lengthy exam papers',
          duration: '4-Tier Mastery · Live + Timed Drills',
          highlights: [
            '16 Vedic Sutras for algebra & geometry',
            'Fast squares, cubes & roots',
            '2x–3x faster paper completion',
          ],
          programKey: 'Vedic Maths',
        },
        '7-10_marks': {
          title: 'Brain Science + Board Exam Math Mastery',
          subtitle: 'Combines memory systems, Vedic speed & NCERT/case-study problem solving',
          duration: 'Full-Term Cohort · Monthly Parent Reports',
          highlights: [
            'Formula retention & exam stress control',
            'Case-study & word-problem breakdown',
            'Monthly PTM & accuracy tracking',
          ],
          programKey: 'Brain Science',
        },
      },
    },
    growth: {
      eyebrow: 'Transparent Parent Tracking',
      title: 'See Measurable Cognitive & Speed Growth Every Month',
      subtitle:
        'Instead of vague “doing well” updates, KBD Classes gives parents clear visibility into how fast and accurately their child solves problems—building genuine confidence before school exams.',
      advantages: [
        {
          title: 'Small-Batch Live Attention',
          desc: 'Every student gets direct mentor feedback on finger movements, visualization, and mental step shortcuts.',
        },
        {
          title: '15-Minute Daily Brain Gym',
          desc: 'Short, enjoyable daily practice worksheets replace boring 2-hour rote drills—keeping kids consistent without burnout.',
        },
        {
          title: 'Monthly Parent Growth Reports & PTMs',
          desc: 'Track real improvement across calculation speed, accuracy, memory recall, and school exam readiness every month.',
        },
      ],
      previewLabel: 'Sample Parent Report Preview',
      previewTitle: 'Monthly Cognitive & Math Snapshot',
      previewBadge: 'Abacus + Vedic Track',
      metrics: [
        { label: 'Mental Speed', value: '2.4×', note: 'Faster vs. Week 1' },
        { label: 'Accuracy Rate', value: '94%', note: '20-Sum Timed Set' },
        { label: 'Focus Span', value: '35 min', note: 'Unbroken Attention' },
      ],
      bars: [
        { label: 'Mental Visualization (Anzan)', pct: '88%' },
        { label: 'Vedic Multiplication & Verification', pct: '92%' },
      ],
      mentorLabel: 'Mentor PTM Note (Illustration):',
      mentorNote:
        '“Comfortable solving 2-digit mental additions without finger counting. Next milestone: Base-100 Vedic multiplication drills.”',
    },
    youtube: {
      eyebrow: 'Official YouTube Channel',
      title: 'Watch Free Lessons Before You Join',
      subtitle:
        'Explore our teaching style directly on YouTube—from Abacus bead rules and Vedic table shortcuts to CBSE/NCERT Class 8–10 case-study problem solving.',
      visitCta: 'Visit @kbdclasses on YouTube',
      tracks: [
        {
          title: 'Abacus & Finger Gym Tutorials',
          tag: 'Ages 5–14',
          description:
            'Step-by-step Soroban bead movement lessons, small-friend & big-friend rules, and rapid oral dictation practice.',
          topics: ['Bead Value Mastery', 'Mental Visualization (Anzan)', 'Speed Dictation Drills'],
          ctaLabel: 'Watch Abacus Lessons',
        },
        {
          title: 'Vedic Maths & Table Shortcuts',
          tag: 'Speed Calculation',
          description:
            'Crisp, practical mental math shortcuts for faster multiplication, squares, and effortless number table recall.',
          topics: ['Fast Multiplication Sutras', 'Table Tricks Without Rote Learning', 'Instant Cross-Checking'],
          ctaLabel: 'Explore Vedic Tricks',
        },
        {
          title: 'CBSE / NCERT Maths Case Studies',
          tag: 'Classes 8–10',
          description:
            'Concept clarity and exam-ready walkthroughs for school mathematics, real numbers, case-study questions, and problem-solving.',
          topics: ['NCERT Concept Breakdown', 'Case-Study Problem Solving', 'Board Exam Speed Accuracy'],
          ctaLabel: 'View School Maths Playlists',
        },
      ],
    },
    faq: {
      eyebrow: 'Parent Questions Answered',
      title: 'Frequently Asked Questions',
      subtitle:
        'Everything parents ask before starting Brain Science, Abacus, or Vedic Maths with KBD Classes.',
      items: [
        {
          question: 'What age group or school classes are KBD Classes programs designed for?',
          answer:
            'Our programs serve school students from Class 1 to Class 10 (roughly ages 5 to 16). Abacus is ideal for ages 5–14, Vedic Maths is best for ages 9–16 (Classes 4–10), and Brain Science focus/memory modules adapt to every grade.',
        },
        {
          question: 'How is KBD Classes different from regular school tuition platforms?',
          answer:
            'Regular tuitions focus only on finishing chapter homework. KBD Classes upgrades how a student’s brain processes numbers—combining Brain Science concentration drills, Abacus visualization, and Vedic Maths shortcuts so school math becomes naturally faster and less stressful.',
        },
        {
          question: 'What happens during the Free Demo Class?',
          answer:
            'In the 45-minute live demo, your child experiences an interactive Brain Science warm-up, tries live Abacus or Vedic Maths speed tricks, and receives a quick baseline observation on calculation speed, accuracy, and recommended learning track.',
        },
        {
          question: 'Do students need to buy a physical Abacus kit before joining?',
          answer:
            'No prior kit is required for the free demo—you can even explore our Interactive Virtual Abacus right here on kbdclasses.com. Once enrolled in the Abacus track, we guide parents on the exact Soroban kit and level workbooks.',
        },
        {
          question: 'How do parents track progress over time?',
          answer:
            'Every month, parents receive a structured Growth Snapshot covering mental calculation speed, accuracy percentage, concentration milestones, and regular Parent-Teacher check-ins alongside practice sheets.',
        },
        {
          question: 'Can my child learn alongside CBSE, ICSE, or State Board school studies?',
          answer:
            'Yes. Classes run in flexible after-school and weekend batches with short daily 15-minute brain-gym drills so it complements CBSE, ICSE, and State Board syllabi without overloading homework.',
        },
      ],
    },
    demo: {
      eyebrow: 'Free 45-Minute Live Assessment',
      title: 'Book Your Child’s Free Demo Class',
      subtitle:
        'Experience KBD Classes firsthand—interactive Brain Science warm-ups, live Abacus or Vedic Maths speed tricks, and a tailored level recommendation for your child.',
      bullets: [
        'No physical Abacus kit required for the trial session',
        'Tailored for CBSE, ICSE & State Board students (Classes 1–10)',
        'Flexible after-school & weekend batch timings',
      ],
      studentLabel: 'Student Name',
      studentPlaceholder: 'Aarav Sharma…',
      phoneLabel: 'Parent WhatsApp / Phone',
      phonePlaceholder: '+91 98765 43210…',
      classLabel: 'Student Class',
      classOptions: Array.from({ length: 10 }, (_, idx) => ({
        value: `Class ${idx + 1}`,
        label: `Class ${idx + 1}`,
      })),
      programLabel: 'Program Interest',
      programOptions: [
        { value: 'All-in-One Combo', label: 'All-in-One (Brain + Abacus + Vedic)' },
        { value: 'Brain Science', label: 'Brain Science' },
        { value: 'Abacus Mastery', label: 'Abacus Mastery' },
        { value: 'Vedic Maths', label: 'Vedic Maths' },
      ],
      slotLabel: 'Preferred Slot',
      slotOptions: [
        { value: 'Weekday Evening (4 PM – 7 PM)', label: 'Weekday Evening (4–7 PM)' },
        { value: 'Weekend Morning (10 AM – 1 PM)', label: 'Weekend Morning (10 AM–1 PM)' },
        { value: 'Weekend Evening (4 PM – 7 PM)', label: 'Weekend Evening (4–7 PM)' },
      ],
      submitBtn: 'Reserve Free Demo Seat',
      footnote: '100% free trial · No credit card needed',
      errName: 'Please enter the student’s name (at least 2 characters).',
      errPhone: 'Please enter a valid 10-digit parent phone or WhatsApp number.',
      successBadge: 'Demo Request Ready',
      successTitle: 'Thank You! Your Demo Details Are Prepared.',
      successBtnWa: 'Send on WhatsApp Now',
      successBtnReset: 'Book Another Student',
      summaryTemplate:
        'Student: {name} ({cls}) · Track: {prog} · Slot: {slot}. Click below to confirm directly with our counselor or submit another inquiry.',
      waTemplate:
        'Hello KBD Classes! I want to book a Free Demo Class for {name} ({cls}) in {prog}. Preferred slot: {slot}. Parent contact: {phone}',
    },
    pages: {
      programs: {
        eyebrow: 'Structured Curriculum · Classes 1–10',
        title: 'Curriculum Built Around How Young Brains Actually Learn',
        subtitle:
          'Compare our three core disciplines—or combine them into a tailored pathway matched to your child’s age and school goals.',
        tableTitle: 'Program Comparison at a Glance',
        tableSubtitle:
          'Choose a standalone track or combine Brain Science, Abacus, and Vedic Maths as your child advances.',
        headers: ['Program', 'Ideal Classes', 'Core Skill Outcome', 'Progression', 'Schedule'],
        rows: [
          {
            track: 'Brain Science',
            classes: 'Classes 1–10',
            focus: 'Concentration, Photographic Memory & Exam Calm',
            levels: '3 Modules (Foundation, Focus, Peak Recall)',
            weekly: '2 Live Sessions + 10-Min Daily Brain Gym',
          },
          {
            track: 'Abacus Mastery',
            classes: 'Classes 1–8',
            focus: 'Soroban Beads → Mental Anzan Visualization',
            levels: '8 Structured Levels + Assessments',
            weekly: '2 Live Sessions + Dictation & Practice Sheets',
          },
          {
            track: 'Vedic Maths',
            classes: 'Classes 4–10',
            focus: '16 Sutras for Rapid Arithmetic, Squares & Algebra',
            levels: '4 Tiers (Starter to Olympiad Speed)',
            weekly: '2 Live Sessions + Timed Speed Drills',
          },
        ],
      },
      lab: {
        eyebrow: 'Free Practice Playground',
        title: 'Interactive Soroban & Vedic Speed Lab',
        subtitle:
          'Parents and students can test bead visualization, match target numbers, and experience how Vedic Sutras turn multi-line multiplication into instant mental math.',
      },
      about: {
        eyebrow: 'Our Mission & Philosophy',
        titleLine1: 'Think Smart, Learn Better.',
        titleLine2: 'Grow Bright, Achieve More.',
        descriptionBefore: 'At',
        descriptionAfter:
          ', we believe mathematics shouldn’t feel like memorizing endless steps under exam pressure. When students train both visual imagination and logical speed—using Brain Science, Abacus, and Vedic Maths—confidence carries into every school subject.',
        card1Title: 'Why Brain Science First?',
        card1Desc:
          'Attention and working memory are the foundation of fast math. Our warm-up drills train focus before speed.',
        card2Title: 'Abacus + Vedic Continuity',
        card2Desc:
          'Young learners start visually on the Soroban and smoothly graduate to high-speed Vedic Sutras for higher classes.',
        logoCaption: '“Learn Today, Lead Tomorrow.”',
      },
      contact: {
        eyebrow: 'Admissions & Counseling',
        title: 'Get in Touch With KBD Classes',
        subtitle:
          'Book a free 45-minute live evaluation class or reach us directly via call, WhatsApp, or email to match your child to the right batch.',
        callTitle: 'Call or WhatsApp',
        callNote: 'Speak directly with our admissions counselor',
        emailTitle: 'Email Us',
        emailNote: 'For batch schedules, school tie-ups & inquiries',
        youtubeTitle: 'Official YouTube Channel',
        youtubeNote: 'Watch free Abacus & Vedic Maths lessons',
        whatsappCta: 'Message on WhatsApp →',
      },
    },
  },

  hi: {
    meta: {
      homeTitle: 'KBD Classes — Vedic Math, Abacus & Mnemonics | वैदिक गणित व अबेकस ऑनलाइन क्लास',
      homeDesc:
        'KBD Classes में कक्षा 1–10 के छात्रों के लिए लाइव ब्रेन साइंस, अबेकस और वैदिक गणित (Vedic Maths) क्लास। इंटरैक्टिव अबेकस टूल और वैदिक गणित ट्रिक्स चार्ट मुफ़्त आज़माएँ।',
      keywords:
        'KBD Classes, vedic maths, vedic maths tricks, vedic maths classes near me, tricks vedic maths chart, Vedic Math Abacus & Mnemonics, vedic maths formulas, vedic maths vs abacus',
      ogImageAlt: 'KBD Classes आधिकारिक प्रतीक — आज सीखें, कल नेतृत्व करें। ब्रेन साइंस, अबेकस, वैदिक गणित',
      programsTitle: 'कोर्स और सिलेबस — KBD Classes | Vedic Math, Abacus & Mnemonics',
      programsDesc:
        'कक्षा 1 से 10 के छात्रों के लिए KBD Classes के ब्रेन साइंस, अबेकस (लेवल 1–8) और वैदिक गणित सूत्र व कोर्स देखें।',
      labTitle: 'इंटरैक्टिव अबेकस और वैदिक गणित ट्रिक्स टूल — KBD Classes',
      labDesc:
        'KBD Classes की ऑनलाइन लैब में 5-रॉड सोरोबन अबेकस और वैदिक गणित के आसान सूत्र व ट्रिक्स खुद आज़माएँ।',
      aboutTitle: 'KBD Classes के बारे में — आज सीखें, कल नेतृत्व करें।',
      aboutDesc:
        'जानें कैसे KBD Classes ब्रेन साइंस, अबेकस और वैदिक गणित से बच्चों की सोचने व सीखने की क्षमता को मज़बूत बनाता है।',
      contactTitle: 'संपर्क और फ्री डेमो बुक करें — KBD Classes',
      contactDesc:
        'अपने बच्चे के लिए 45 मिनट की फ्री लाइव ब्रेन साइंस, अबेकस या वैदिक गणित डेमो क्लास बुक करें।',
    },
    common: {
      skipLink: 'मुख्य सामग्री पर जाएँ',
      brandName: 'KBD Classes',
      tagline: 'आज सीखें, कल नेतृत्व करें।',
      thinkSmart: 'स्मार्ट सोचें, बेहतर सीखें',
      growBright: 'उज्ज्वल बनें, अधिक हासिल करें',
      pillarsShort: 'ब्रेन साइंस · अबेकस · वैदिक गणित',
      bookDemoShort: 'फ्री डेमो बुक करें',
      bookDemoCta: 'फ्री डेमो क्लास बुक करें',
      youtubeLabel: 'यूट्यूब',
      toggleMenuLabel: 'नेविगेशन मेनू खोलें या बंद करें',
      navAriaLabel: 'मुख्य नेविगेशन',
      mobileNavAriaLabel: 'मोबाइल नेविगेशन',
      langSwitchLabel: 'भाषा बदलें',
      otherLangLabel: 'English',
    },
    nav: {
      programs: 'कोर्स',
      lab: 'मैथ लैब',
      curriculum: 'सिलेबस',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
    },
    footer: {
      summary:
        'कक्षा 1 से 10 के छात्रों को ब्रेन साइंस, अबेकस और वैदिक गणित की मदद से तेज़ गणना, बेहतर याददाश्त और बिना डर के गणित हल करने में सक्षम बनाना।',
      programsHeading: 'मुख्य प्रोग्राम',
      exploreHeading: 'अन्य पेज',
      connectHeading: 'जुड़ें',
      subscribeLabel: 'सब्सक्राइब करें',
      websiteLabel: 'वेबसाइट',
      phoneLabel: 'मोबाइल / व्हाट्सएप',
      emailLabel: 'ईमेल',
      rights: 'सर्वाधिकार सुरक्षित।',
      links: {
        brainScience: 'ब्रेन साइंस और मेमोरी',
        abacus: 'अबेकस मास्टरी (लेवल 1–8)',
        vedic: 'वैदिक गणित और सूत्र',
        lab: 'इंटरैक्टिव अबेकस व वैदिक लैब',
        finder: '3-स्टेप कोर्स फाइंडर',
        youtube: 'यूट्यूब लर्निंग हब',
        about: 'हमारी शिक्षण पद्धति',
        faq: 'अभिभावकों के सवाल (FAQ)',
        demoCta: 'फ्री लाइव डेमो बुक करें →',
      },
    },
    hero: {
      badge: 'स्मार्ट सोचें, बेहतर सीखें · कक्षा 1–10',
      titleStart: 'तेज़ मानसिक गणित और गहरी एकाग्रता—',
      titleHighlight: 'बिना उँगलियों पर गिने',
      descriptionBefore: 'में हम',
      brainScience: 'ब्रेन साइंस',
      abacus: 'अबेकस',
      vedicMaths: 'वैदिक गणित',
      descriptionAfter:
        'को एक साथ सिखाते हैं, ताकि स्कूल के बच्चे तेज़ी से हिसाब लगा सकें, कॉन्सेप्ट आसानी से याद रखें और गणित से प्यार करें।',
      primaryCta: 'फ्री लाइव डेमो बुक करें',
      secondaryCta: 'इंटरैक्टिव अबेकस व वैदिक लैब आज़माएँ',
      trustAgesTitle: 'आयु 5–16 वर्ष',
      trustAgesSub: 'कक्षा 1–10 के लिए व्यवस्थित कोर्स',
      trustBoardsTitle: 'CBSE · ICSE · राज्य बोर्ड',
      trustBoardsSub: 'स्कूल परीक्षा की गति के अनुरूप',
      trustYoutubeSub: 'मुफ़्त वीडियो लेसन और ट्रिक्स',
      cardSub: 'उज्ज्वल बनें, अधिक हासिल करें · संपूर्ण मस्तिष्क प्रशिक्षण',
      cardPillars: {
        brainTitle: 'ब्रेन साइंस',
        brainSub: 'याददाश्त व एकाग्रता',
        abacusTitle: 'अबेकस',
        abacusSub: 'विज़ुअल स्पीड',
        vedicTitle: 'वैदिक गणित',
        vedicSub: '1-लाइन सूत्र',
      },
    },
    programsSection: {
      eyebrow: 'बौद्धिक विकास के तीन स्तंभ',
      title: 'ब्रेन साइंस · अबेकस · वैदिक गणित',
      subtitle:
        'हर प्रोग्राम दिमाग़ की एक अलग क्षमता को निखारता है—तीनों मिलकर बच्चों को तेज़ और आत्मविश्वासी बनाते हैं।',
      exploreSyllabus: 'सिलेबस देखें →',
      tryFreeDemo: 'फ्री डेमो लें',
      items: [
        {
          id: 'brain-science',
          slug: 'brain-science',
          badge: 'बौद्धिक आधार',
          title: 'ब्रेन साइंस',
          ageGroup: 'कक्षा 1–10 (आयु 6–16)',
          summary:
            'विज़ुअलाइज़ेशन अभ्यास, मेमोरी तकनीक और एकाग्रता खेलों का संगम, जिससे बच्चे लंबे समय तक ध्यान लगाएँ और पाठ जल्दी समझें।',
          outcomes: [
            'वर्किंग मेमोरी और फोटोग्राफिक याददाश्त मज़बूत होती है',
            'स्कूल और प्रतियोगी परीक्षाओं के लिए गहरी एकाग्रता बनती है',
            'संख्याओं का डर खत्म होकर आत्मविश्वास बढ़ता है',
          ],
          levels: '3 चरण (फाउंडेशन → फोकस → पीक रिकॉल)',
          format: 'लाइव इंटरैक्टिव बैच · सप्ताह में 2 क्लास',
          accent: 'navy',
        },
        {
          id: 'abacus',
          slug: 'abacus',
          badge: 'विज़ुअल मेंटल मैथ',
          title: 'अबेकस मास्टरी',
          ageGroup: 'कक्षा 1–8 (आयु 5–14)',
          summary:
            'सोरोबन बीड्स से शुरू होकर मानसिक कल्पना (Anzan) तक की व्यवस्थित ट्रेनिंग—बिना पेन-पेपर के बड़े जोड़-घटाव और गुणा।',
          outcomes: [
            'दाएँ (कल्पना) और बाएँ (तर्क) दोनों मस्तिष्क सक्रिय होते हैं',
            'तेज़ व सटीक मानसिक जोड़, घटाव, गुणा और भाग',
            'फ़्लैश नंबर और डिक्टेशन ड्रिल से सुनने की गति बढ़ती है',
          ],
          levels: '8 व्यवस्थित लेवल + प्रमाणपत्र मूल्यांकन',
          format: 'छोटे लाइव बैच + प्रैक्टिस वर्कशीट्स',
          accent: 'gold',
        },
        {
          id: 'vedic-maths',
          slug: 'vedic-maths',
          badge: 'हाई-स्पीड सूत्र',
          title: 'वैदिक गणित',
          ageGroup: 'कक्षा 4–10 (आयु 9–16)',
          summary:
            'CBSE, ICSE और ओलंपियाड छात्रों के लिए प्राचीन भारतीय वैदिक सूत्र—जो लंबी गणनाओं को एक ही लाइन में हल कर देते हैं।',
          outcomes: [
            'वर्ग, घन, वर्गमूल और प्रतिशत के 16 मुख्य सूत्र सीखें',
            'परीक्षा में उत्तर की सेकंडों में क्रॉस-जाँच कर गलतियाँ रोकें',
            'बीजगणित, अनुपात और ओलंपियाड प्रश्नों में 2x–3x गति',
          ],
          levels: '4 चरण (स्टार्टर → इंटरमीडिएट → एडवांस्ड → ओलंपियाड)',
          format: 'लाइव कॉन्सेप्ट क्लास + टाइम्ड स्पीड ड्रिल्स',
          accent: 'crimson',
        },
      ],
    },
    lab: {
      eyebrow: 'इंटरैक्टिव अनुभव · डेमो से पहले आज़माएँ',
      title: 'अबेकस और वैदिक गणित का लाइव अनुभव लें',
      subtitle:
        'सिर्फ़ पढ़ें नहीं—हमारे वर्चुअल सोरोबन के मोती घुमाएँ या पारंपरिक तरीक़े से 1-लाइन वैदिक सूत्र की गति की तुलना करें।',
      tablistLabel: 'इंटरैक्टिव मैथ लैब मोड',
      tabAbacus: '1. वर्चुअल सोरोबन अबेकस',
      tabVedic: '2. वैदिक स्पीड विज़ुअलाइज़र',
      abacusTitle: 'इंटरैक्टिव 5-रॉड सोरोबन अबेकस',
      abacusHintBefore: 'गिनती के लिए मोतियों को बीच की सुनहरी पट्टी की ओर क्लिक करें:',
      abacusHintTop: 'ऊपरी मोती = 5',
      abacusHintBottom: 'निचला मोती = 1',
      currentValue: 'वर्तमान मान',
      miniChallenge: 'मिनी चैलेंज',
      showLabel: 'बनाकर दिखाएँ',
      matched: 'सही मिलान!',
      tryTargets: 'लक्ष्य चुनें:',
      randomBtn: 'नया नंबर',
      resetBtn: '0 पर रीसेट करें',
      rodLabels: ['दस हज़ार', 'हज़ार', 'सैकड़ा', 'दहाई', 'इकाई'],
      heavenAria: 'ऊपरी मोती (मान 5)',
      earthAria: 'निचला मोती',
      vedicTitle: 'पारंपरिक तरीक़ा बनाम वैदिक सूत्र',
      vedicSubtitle: 'कोई प्रश्न चुनें और देखें वैदिक गणित कैसे लंबे गुणा को आसान बनाता है।',
      vedicGroupAria: 'वैदिक गणित का प्रश्न चुनें',
      traditionalBadge: 'पारंपरिक स्कूली चरण',
      vedicBadge: 'KBD वैदिक सूत्र',
      quizPrompt: 'त्वरित जाँच: हल करें',
      quizVerify: 'उत्तर जाँचें',
      quizInitialHint: 'संकेत: 99 (−1) और 96 (−4) → 95 और 04!',
      quizEmptyMsg: 'कृपया अपना उत्तर लिखें:',
      quizCorrectMsg: 'बिल्कुल सही! अब अगला प्रश्न आज़माएँ!',
      quizWrongPrefix: 'थोड़ा चूक गए — संकेत:',
      quizPairs: [
        { q: '99 × 96', ans: 9504, hint: '99 (−1) और 96 (−4) → 95 और 04!' },
        { q: '85 × 85', ans: 7225, hint: '8 × 9 = 72, अंत में 25 लगाएँ → 7225!' },
        { q: '45 × 11', ans: 495, hint: '4 _ 5 के बीच में (4 + 5) = 9 रखें → 495!' },
      ],
      tricks: [
        {
          id: 'base-100',
          label: '98 × 97',
          sutra: 'निखिलं नवतश्चरमं दशतः (आधार 100)',
          problem: '98 × 97',
          answer: 9506,
          traditionalSteps: [
            'पहले 98 × 7 = 686 निकालें (हासिल संभालें)',
            'फिर 98 × 90 = 8820 निकालें और बाईं ओर लिखें',
            'दोनों को सावधानी से जोड़ें: 686 + 8820 = 9,506',
          ],
          vedicSteps: [
            {
              title: '1. 100 से अंतर निकालें',
              detail: '98, 100 से 2 कम है (−2); 97, 100 से 3 कम है (−3)',
              highlight: '−2 और −3',
            },
            {
              title: '2. बाएँ भाग के लिए तिरछा घटाएँ',
              detail: '98 − 3 = 95 (या 97 − 2 = 95)',
              highlight: '95__',
            },
            {
              title: '3. दाएँ भाग के लिए अंतर गुणा करें',
              detail: '(−2) × (−3) = 06 (आधार 100 के लिए दो अंक)',
              highlight: '9506',
            },
          ],
          timeSaved: 'कागज़ के ~25 सेकंड के मुकाबले मन में ~4 सेकंड में हल',
        },
        {
          id: 'square-5',
          label: '75²',
          sutra: 'एकाधिकेन पूर्वेण (5 पर समाप्त वर्ग)',
          problem: '75 × 75',
          answer: 5625,
          traditionalSteps: [
            '75 × 5 = 375 लिखें',
            '75 × 70 = 5250 लिखें',
            '375 + 5250 जोड़कर 5,625 पाएँ',
          ],
          vedicSteps: [
            {
              title: '1. दहाई के अंक में 1 जोड़कर गुणा करें',
              detail: 'दहाई का अंक 7 है; अगली संख्या 8 है',
              highlight: '7 × (7 + 1)',
            },
            {
              title: '2. बाएँ अंक लिखें',
              detail: '7 × 8 = 56',
              highlight: '56__',
            },
            {
              title: '3. अंत में हमेशा 25 जोड़ दें',
              detail: '5 × 5 = 25 सीधे अंत में रखें',
              highlight: '5625',
            },
          ],
          timeSaved: 'पेन-पेपर के ~20 सेकंड के बजाय ~2 सेकंड में हल',
        },
        {
          id: 'multiply-11',
          label: '63 × 11',
          sutra: 'आसन्न अंकों का योग (11 से गुणा)',
          problem: '63 × 11',
          answer: 693,
          traditionalSteps: [
            '63 × 1 = 63 लिखें',
            '63 × 10 = 630 लिखें',
            '63 + 630 = 693 जोड़ें',
          ],
          vedicSteps: [
            {
              title: '1. दोनों अंक किनारे रखें',
              detail: 'पहला अंक 6 बाएँ और अंतिम अंक 3 दाएँ रखें',
              highlight: '6 _ 3',
            },
            {
              title: '2. दोनों अंकों को जोड़कर बीच में रखें',
              detail: '6 + 3 = 9 सीधे बीच में आएगा',
              highlight: '693',
            },
            {
              title: '3. तुरंत जाँच पूरा!',
              detail: 'किसी भी 2-अंकीय संख्या पर लागू (योग ≥ 10 हो तो हासिल जोड़ें)',
              highlight: '693',
            },
          ],
          timeSaved: 'एक नज़र (~1.5 सेकंड) में हल',
        },
      ],
    },
    finder: {
      eyebrow: 'व्यक्तिगत लर्निंग पाथ',
      title: '15 सेकंड में अपने बच्चे के लिए सही KBD ट्रैक चुनें',
      subtitle:
        'बच्चे की कक्षा और मुख्य लक्ष्य चुनें—हम ब्रेन साइंस, अबेकस या वैदिक गणित का सही रास्ता सुझाएँगे।',
      step1: 'चरण 1 · छात्र की कक्षा चुनें',
      step2: 'चरण 2 · मुख्य लक्ष्य चुनें',
      gradeGroupAria: 'छात्र की कक्षा चुनें',
      goalGroupAria: 'सीखने का लक्ष्य चुनें',
      grades: [
        { key: '1-3', label: 'कक्षा 1–3', sub: 'आयु 5–8 वर्ष' },
        { key: '4-6', label: 'कक्षा 4–6', sub: 'आयु 9–11 वर्ष' },
        { key: '7-10', label: 'कक्षा 7–10', sub: 'आयु 12–16 वर्ष' },
      ],
      goals: [
        { key: 'speed', label: 'तेज़ गति और सटीक मानसिक गणना', desc: 'उँगलियों पर गिनती की आदत छोड़ें' },
        { key: 'marks', label: 'एकाग्रता, याददाश्त और स्कूल अंक', desc: 'बेहतर ध्यान और बोर्ड परीक्षा तैयारी' },
      ],
      recBadge: 'सुझाया गया KBD ट्रैक',
      bookTrackCta: 'इस ट्रैक के लिए फ्री डेमो बुक करें',
      viewSyllabus: 'पूरा सिलेबस देखें',
      matrix: {
        '1-3_speed': {
          title: 'जूनियर अबेकस + ब्रेन स्पार्क',
          subtitle: 'कक्षा 1–3 के लिए संख्याओं में आत्मविश्वास और तेज़ गणना की मज़बूत नींव',
          duration: 'लेवल 1–4 · सप्ताह में 2 लाइव क्लास',
          highlights: [
            'फिज़िकल और वर्चुअल सोरोबन की बुनियाद',
            'विज़ुअल मेमोरी और लिसनिंग ड्रिल्स',
            'उँगलियों पर गिनने की आदत से आज़ादी',
          ],
          programKey: 'Abacus Mastery',
        },
        '1-3_focus': {
          title: 'ब्रेन साइंस फोकस फाउंडेशन',
          subtitle: 'छोटे बच्चों (कक्षा 1–3) की एकाग्रता और याद रखने की शक्ति बढ़ाने के लिए',
          duration: '12-सप्ताह मॉड्यूल · छोटा इंटरैक्टिव बैच',
          highlights: [
            'दोनों मस्तिष्क गोलार्धों के समन्वय खेल',
            'फोटोग्राफिक नंबर रिकॉल अभ्यास',
            'रोज़ाना मज़ेदार 10-मिनट ब्रेन जिम',
          ],
          programKey: 'Brain Science',
        },
        '4-6_speed': {
          title: 'अबेकस + वैदिक स्टार्टर डुअल ट्रैक',
          subtitle: 'कक्षा 4–6 के लिए अंकगणित की गति और सटीकता में तेज़ उछाल',
          duration: 'लेवल प्रोग्रेशन · लाइव + वर्कशीट्स',
          highlights: [
            'मानसिक अबेकस विज़ुअलाइज़ेशन (Anzan)',
            'प्रमुख वैदिक गुणा व वर्ग सूत्र',
            'साप्ताहिक टाइम्ड स्पीड चैलेंज',
          ],
          programKey: 'Abacus Mastery',
        },
        '4-6_marks': {
          title: 'वैदिक गणित + स्कूल कॉन्सेप्ट एक्सेलेरेटर',
          subtitle: 'कक्षा 4–6 में स्कूल टेस्ट की छोटी गणना त्रुटियों को पूरी तरह दूर करने के लिए',
          duration: '16-सप्ताह ट्रैक · CBSE / ICSE / राज्य बोर्ड',
          highlights: [
            'भिन्न, दशमलव और प्रतिशत की तेज़ ट्रिक्स',
            'डिजिट-सम द्वारा उत्तर की तुरंत जाँच',
            'नियमित अभ्यास शीट्स व मार्गदर्शन',
          ],
          programKey: 'Vedic Maths',
        },
        '7-10_speed': {
          title: 'वैदिक गणित मास्टरी और ओलंपियाड स्पीड',
          subtitle: 'कक्षा 7–10 के लंबे प्रश्नपत्रों को समय से पहले पूरा करने के लिए',
          duration: '4-स्तरीय मास्टरी · लाइव + स्पीड ड्रिल्स',
          highlights: [
            'बीजगणित व ज्यामिति के लिए 16 वैदिक सूत्र',
            'तेज़ वर्ग, घन और वर्गमूल विधि',
            '2x–3x तेज़ पेपर हल करने की क्षमता',
          ],
          programKey: 'Vedic Maths',
        },
        '7-10_marks': {
          title: 'ब्रेन साइंस + बोर्ड परीक्षा मैथ मास्टरी',
          subtitle: 'फ़ॉर्मूला याद रखने की तकनीक, वैदिक गति और NCERT केस-स्टडी अभ्यास का संगम',
          duration: 'फुल-टर्म बैच · मासिक अभिभावक रिपोर्ट',
          highlights: [
            'फ़ॉर्मूला रिटेंशन और परीक्षा तनाव नियंत्रण',
            'केस-स्टडी व वर्ड-प्रॉब्लम का आसान विश्लेषण',
            'मासिक PTM व सटीकता ट्रैकिंग',
          ],
          programKey: 'Brain Science',
        },
      },
    },
    growth: {
      eyebrow: 'पारदर्शी प्रगति ट्रैकिंग',
      title: 'हर महीने बच्चे की गति और एकाग्रता में स्पष्ट सुधार देखें',
      subtitle:
        'सामान्य ट्यूशन की तरह अधूरी जानकारी नहीं—KBD Classes अभिभावकों को दिखाता है कि बच्चा कितनी तेज़ी और सटीकता से प्रश्न हल कर रहा है।',
      advantages: [
        {
          title: 'छोटे बैच में व्यक्तिगत ध्यान',
          desc: 'हर छात्र को बीड मूवमेंट, विज़ुअलाइज़ेशन और मानसिक शॉर्टकट्स पर शिक्षक का सीधा मार्गदर्शन मिलता है।',
        },
        {
          title: 'रोज़ाना 15-मिनट ब्रेन जिम',
          desc: 'उबाऊ रटने के बजाय छोटे, रोचक अभ्यास—जिससे बच्चे बिना बोझ के नियमित रहते हैं।',
        },
        {
          title: 'मासिक अभिभावक रिपोर्ट और PTM',
          desc: 'हर महीने गणना गति, सटीकता प्रतिशत, फोकस समय और स्कूल तैयारी की पूरी समीक्षा।',
        },
      ],
      previewLabel: 'सैंपल अभिभावक रिपोर्ट झलक',
      previewTitle: 'मासिक संज्ञानात्मक व गणित प्रगति कार्ड',
      previewBadge: 'अबेकस + वैदिक ट्रैक',
      metrics: [
        { label: 'मानसिक गति', value: '2.4×', note: 'पहले सप्ताह से तेज़' },
        { label: 'सटीकता दर', value: '94%', note: '20-प्रश्न टाइम्ड सेट' },
        { label: 'एकाग्रता अवधि', value: '35 मिनट', note: 'बिना भटकाव ध्यान' },
      ],
      bars: [
        { label: 'मानसिक विज़ुअलाइज़ेशन (Anzan)', pct: '88%' },
        { label: 'वैदिक गुणा और उत्तर जाँच', pct: '92%' },
      ],
      mentorLabel: 'मेंटर PTM टिप्पणी (उदाहरण):',
      mentorNote:
        '“बिना उँगलियों पर गिने 2-अंकीय मानसिक जोड़ आसानी से कर लेते हैं। अगला लक्ष्य: आधार-100 वैदिक गुणा अभ्यास।”',
    },
    youtube: {
      eyebrow: 'आधिकारिक यूट्यूब चैनल',
      title: 'जुड़ने से पहले हमारे मुफ़्त वीडियो लेसन देखें',
      subtitle:
        'यूट्यूब पर सीधे हमारी शिक्षण शैली देखें—अबेकस बीड नियमों और वैदिक पहाड़ा ट्रिक्स से लेकर CBSE/NCERT कक्षा 8–10 के केस-स्टडी हल तक।',
      visitCta: 'यूट्यूब पर @kbdclasses देखें',
      tracks: [
        {
          title: 'अबेकस और फ़िंगर जिम ट्यूटोरियल',
          tag: 'आयु 5–14',
          description:
            'सोरोबन बीड मूवमेंट, स्मॉल-फ्रेंड और बिग-फ्रेंड नियम तथा तेज़ मौखिक डिक्टेशन अभ्यास के आसान वीडियो।',
          topics: ['बीड वैल्यू की समझ', 'मानसिक विज़ुअलाइज़ेशन (Anzan)', 'स्पीड डिक्टेशन अभ्यास'],
          ctaLabel: 'अबेकस वीडियो देखें',
        },
        {
          title: 'वैदिक गणित और पहाड़ा शॉर्टकट्स',
          tag: 'स्पीड कैलकुलेशन',
          description:
            'बिना रटे तेज़ गुणा, वर्ग निकालने और पहाड़े याद रखने के व्यावहारिक व आसान मानसिक तरीके।',
          topics: ['तेज़ गुणा के सूत्र', 'बिना रटे पहाड़ा ट्रिक्स', 'तुरंत उत्तर जाँच विधि'],
          ctaLabel: 'वैदिक ट्रिक्स देखें',
        },
        {
          title: 'CBSE / NCERT गणित केस स्टडी',
          tag: 'कक्षा 8–10',
          description:
            'स्कूल गणित, रियल नंबर्स, केस-स्टडी प्रश्नों और बोर्ड परीक्षा की तैयारी के लिए स्पष्ट स्टेप-बाय-स्टेप समाधान।',
          topics: ['NCERT कॉन्सेप्ट स्पष्टीकरण', 'केस-स्टडी प्रश्न हल', 'बोर्ड परीक्षा स्पीड व सटीकता'],
          ctaLabel: 'स्कूल मैथ प्लेलिस्ट देखें',
        },
      ],
    },
    faq: {
      eyebrow: 'अभिभावकों के सामान्य प्रश्न',
      title: 'अक्सर पूछे जाने वाले सवाल',
      subtitle:
        'ब्रेन साइंस, अबेकस या वैदिक गणित शुरू करने से पहले अभिभावकों द्वारा पूछे जाने वाले प्रमुख प्रश्न।',
      items: [
        {
          question: 'KBD Classes के प्रोग्राम किस आयु वर्ग या कक्षा के बच्चों के लिए हैं?',
          answer:
            'हमारे प्रोग्राम कक्षा 1 से कक्षा 10 (लगभग 5 से 16 वर्ष) के छात्रों के लिए हैं। अबेकस 5–14 वर्ष, वैदिक गणित 9–16 वर्ष (कक्षा 4–10) के लिए उपयुक्त है, और ब्रेन साइंस हर कक्षा के अनुसार ढलता है।',
        },
        {
          question: 'KBD Classes सामान्य स्कूल ट्यूशन से कैसे अलग है?',
          answer:
            'सामान्य ट्यूशन केवल होमवर्क पूरा कराने पर ध्यान देती है। KBD Classes बच्चे के दिमाग़ की संख्याओं को प्रोसेस करने की क्षमता को निखारता है—ब्रेन साइंस, अबेकस और वैदिक गणित के ज़रिए।',
        },
        {
          question: 'फ्री डेमो क्लास में क्या होता है?',
          answer:
            '45 मिनट के लाइव डेमो में बच्चा इंटरैक्टिव ब्रेन साइंस वार्म-अप करता है, अबेकस या वैदिक गणित की लाइव ट्रिक सीखता है और शिक्षक बच्चे की गति व स्तर के अनुसार सही कोर्स की सलाह देते हैं।',
        },
        {
          question: 'क्या डेमो से पहले फिज़िकल अबेकस किट खरीदना ज़रूरी है?',
          answer:
            'बिल्कुल नहीं। फ्री डेमो के लिए किसी किट की आवश्यकता नहीं है—आप वेबसाइट की इंटरैक्टिव वर्चुअल अबेकस लैब भी इस्तेमाल कर सकते हैं। नामांकन के बाद किट व वर्कबुक की पूरी जानकारी दी जाती है।',
        },
        {
          question: 'अभिभावक बच्चे की प्रगति कैसे ट्रैक कर सकते हैं?',
          answer:
            'हर महीने अभिभावकों को मानसिक गणना गति, सटीकता प्रतिशत, एकाग्रता सुधार और नियमित PTM फ़ीडबैक के साथ एक प्रोग्रेस रिपोर्ट मिलती है।',
        },
        {
          question: 'क्या बच्चा CBSE, ICSE या राज्य बोर्ड की पढ़ाई के साथ इसे कर सकता है?',
          answer:
            'हाँ। हमारी कक्षाएँ स्कूल के बाद और सप्ताहांत में चलती हैं और रोज़ाना सिर्फ़ 15 मिनट का ब्रेन-जिम अभ्यास होता है, जिससे स्कूल होमवर्क पर कोई अतिरिक्त दबाव नहीं पड़ता।',
        },
      ],
    },
    demo: {
      eyebrow: 'फ्री 45-मिनट लाइव मूल्यांकन',
      title: 'अपने बच्चे की फ्री डेमो क्लास बुक करें',
      subtitle:
        'KBD Classes का प्रत्यक्ष अनुभव करें—इंटरैक्टिव ब्रेन साइंस वार्म-अप, लाइव अबेकस या वैदिक गणित ट्रिक्स और बच्चे के लिए सही लेवल सलाह।',
      bullets: [
        'ट्रायल सेशन के लिए किसी फिज़िकल अबेकस किट की ज़रूरत नहीं',
        'CBSE, ICSE और राज्य बोर्ड के छात्रों (कक्षा 1–10) के लिए उपयुक्त',
        'स्कूल के बाद और वीकेंड बैच के लचीले समय',
      ],
      studentLabel: 'छात्र का नाम',
      studentPlaceholder: 'आरव शर्मा…',
      phoneLabel: 'अभिभावक का व्हाट्सएप / फ़ोन नंबर',
      phonePlaceholder: '+91 98765 43210…',
      classLabel: 'कक्षा चुनें',
      classOptions: Array.from({ length: 10 }, (_, idx) => ({
        value: `Class ${idx + 1}`,
        label: `कक्षा ${idx + 1}`,
      })),
      programLabel: 'पसंदीदा प्रोग्राम',
      programOptions: [
        { value: 'All-in-One Combo', label: 'ऑल-इन-वन (ब्रेन साइंस + अबेकस + वैदिक)' },
        { value: 'Brain Science', label: 'ब्रेन साइंस' },
        { value: 'Abacus Mastery', label: 'अबेकस मास्टरी' },
        { value: 'Vedic Maths', label: 'वैदिक गणित' },
      ],
      slotLabel: 'पसंदीदा समय',
      slotOptions: [
        { value: 'Weekday Evening (4 PM – 7 PM)', label: 'सप्ताह के दिन शाम (4–7 PM)' },
        { value: 'Weekend Morning (10 AM – 1 PM)', label: 'वीकेंड सुबह (10 AM–1 PM)' },
        { value: 'Weekend Evening (4 PM – 7 PM)', label: 'वीकेंड शाम (4–7 PM)' },
      ],
      submitBtn: 'फ्री डेमो सीट बुक करें',
      footnote: '100% मुफ़्त ट्रायल · कोई शुल्क नहीं',
      errName: 'कृपया छात्र का नाम दर्ज करें (कम से कम 2 अक्षर)।',
      errPhone: 'कृपया अभिभावक का सही 10-अंकीय फ़ोन या व्हाट्सएप नंबर दर्ज करें।',
      successBadge: 'डेमो अनुरोध तैयार है',
      successTitle: 'धन्यवाद! आपकी डेमो जानकारी तैयार है।',
      successBtnWa: 'व्हाट्सएप पर अभी भेजें',
      successBtnReset: 'एक और छात्र जोड़ें',
      summaryTemplate:
        'छात्र: {name} ({cls}) · प्रोग्राम: {prog} · समय: {slot}। हमारे काउंसलर से पुष्टि करने के लिए नीचे क्लिक करें।',
      waTemplate:
        'नमस्ते KBD Classes! मैं {name} ({cls}) के लिए {prog} की फ्री डेमो क्लास बुक करना चाहता/चाहती हूँ। पसंदीदा समय: {slot}। संपर्क नंबर: {phone}',
    },
    pages: {
      programs: {
        eyebrow: 'व्यवस्थित पाठ्यक्रम · कक्षा 1–10',
        title: 'ऐसा सिलेबस जो बच्चों के दिमाग़ के सीखने के तरीक़े पर आधारित है',
        subtitle:
          'हमारे तीनों मुख्य प्रोग्रामों की तुलना करें—या बच्चे की आयु और स्कूल लक्ष्यों के अनुसार संयुक्त रास्ता चुनें।',
        tableTitle: 'एक नज़र में प्रोग्राम तुलना',
        tableSubtitle:
          'एक अलग ट्रैक चुनें या आगे बढ़ने पर ब्रेन साइंस, अबेकस और वैदिक गणित को साथ जोड़ें।',
        headers: ['प्रोग्राम', 'उपयुक्त कक्षाएँ', 'मुख्य कौशल परिणाम', 'प्रगति चरण', 'समय-सारणी'],
        rows: [
          {
            track: 'ब्रेन साइंस',
            classes: 'कक्षा 1–10',
            focus: 'एकाग्रता, फोटोग्राफिक मेमोरी और परीक्षा शांति',
            levels: '3 मॉड्यूल (फाउंडेशन, फोकस, पीक रिकॉल)',
            weekly: '2 लाइव क्लास + रोज़ाना 10-मिनट ब्रेन जिम',
          },
          {
            track: 'अबेकस मास्टरी',
            classes: 'कक्षा 1–8',
            focus: 'सोरोबन बीड्स → मानसिक Anzan विज़ुअलाइज़ेशन',
            levels: '8 व्यवस्थित लेवल + मूल्यांकन',
            weekly: '2 लाइव क्लास + डिक्टेशन व प्रैक्टिस शीट',
          },
          {
            track: 'वैदिक गणित',
            classes: 'कक्षा 4–10',
            focus: 'तेज़ अंकगणित, वर्ग व बीजगणित के 16 सूत्र',
            levels: '4 चरण (स्टार्टर से ओलंपियाड स्पीड)',
            weekly: '2 लाइव क्लास + टाइम्ड स्पीड ड्रिल्स',
          },
        ],
      },
      lab: {
        eyebrow: 'मुफ़्त अभ्यास प्लेग्राउंड',
        title: 'इंटरैक्टिव सोरोबन और वैदिक स्पीड लैब',
        subtitle:
          'अभिभावक और छात्र यहाँ बीड विज़ुअलाइज़ेशन आज़मा सकते हैं और देख सकते हैं कि वैदिक सूत्र लंबे गुणा को कैसे सेकंडों में बदल देते हैं।',
      },
      about: {
        eyebrow: 'हमारा मिशन और दृष्टिकोण',
        titleLine1: 'स्मार्ट सोचें, बेहतर सीखें।',
        titleLine2: 'उज्ज्वल बनें, अधिक हासिल करें।',
        descriptionBefore: '',
        descriptionAfter:
          'में हमारा मानना है कि गणित का अर्थ परीक्षा के दबाव में लंबे चरण रटना नहीं होना चाहिए। जब बच्चे ब्रेन साइंस, अबेकस और वैदिक गणित के ज़रिए कल्पना और तर्क दोनों को प्रशिक्षित करते हैं, तो हर विषय में आत्मविश्वास बढ़ता है।',
        card1Title: 'पहले ब्रेन साइंस क्यों?',
        card1Desc:
          'ध्यान और वर्किंग मेमोरी तेज़ गणित की बुनियाद हैं। हमारे वार्म-अप अभ्यास गति से पहले एकाग्रता बनाते हैं।',
        card2Title: 'अबेकस + वैदिक निरंतरता',
        card2Desc:
          'छोटे छात्र सोरोबन पर विज़ुअल शुरुआत करते हैं और बड़ी कक्षाओं में वैदिक सूत्रों की तेज़ गति अपनाते हैं।',
        logoCaption: '“आज सीखें, कल नेतृत्व करें।”',
      },
      contact: {
        eyebrow: 'प्रवेश और परामर्श',
        title: 'KBD Classes से संपर्क करें',
        subtitle:
          '45 मिनट की फ्री लाइव मूल्यांकन क्लास बुक करें या सही बैच चुनने के लिए सीधे कॉल, व्हाट्सएप या ईमेल से संपर्क करें।',
        callTitle: 'कॉल या व्हाट्सएप',
        callNote: 'हमारे एडमिशन काउंसलर से सीधे बात करें',
        emailTitle: 'ईमेल करें',
        emailNote: 'बैच टाइमिंग, स्कूल संपर्क व अन्य प्रश्नों के लिए',
        youtubeTitle: 'आधिकारिक यूट्यूब चैनल',
        youtubeNote: 'मुफ़्त अबेकस और वैदिक गणित वीडियो देखें',
        whatsappCta: 'व्हाट्सएप पर संदेश भेजें →',
      },
    },
  },
};
