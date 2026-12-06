import type { Locale } from './translations';

export interface SeoChartRow {
  sutra: string;
  formula: string;
  useCase: string;
  example: string;
}

export interface SeoGuideContent {
  eyebrow: string;
  title: string;
  introParagraphs: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  chartHeading: string;
  chartSubheading: string;
  chartHeaders: string[];
  chartRows: SeoChartRow[];
  comparisonHeading: string;
  comparisonParagraphs: string[];
  comparisonPoints: { label: string; abacus: string; vedic: string }[];
  nearMeHeading: string;
  nearMeParagraphs: string[];
}

export const SEO_GUIDE_CONTENT: Record<Locale, SeoGuideContent> = {
  en: {
    eyebrow: 'Complete Guide to the KBD Classes Tool & Methodology',
    title: 'How KBD Classes Combines Vedic Math, Abacus & Mnemonics for Faster Thinking',
    introParagraphs: [
      'KBD Classes is an interactive mathematics and cognitive skill-building platform built for school students in Classes 1 to 10. Unlike passive video portals that only ask children to watch and memorize, the KBD Classes learning system pairs live small-batch mentoring with a hands-on browser tool where students and parents can practice Soroban bead visualization and Vedic Maths side by side.',
      'By uniting Vedic Math, Abacus & Mnemonics inside one structured pathway, KBD Classes addresses the three real bottlenecks students face in school arithmetic: slow finger counting, recurring carry-over mistakes, and forgetfulness under exam pressure. Whether a student is building early number sense in Class 2 or tackling lengthy board-exam calculations in Class 9, our interactive tool lets families test the methodology before attending a single live class.',
    ],
    sections: [
      {
        heading: 'Inside the Interactive KBD Classes Math Tool',
        paragraphs: [
          'The Interactive Soroban & Vedic Speed Lab on our homepage is designed as a tactile digital companion to live instruction. In the Virtual Soroban Abacus tab, learners manipulate upper heaven beads (each worth 5) and lower earth beads (each worth 1) across five place-value rods from ones up to ten-thousands. Clicking or tapping a bead moves it smoothly toward the reckoning bar and updates the numeric readout immediately, helping children connect physical movement with mental visualization—known in Japanese Soroban training as Anzan.',
          'Switching to the Vedic Speed Visualizer tab lets students explore why vedic maths works so reliably in school exams. Instead of writing three or four stacked lines of multiplication, learners compare traditional school steps directly against single-line vedic maths tricks. A built-in quick check input then invites the student to solve a fresh problem mentally and receive instant feedback, turning abstract rules into an engaging 60-second confidence boost.',
        ],
      },
      {
        heading: 'Why Vedic Maths Tricks Improve Speed and Exam Accuracy',
        paragraphs: [
          'Many parents wonder whether vedic maths is just a collection of party shortcuts or a serious academic skill. Rooted in 16 core Sutras and 13 sub-sutras, vedic maths teaches students to see flexible number relationships—such as deficits from base 10, 100, or 1,000, digit-sum checks, and crosswise multiplication patterns. Because students work from left to right or use complement pairs, working memory stays light and calculation anxiety drops sharply.',
          'During school tests, marks are rarely lost because a student did not understand the chapter concept; they are lost to rushed arithmetic errors in multiplication, squaring, fractions, or percentages. Practicing structured vedic maths tricks alongside Mnemonics and Brain Science concentration drills gives students a second, independent way to verify answers in seconds before submitting their paper.',
        ],
      },
    ],
    chartHeading: 'Tricks Vedic Maths Chart & Essential Vedic Maths Formulas',
    chartSubheading:
      'Use this quick tricks vedic maths chart with our interactive tool to master five high-frequency vedic maths formulas used across Classes 4–10.',
    chartHeaders: ['Vedic Sutra / Trick', 'Core Formula / Rule', 'Best Used For', 'Mental Example'],
    chartRows: [
      {
        sutra: 'Ekadhikena Purvena',
        formula: 'n × (n + 1) | 25',
        useCase: 'Squaring any number ending in 5',
        example: '75² → 7×8 = 56 | 25 → 5,625',
      },
      {
        sutra: 'Nikhilam (Base 100)',
        formula: '(A − d₂) | (d₁ × d₂)',
        useCase: 'Multiplying numbers close to 100 or 1,000',
        example: '98 × 97 → (98−3) | (2×3) → 9,506',
      },
      {
        sutra: 'Adjacent Digit Sum (× 11)',
        formula: 'a | (a + b) | b',
        useCase: 'Instant 2-digit multiplication by 11',
        example: '63 × 11 → 6 | (6+3) | 3 → 693',
      },
      {
        sutra: 'Urdhva Tiryagbhyam',
        formula: '(a·c) | (a·d + b·c) | (b·d)',
        useCase: 'General 2-digit × 2-digit vertical & crosswise',
        example: '23 × 14 → 2 | (8+3) | 12 → 322',
      },
      {
        sutra: 'Beejank (Digit Sum)',
        formula: 'Sum digits until single digit (mod 9)',
        useCase: 'Checking arithmetic answers in 3 seconds',
        example: '98×97=9506 → (8×7=56→2) = (9+5+0+6→2)',
      },
    ],
    comparisonHeading: 'Vedic Maths vs Abacus: Which Should Your Child Learn First?',
    comparisonParagraphs: [
      'One of the most frequent parent questions at KBD Classes is vedic maths vs abacus—which program fits my child best right now? Although both build rapid mental arithmetic, they train slightly different cognitive pathways and shine at different grade levels. Understanding the difference helps you pick the right starting track without wasting months on the wrong format.',
      'Abacus training starts with tactile Soroban beads and gradually transitions into photographic mental imagery, making it ideal for younger learners in Classes 1 to 8 (ages 5–14) who still count on their fingers or struggle with sustained attention. Vedic Maths, by contrast, relies on algebraic and numerical pattern recognition, making it a natural powerhouse for students in Classes 4 to 10 (ages 9–16) who already know basic tables and want faster speed in multi-digit multiplication, squares, cubes, percentages, and Olympiad problem solving. When paired with Mnemonics and Brain Science memory hooks, older students retain complex school formulas effortlessly while younger learners build an unshakable arithmetic foundation.',
    ],
    comparisonPoints: [
      {
        label: 'Ideal Starting Age / Class',
        abacus: 'Ages 5–14 (Classes 1–8)',
        vedic: 'Ages 9–16 (Classes 4–10)',
      },
      {
        label: 'Primary Brain Mechanism',
        abacus: 'Visual bead imagery (Anzan) & bilateral activation',
        vedic: 'Logical pattern recognition & 16 algebraic Sutras',
      },
      {
        label: 'Best Academic Impact',
        abacus: 'Eliminates finger counting, builds listening & focus',
        vedic: 'Speeds up school exams, fractions, algebra & Olympiads',
      },
    ],
    nearMeHeading: 'Looking for Vedic Maths Classes Near Me? Why Live Interactive Batches Work Better',
    nearMeParagraphs: [
      'Parents searching online for vedic maths classes near me often end up choosing between crowded neighborhood tuition centers or static pre-recorded video apps. Local centers frequently mix beginners and advanced learners in one room and require tiring evening commutes, while pre-recorded apps give zero feedback when a child makes a bead or sutra mistake.',
      'KBD Classes bridges that gap for families across India and worldwide with small-group live online batches, structured level workbooks, monthly Parent-Teacher Growth Reports, and free reinforcement playlists on our official @kbdclasses YouTube channel. Every child gets real-time mentor attention from the comfort of home, plus unlimited access to our interactive Abacus and Vedic Maths practice tool whenever they want to sharpen speed. Book a free 45-minute live demo class today to let your child try the KBD Classes method firsthand.',
    ],
  },

  hi: {
    eyebrow: 'KBD Classes टूल और शिक्षण पद्धति की संपूर्ण मार्गदर्शिका',
    title: 'KBD Classes किस प्रकार Vedic Math, Abacus & Mnemonics को एक साथ जोड़ता है',
    introParagraphs: [
      'KBD Classes कक्षा 1 से 10 के स्कूली विद्यार्थियों के लिए बनाया गया एक आधुनिक गणित और संज्ञानात्मक कौशल मंच है। केवल रिकॉर्ड किए गए वीडियो दिखाने के बजाय, KBD Classes छोटे लाइव बैच और इस वेबसाइट के इंटरैक्टिव ऑनलाइन टूल को जोड़ता है—ताकि छात्र और अभिभावक दोनों सोरोबन अबेकस और वैदिक गणित का सीधा अभ्यास कर सकें।',
      'Vedic Math, Abacus & Mnemonics को एक व्यवस्थित कोर्स में जोड़कर KBD Classes बच्चों की तीन प्रमुख समस्याओं को दूर करता है: उँगलियों पर गिनने की आदत, परीक्षा में गणना की छोटी गलतियाँ और फ़ॉर्मूले भूलने का तनाव।',
    ],
    sections: [
      {
        heading: 'KBD Classes इंटरैक्टिव मैथ टूल की विशेषताएँ',
        paragraphs: [
          'हमारा इंटरैक्टिव सोरोबन और वैदिक स्पीड लैब लाइव क्लास का एक व्यावहारिक डिजिटल साथी है। वर्चुअल सोरोबन अबेकस में विद्यार्थी 5 स्थान-मान (इकाई से दस हज़ार) पर ऊपरी मोती (मान 5) और निचले मोती (मान 1) चलाकर तुरंत संख्या बनते हुए देख सकते हैं, जिससे मानसिक विज़ुअलाइज़ेशन (Anzan) मज़बूत होता है।',
          'वैदिक स्पीड विज़ुअलाइज़र टैब में छात्र पारंपरिक लंबे तरीक़े और 1-लाइन vedic maths tricks की सीधी तुलना कर सकते हैं और अंत में दिए गए त्वरित प्रश्न से अपनी मानसिक गति जाँच सकते हैं।',
        ],
      },
      {
        heading: 'Vedic Maths और Vedic Maths Tricks परीक्षा में क्यों कारगर हैं',
        paragraphs: [
          '16 मुख्य सूत्रों पर आधारित vedic maths संख्याओं के बीच छिपे पैटर्न—जैसे 100 से अंतर, अंकों का योग और क्रॉस गुणा—सिखाता है। इससे कठिन गुणा, वर्ग और प्रतिशत के सवाल मन में ही कुछ सेकंड में हल हो जाते हैं और स्कूल परीक्षा में समय बचता है।',
        ],
      },
    ],
    chartHeading: 'Tricks Vedic Maths Chart और प्रमुख Vedic Maths Formulas',
    chartSubheading:
      'कक्षा 4 से 10 तक सबसे अधिक उपयोग होने वाले पाँच वैदिक गणित सूत्रों की त्वरित तालिका:',
    chartHeaders: ['वैदिक सूत्र / ट्रिक', 'मुख्य नियम (Formula)', 'कहाँ उपयोगी है', 'उदाहरण'],
    chartRows: [
      {
        sutra: 'एकाधिकेन पूर्वेण',
        formula: 'n × (n + 1) | 25',
        useCase: '5 पर समाप्त होने वाली संख्या का वर्ग',
        example: '75² → 7×8 = 56 | 25 → 5,625',
      },
      {
        sutra: 'निखिलं (आधार 100)',
        formula: '(A − d₂) | (d₁ × d₂)',
        useCase: '100 या 1,000 के पास की संख्याओं का गुणा',
        example: '98 × 97 → (98−3) | (2×3) → 9,506',
      },
      {
        sutra: 'आसन्न अंक योग (× 11)',
        formula: 'a | (a + b) | b',
        useCase: 'किसी भी 2-अंकीय संख्या को 11 से गुणा',
        example: '63 × 11 → 6 | (6+3) | 3 → 693',
      },
      {
        sutra: 'ऊर्ध्वतिर्यग्भ्याम्',
        formula: '(a·c) | (a·d + b·c) | (b·d)',
        useCase: 'किसी भी 2-अंकीय संख्या का सीधा गुणा',
        example: '23 × 14 → 2 | (8+3) | 12 → 322',
      },
      {
        sutra: 'बीजांक (Digit Sum)',
        formula: 'अंकों को एक अंक आने तक जोड़ें',
        useCase: '3 सेकंड में उत्तर की जाँच करना',
        example: '98×97=9506 → (8×7→2) = (9+5+0+6→2)',
      },
    ],
    comparisonHeading: 'Vedic Maths vs Abacus: बच्चे को पहले क्या सीखना चाहिए?',
    comparisonParagraphs: [
      'अभिभावक अक्सर पूछते हैं कि vedic maths vs abacus में बच्चे के लिए बेहतर क्या है। अबेकस कक्षा 1 से 8 (आयु 5–14) के लिए उपयुक्त है जहाँ बच्चे मोतियों की कल्पना (Anzan) से उँगलियों पर गिनती छोड़ते हैं और एकाग्रता बढ़ाते हैं। वहीं वैदिक गणित कक्षा 4 से 10 (आयु 9–16) के लिए श्रेष्ठ है जहाँ छात्र सूत्रों के ज़रिए तेज़ गुणा, वर्ग, भिन्न और ओलंपियाड प्रश्न हल करते हैं। Mnemonics व ब्रेन साइंस के साथ दोनों का सही क्रम बच्चों को सर्वश्रेष्ठ परिणाम देता है।',
    ],
    comparisonPoints: [
      {
        label: 'उपयुक्त आयु / कक्षा',
        abacus: 'आयु 5–14 वर्ष (कक्षा 1–8)',
        vedic: 'आयु 9–16 वर्ष (कक्षा 4–10)',
      },
      {
        label: 'मस्तिष्क प्रशिक्षण पद्धति',
        abacus: 'विज़ुअल बीड इमेजरी और दोनों गोलार्ध सक्रियण',
        vedic: 'तार्किक पैटर्न और 16 वैदिक सूत्र',
      },
      {
        label: 'मुख्य शैक्षणिक लाभ',
        abacus: 'उँगलियों की गिनती बंद, सुनने व ध्यान की शक्ति',
        vedic: 'बोर्ड परीक्षा स्पीड, बीजगणित व ओलंपियाड',
      },
    ],
    nearMeHeading: 'Vedic Maths Classes Near Me खोज रहे हैं? ऑनलाइन लाइव बैच क्यों बेहतर हैं',
    nearMeParagraphs: [
      'जब अभिभावक vedic maths classes near me खोजते हैं, तो अक्सर भीड़-भाड़ वाले लोकल कोचिंग सेंटर या सिर्फ़ रिकॉर्डेड ऐप मिलते हैं। KBD Classes घर बैठे छोटे लाइव बैच, व्यक्तिगत मेंटर फ़ीडबैक, मासिक अभिभावक रिपोर्ट और @kbdclasses यूट्यूब चैनल के ज़रिए हर छात्र को संतुलित मार्गदर्शन देता है। आज ही 45 मिनट की फ्री डेमो क्लास बुक करें।',
    ],
  },
};
