import { BRAND_NAME } from "./site-config";

export type Lang = "ar" | "en";

const ar = {
  nav: {
    home: "الرئيسية",
    philosophy: "فلسفتنا",
    services: "التخصصات",
    partners: "للعيادات والمدارس",
    journey: "رحلة الأسرة",
    cta: "استشارة مجانية (30 دقيقة)",
    brand: BRAND_NAME,
  },
  hero: {
    eyebrow: "مركز تأهيل منزلي للأطفال والمراهقين",
    title: "تأهيلٌ متخصص… في المكان الذي يكون فيه طفلك على طبيعته",
    sub: "ثلاثية النمو مركز تأهيل منزلي للأطفال والمراهقين. نصل إلى بيتكم بأخصائيين معتمدين، نقيّم ونخطط ونعالج، ونحرص أن يرى طفلكم أثر كل جلسة في يومه الحقيقي.",
    primary: "احجز استشارتك المجانية (30 دقيقة)",
    secondary: "تعرّف على تخصصاتنا",
    trust: ["خصوصية تامة في منزلكم", "تقارير موحّدة مع العيادة والمدرسة", "خطة مصممة لروتين طفلك"],
    imgAlt: "يدا أخصائية توجّهان يدي طفل لبناء مكعبات خشبية في بيت هادئ",
  },
  paths: {
    kicker: "لماذا البيت؟",
    title: "لأن التقدّم الحقيقي يظهر في البيت",
    why: [
      {
        t: "بيئته الطبيعية",
        d: "طفلكم أكثر راحةً وتجاوباً في مكانه، فنرى سلوكه كما هو، ونعالج ما يحتاجه فعلاً.",
      },
      {
        t: "لا فجوة بين العيادة والبيت",
        d: "كثيراً ما يتقن الطفل المهارة في العيادة ثم تختفي في البيت. نحن حلقة الوصل التي تنقل المهارة إلى روتينه اليومي، وننسّق مع عيادته ومدرسته متى احتاج الأمر.",
      },
      {
        t: "راحة للأسرة وتحكّم أكبر",
        d: "بلا مشاوير ولا انتظار، وتحضرون الجلسة وتتعلمون كيف تتعاملون مع المواقف بأنفسكم.",
      },
    ],
    closing: "سواء كانت هذه بدايتكم أو لديكم خطة قائمة، نبدأ معكم من حيث أنتم.",
  },
  dims: {
    kicker: "فلسفتنا",
    title: "نرافق الطفل والمراهق… ونطمئن الأسرة",
    lead: "اسمنا يحمل ثلاثة أبعاد نعمل عليها معاً، لأن النمو لا يحدث في جانب واحد.",
    items: [
      { n: "01", t: "النمو المعرفي", d: "تعزيز التركيز والمهارات الإدراكية والتعلّم بثقة." },
      { n: "02", t: "النمو العاطفي", d: "بناء الأمان النفسي والمرونة والتوازن الداخلي." },
      {
        n: "03",
        t: "النمو الاجتماعي",
        d: "تنمية التواصل والاندماج الطبيعي في محيط الأسرة والمدرسة.",
      },
    ],
  },
  harmony: {
    kicker: "نموذج التكامل",
    title: "حين يصبح البيت جزءاً من العلاج",
    leftTitle: "حين يبقى العلاج خارج البيت",
    left: [
      "مهارات تُتقن في غرفة الجلسة ولا تظهر في الحياة اليومية",
      "تقارير متفرقة بين أكثر من مركز ومدرسة",
      "وقت وجهد في التنقل والانتظار",
      "أسرة تنسّق الخطط وحدها وتتساءل: هل نحن على الطريق الصحيح؟",
    ],
    rightTitle: "منظومة ثلاثية النمو",
    right: [
      "أخصائي معتمد يصل لمنزلكم ويعمل مع طفلكم في بيئته الطبيعية",
      "ملف وتقرير موحّد يمكن مشاركته مع العيادة والمدرسة",
      "تدريب عملي للوالدين لتستمر الخطة بين الجلسات",
      "مؤشرات أداء واضحة تقيس الأثر الحقيقي كل شهر",
    ],
  },
  specs: {
    kicker: "التخصصات",
    title: "ستة مسارات تخصصية في راحة منزلكم",
    lead: "فريق متعدد التخصصات للأطفال والمراهقين، بأساليب قائمة على الأدلة العلمية.",
    items: [
      {
        t: "العلاج الوظيفي (OT)",
        d: "الاستقلالية والمشاركة في تفاصيل اليوم.",
        subs: [
          "التكامل الحسي",
          "المهارات الحركية الدقيقة",
          "مهارات الحياة اليومية والعناية الذاتية",
          "مهارات ما قبل الكتابة والكتابة",
          "الإدراك والتآزر البصري الحركي",
          "التنظيم الذاتي والانتباه",
        ],
      },
      {
        t: "العلاج الطبيعي (PT)",
        d: "القوة الحركية، التوازن، والتآزر الجسدي بخطط آمنة داخل البيت.",
        subs: ["المهارات الحركية الكبرى", "التوازن والمشي", "تقوية العضلات والقوام"],
      },
      {
        t: "النطق واللغة (SLP)",
        d: "التعبير اللفظي، الفهم، والتواصل الاجتماعي في المواقف اليومية.",
        subs: ["تأخر الكلام واللغة", "اضطرابات النطق", "التواصل الاجتماعي"],
      },
      {
        t: "تحليل السلوك التطبيقي (ABA)",
        d: "بناء السلوكيات الإيجابية والمهارات التكيفية بشراكة أسرية واعية.",
        subs: ["خفض السلوكيات الصعبة", "المهارات التكيفية", "تدريب الوالدين"],
      },
      {
        t: "التدخل المبكر",
        d: "رعاية نمائية شاملة في السنوات التأسيسية الأولى.",
        subs: ["متابعة المراحل النمائية", "اللعب الهادف", "توجيه الأسرة"],
      },
      {
        t: "القسم النفسي",
        d: "مقاييس تشخيصية معتمدة وجلسات دعم نفسي للأطفال والمراهقين.",
        subs: ["تقييم ADOS", "تقييم الذكاء IQ", "جلسات الدعم النفسي"],
      },
    ],
  },
  report: {
    kicker: "التقرير الموحّد",
    title: "تقرير واحد يفهمه الجميع",
    lead: "بعد كل مرحلة نُصدر تقريراً موحّداً: أهداف قابلة للقياس، نسب تقدّم، وملاحظات مخصصة للعيادة وللمدرسة — لتبقى الأسرة وكل من يرعى الطفل على صفحة واحدة.",
    imgAlt: "أم وأخصائية تراجعان تقرير التقدّم في المنزل بينما يلعب الطفل",
    points: ["أهداف ومؤشرات أداء (KPIs)", "منحنى تقدّم شهري", "ملاحظات للعيادة والمدرسة"],
  },
  partners: {
    kicker: "الإحالات والتعاون",
    title: "للعيادات والمدارس",
    body: "حين تحيلون إلينا طفلاً، نواصل العمل على أهدافه في بيته، ونرسل لكم تقارير دورية تُظهر تقدّمه بوضوح. تعاونٌ منظّم يخدم الطفل أولاً، دون أي عبء على فريقكم.",
    points: [
      { t: "إحالة سلسة", d: "قناة واحدة للإحالة واستلام الحالة خلال أيام." },
      { t: "تقارير دورية", d: "تقرير موحّد بالأهداف والتقدّم يعود لملف الطفل." },
      { t: "لا عبء تشغيلي", d: "نتولى الجدولة والزيارات والتواصل مع الأسرة." },
    ],
    cta: "راسلنا بالبريد الإلكتروني",
    subject: "طلب تعاون من عيادة أو مدرسة",
    form: {
      title: "نموذج تواصل الشركاء",
      organization: "اسم العيادة أو المدرسة",
      contactName: "اسم مسؤول التواصل",
      email: "البريد الإلكتروني",
      message: "كيف يمكننا التعاون؟",
      submit: "فتح البريد لإرسال الطلب",
      privacyNote:
        "سيُفتح تطبيق البريد لديك لإرسال الرسالة. لا ترفق بيانات الأطفال أو التقارير الطبية.",
    },
    testNotice: "عنوان تجريبي فقط. يُرجى عدم إرسال بيانات الأطفال أو التقارير الطبية.",
  },
  journey: {
    kicker: "رحلة الأسرة",
    title: "رحلتكم معنا، خطوةً بخطوة",
    estimate:
      "المدد أدناه تقديرية وليست ثابتة؛ تختلف حسب احتياج الطفل ونتائج التقييم وتقدّمه وتنسيق المواعيد.",
    steps: [
      {
        t: "التواصل والفرز",
        w: "اليوم 0–1",
        d: "فهم مبدئي لحالة الطفل والحي عبر واتساب وتنسيق أول موعد.",
      },
      {
        t: "الاستشارة أو التقييم",
        w: "الأسبوع 1",
        d: "استشارة مجانية عن بُعد، أو تقييم ومقاييس منزلية.",
      },
      {
        t: "تصميم الخطة",
        w: "الأسبوع 1–2",
        d: "أهداف واضحة وجدول زيارات يناسب احتياج الطفل والأسرة.",
      },
      {
        t: "الجلسات المنزلية",
        w: "الأشهر 1–3",
        d: "جلسات 45 دقيقة وتدريب عملي للوالدين وتوثيق التقدّم.",
      },
      {
        t: "التعميم والمراجعة",
        w: "الأشهر 3–6",
        d: "دمج المهارات في الروتين اليومي ومراجعة منتصف المدة وتبادل التقارير.",
      },
      {
        t: "الاستدامة والأرشفة",
        w: "بعد 6 أشهر",
        d: "خطة تثبيت مرنة، قياس رضا الأسرة، وحفظ سري للملف.",
      },
    ],
    privacy: "تُنفّذ جميع الزيارات بحضور ولي الأمر ووفق أعلى معايير الخصوصية وسرية بيانات الطفل.",
  },
  future: {
    soon: "قريباً",
    title: "ما نعمل عليه",
    body: "نطوّر ألعاباً وأدوات تعليمية، ونصمم حلولاً تجعل بيتكم بيئةً تدعم نمو طفلكم في كل زاوية.",
  },
  footer: {
    tagline: "رعاية تأهيلية واستشارية منزلية للأطفال والمراهقين.",
    contact: "تواصل",
    license: "رقم السجل",
    pending: "يُضاف قريباً",
    rights: "جميع الحقوق محفوظة",
  },
};

export type Content = typeof ar;

const en: Content = {
  nav: {
    home: "Home",
    philosophy: "Philosophy",
    services: "Specialties",
    partners: "For Clinics & Schools",
    journey: "Family Journey",
    cta: "Free consultation (30 min)",
    brand: BRAND_NAME,
  },
  hero: {
    eyebrow: "In-home rehabilitation for children and teens",
    title: "Specialist rehabilitation… where your child can simply be themselves",
    sub: "We provide in-home rehabilitation for children and teens. Our certified therapists come to you to assess, plan and treat, so your child feels the impact of every session in real daily life.",
    primary: "Book your free consultation (30 min)",
    secondary: "Explore our specialties",
    trust: [
      "Full privacy in your home",
      "Unified reports with clinic & school",
      "A plan built around your child's routine",
    ],
    imgAlt: "A therapist's hands guiding a child's hands stacking wooden blocks in a calm home",
  },
  paths: {
    kicker: "Why home?",
    title: "Because real progress shows up at home",
    why: [
      {
        t: "Their natural environment",
        d: "Your child is calmer and more responsive in their own space, so we see their behavior as it really is and work on what they actually need.",
      },
      {
        t: "No gap between clinic and home",
        d: "A child often masters a skill at the clinic, then loses it at home. We bridge that gap by carrying the skill into their daily routine, and coordinate with their clinic and school when needed.",
      },
      {
        t: "Ease for the family, more control",
        d: "No driving and no waiting rooms. You join the session and learn how to handle everyday situations yourselves.",
      },
    ],
    closing:
      "Whether you're just starting or already have a plan, we begin with you from where you are.",
  },
  dims: {
    kicker: "Our philosophy",
    title: "We walk with the child and teen… and reassure the family",
    lead: "Our name carries three dimensions we nurture together, because growth never happens on one side alone.",
    items: [
      {
        n: "01",
        t: "Cognitive growth",
        d: "Strengthening focus, perception and confident learning.",
      },
      {
        n: "02",
        t: "Emotional growth",
        d: "Building emotional safety, resilience and inner balance.",
      },
      {
        n: "03",
        t: "Social growth",
        d: "Developing communication and natural inclusion at home and school.",
      },
    ],
  },
  harmony: {
    kicker: "The harmony model",
    title: "When home becomes part of therapy",
    leftTitle: "When therapy stays outside the home",
    left: [
      "Skills mastered in the therapy room don't show up in daily life",
      "Reports scattered across centers and schools",
      "Time and energy lost to commuting and waiting",
      "Families coordinating plans alone, wondering if they're on track",
    ],
    rightTitle: "How our team works at home",
    right: [
      "A certified specialist comes to your home and works in your child's natural setting",
      "One unified file and report, shareable with clinic and school",
      "Hands-on parent coaching so the plan continues between sessions",
      "Clear KPIs that measure real impact every month",
    ],
  },
  specs: {
    kicker: "Specialties",
    title: "Six specialist pathways in the comfort of your home",
    lead: "A multidisciplinary team for children and adolescents, using evidence-based methods.",
    items: [
      {
        t: "Occupational Therapy (OT)",
        d: "Independence and participation in everyday life.",
        subs: [
          "Sensory integration",
          "Fine motor skills",
          "Daily living & self-care",
          "Pre-writing & handwriting",
          "Visual-motor integration",
          "Self-regulation & attention",
        ],
      },
      {
        t: "Physical Therapy (PT)",
        d: "Strength, balance and coordination through safe at-home plans.",
        subs: ["Gross motor skills", "Balance & gait", "Strength & posture"],
      },
      {
        t: "Speech & Language (SLP)",
        d: "Expression, comprehension and social communication in daily situations.",
        subs: ["Speech & language delay", "Articulation", "Social communication"],
      },
      {
        t: "Applied Behavior Analysis (ABA)",
        d: "Positive behaviors and adaptive skills in mindful family partnership.",
        subs: ["Reducing challenging behavior", "Adaptive skills", "Parent training"],
      },
      {
        t: "Early Intervention",
        d: "Holistic developmental care in the foundational early years.",
        subs: ["Milestone monitoring", "Purposeful play", "Family guidance"],
      },
      {
        t: "Psychology",
        d: "Certified diagnostic scales and psychological support for children and teens.",
        subs: ["ADOS assessment", "IQ assessment", "Psychological support sessions"],
      },
    ],
  },
  report: {
    kicker: "Unified report",
    title: "One report everyone understands",
    lead: "After every phase we issue a unified report: measurable goals, progress rates and dedicated notes for the clinic and the school — so the family and everyone caring for the child stay on the same page.",
    imgAlt: "A mother and therapist reviewing a progress report at home while the child plays",
    points: ["Goals & KPIs", "Monthly progress curve", "Notes for clinic and school"],
  },
  partners: {
    kicker: "Referrals & collaboration",
    title: "For clinics and schools",
    body: "When you refer a child to us, we keep working on their goals at home and send you regular reports that show their progress clearly. Organized collaboration that puts the child first, with no extra load on your team.",
    points: [
      { t: "Seamless referral", d: "One channel to refer, with intake within days." },
      { t: "Periodic reports", d: "A unified goals-and-progress report returned to the file." },
      { t: "Zero burden", d: "We handle scheduling, visits and family communication." },
    ],
    cta: "Email our team",
    subject: "Collaboration inquiry from a clinic or school",
    form: {
      title: "Partner contact form",
      organization: "Clinic or school name",
      contactName: "Contact person",
      email: "Email address",
      message: "How can we collaborate?",
      submit: "Open email to send inquiry",
      privacyNote:
        "Your email app will open to send this message. Do not include children’s details or medical records.",
    },
    testNotice: "Test address only. Please do not send children’s details or medical records.",
  },
  journey: {
    kicker: "Family journey",
    title: "Your journey with us, step by step",
    estimate:
      "These timeframes are estimates, not fixed commitments. They vary with your child’s needs, assessment, progress and scheduling.",
    steps: [
      {
        t: "Contact & screening",
        w: "Day 0–1",
        d: "An initial understanding of your child and neighborhood via WhatsApp, and booking the first visit.",
      },
      {
        t: "Consultation or assessment",
        w: "Week 1",
        d: "A free online consultation, or in-home assessments and scales.",
      },
      {
        t: "Plan design",
        w: "Weeks 1–2",
        d: "Clear goals and a visit schedule suited to the child and family.",
      },
      {
        t: "In-home sessions",
        w: "Months 1–3",
        d: "45-minute sessions, hands-on parent coaching and documented progress.",
      },
      {
        t: "Generalization & review",
        w: "Months 3–6",
        d: "Skills embedded in daily routines, a mid-term review and report sharing.",
      },
      {
        t: "Sustainability & archiving",
        w: "After 6 months",
        d: "A flexible maintenance plan, family satisfaction check and confidential archiving.",
      },
    ],
    privacy:
      "All visits take place with a guardian present, under the highest standards of privacy and child data confidentiality.",
  },
  future: {
    soon: "Coming soon",
    title: "What we're working on",
    body: "We're developing educational games and tools, and designing solutions that make every corner of your home support your child's growth.",
  },
  footer: {
    tagline: "In-home rehabilitation & advisory care for children and teens.",
    contact: "Contact",
    license: "Commercial registration no.",
    pending: "Coming soon",
    rights: "All rights reserved",
  },
};

export const content: Record<Lang, Content> = { ar, en };
