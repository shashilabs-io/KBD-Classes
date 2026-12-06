export interface PillarProgram {
  id: string;
  slug: string;
  badge: string;
  title: string;
  ageGroup: string;
  summary: string;
  outcomes: string[];
  levels: string;
  format: string;
  accent: 'navy' | 'gold' | 'crimson';
}

export const SITE_INFO = {
  name: 'KBD Classes',
  domain: 'kbdclasses.com',
  tagline: 'Learn Today, Lead Tomorrow.',
  secondaryTaglines: ['Think Smart, Learn Better', 'Grow Bright, Achieve More'],
  youtubeUrl: 'https://www.youtube.com/@kbdclasses',
  youtubeHandle: '@kbdclasses',
  email: 'hello@kbdclasses.com',
  phoneDisplay: '+91 94716 92804',
  phoneRaw: '9471692804',
  phoneHref: 'tel:+919471692804',
  whatsappNumber: '919471692804',
};

export const PILLAR_PROGRAMS: PillarProgram[] = [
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
];

export interface VedicTrick {
  id: string;
  label: string;
  sutra: string;
  problem: string;
  answer: number;
  traditionalSteps: string[];
  vedicSteps: { title: string; detail: string; highlight: string }[];
  timeSaved: string;
}

export const VEDIC_TRICKS: VedicTrick[] = [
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
    sutra: 'Antyayordashake / Adjacent Digit Sum (× 11)',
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
        detail: 'Works for any 2-digit number (with simple carry if sum ≥ 10)',
        highlight: '693',
      },
    ],
    timeSaved: 'Solved in 1 glance (~1.5 seconds)',
  },
];

export interface YoutubeCategory {
  title: string;
  tag: string;
  description: string;
  topics: string[];
  ctaLabel: string;
}

export const YOUTUBE_TRACKS: YoutubeCategory[] = [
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
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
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
];

export interface CourseTrackRecommendation {
  title: string;
  subtitle: string;
  duration: string;
  highlights: string[];
  programKey: string;
}

export const TRACK_MATRIX: Record<string, CourseTrackRecommendation> = {
  '1-3_speed': {
    title: 'Junior Abacus + Brain Spark',
    subtitle: 'Ideal for Classes 1–3 building number confidence & finger-to-brain speed',
    duration: 'Levels 1–4 · 2 Live Classes / Week',
    highlights: ['Physical & Virtual Soroban basics', 'Visual memory & listening drills', 'Zero finger-counting habits'],
    programKey: 'Abacus Mastery',
  },
  '1-3_focus': {
    title: 'Brain Science Focus Foundation',
    subtitle: 'Designed for young learners (Classes 1–3) to boost attention span & recall',
    duration: '12-Week Module · Interactive Small Batch',
    highlights: ['Bilateral brain coordination games', 'Photographic number recall', 'Playful daily 10-min brain gym'],
    programKey: 'Brain Science',
  },
  '4-6_speed': {
    title: 'Abacus + Vedic Starter Dual Track',
    subtitle: 'Power combo for Classes 4–6 to jump ahead in arithmetic speed & accuracy',
    duration: 'Structured Level Progression · Live + Worksheets',
    highlights: ['Mental Abacus visualization (Anzan)', 'Core Vedic multiplication & squaring', 'Weekly timed speed challenges'],
    programKey: 'Abacus Mastery',
  },
  '4-6_marks': {
    title: 'Vedic Maths + School Concept Accelerator',
    subtitle: 'Built for Classes 4–6 to eliminate silly calculation errors in school tests',
    duration: '16-Week Track · CBSE / ICSE / State Aligned',
    highlights: ['Fraction, decimal & percentage speed tricks', 'Digit-sum answer verification', 'Guided weekly practice sheets'],
    programKey: 'Vedic Maths',
  },
  '7-10_speed': {
    title: 'Vedic Maths Mastery & Olympiad Speed',
    subtitle: 'High-impact mental math for Classes 7–10 facing lengthy exam papers',
    duration: '4-Tier Mastery · Live + Timed Drills',
    highlights: ['16 Vedic Sutras for algebra & geometry', 'Fast squares, cubes & roots', '2x–3x faster paper completion'],
    programKey: 'Vedic Maths',
  },
  '7-10_marks': {
    title: 'Brain Science + Board Exam Math Mastery',
    subtitle: 'Combines memory systems, Vedic speed & NCERT/case-study problem solving',
    duration: 'Full-Term Cohort · Monthly Parent Reports',
    highlights: ['Formula retention & exam stress control', 'Case-study & word-problem breakdown', 'Monthly PTM & accuracy tracking'],
    programKey: 'Brain Science',
  },
};
