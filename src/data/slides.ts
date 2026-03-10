export type PlaceholderType =
  | "network"
  | "drone"
  | "deepfake"
  | "split-xray"
  | "audio-wave"
  | "robot-cv"
  | "donkey-work"
  | "smart-city";

export interface SlideData {
  id: number;
  title: string;
  points: string[];
  placeholderType: PlaceholderType;
  accentColor?: string;
  imageUrl?: string;
  noVisual?: boolean;
}

export const slides: SlideData[] = [
  {
    id: 1,
    title: "الذكاء الاصطناعي: محرك العالم الجديد",
    placeholderType: "network",
    imageUrl: "/ai-intro.jpeg",
    points: [
      "التطور السريع: الثورة الأسرع في التاريخ.",
      "من الخيال العلمي إلى الواقع اليومي.",
      "من يتخذ القرار.. نحن أم الآلة؟",
    ],
    accentColor: "brand-primary",
  },
  {
    id: 2,
    title: "التأثير في القطاع العسكري",
    placeholderType: "drone",
    imageUrl: "/robots.png",
    points: [
      "مستقبل الحروب: تحليل البيانات والأسلحة المستقلة.",
      'تقصير "سلسلة القتل" (Kill Chain).',
      "السرعة مقابل الدقة.",
    ],
    accentColor: "slate-400",
  },
  {
    id: 3,
    title: "التأثير في القطاع السياسي",
    placeholderType: "deepfake",
    imageUrl: "/deepfake.png",
    points: [
      "صناعة القرار وتوجيه الرأي العام.",
      "الحروب السيبرانية.",
      "التزييف العميق (Deepfake).",
    ],
    accentColor: "brand-secondary",
  },
  {
    id: 4,
    title: "هل الذكاء الاصطناعي هياخد وظيفتي؟",
    placeholderType: "split-xray",
    imageUrl: "/ai-xray.png",
    points: [
      "الذكاء الاصطناعي في مختلف المجالات (الطب، الإدارة، القانون).",
      "القاعدة الذهبية: الـ AI لن يستبدلك، بل من يستخدم الـ AI هو من سيستبدلك.",
    ],
    accentColor: "brand-primary",
  },
  {
    id: 5,
    title: "التأثير على الشباب والمجتمع",
    placeholderType: "audio-wave",
    imageUrl: "/digital-addiction.png",
    points: [
      "الإيجابيات: سهولة التعلم والابتكار.",
      "السلبيات: فخ الدوبامين وتشتت الانتباه.",
      "الاحتيال الرقمي وسرقة الهوية.",
    ],
    accentColor: "brand-secondary",
  },
  {
    id: 6,
    title: "المشاكل والتحديات (الأخلاقيات)",
    placeholderType: "robot-cv",
    imageUrl: "/ai-bias.png",
    points: [
      "الأمان والخصوصية: بياناتك هي السلعة.",
      "الأخلاقيات وتحيز الخوارزميات (Bias).",
    ],
    accentColor: "slate-400",
  },
  {
    id: 7,
    title: "الاستغلال الأمثل (الـ AI والـ Donkey Work)",
    placeholderType: "donkey-work",
    points: [
      "المساعد الشخصي وليس البديل.",
      'تخلص من الـ "Donkey Work" (المهام الروتينية).',
      "الآلة للتنفيذ.. وأنت صاحب القرار.",
    ],
    accentColor: "brand-primary",
    noVisual: true,
  },
  {
    id: 8,
    title: "الحلول والخاتمة",
    placeholderType: "smart-city",
    points: [
      "التقنين والتشريعات الصارمة (AI Act).",
      "تطوير المهارات لندير الأداة.",
      "المستقبل لمن يتحكم في التكنولوجيا.",
    ],
    accentColor: "brand-secondary",
    noVisual: true,
  },
];
