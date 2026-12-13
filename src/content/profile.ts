// ✏️ Toàn bộ nội dung của site nằm ở file này — sửa ở đây, không cần đụng vào component.
import type { T } from "@/lib/i18n";

export const profile = {
  name: "lngphthao", // TODO: thay bằng họ tên đầy đủ
  handle: "lngphthao",
  github: "lngphgthao",
  email: "hello@example.com", // TODO: thay email thật
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO
  cv: "/cv.pdf", // bỏ file cv.pdf vào thư mục public/
  role: { vi: "Kỹ sư AI/ML", en: "AI/ML Engineer" } as T,
  tagline: {
    vi: "Sinh viên năm 4 Khoa học Máy tính tại UIT. Mình thích biến dữ liệu lộn xộn thành mô hình chạy được, và biến mô hình thành sản phẩm người ta thật sự dùng.",
    en: "Final-year Computer Science student at UIT. I like turning messy data into models that work — and models into products people actually use.",
  } as T,
  traits: [
    { vi: "hòa đồng", en: "sociable" },
    { vi: "logic", en: "logical" },
    { vi: "mạnh mẽ", en: "resilient" },
  ] as T[],
  about: [
    {
      vi: "Mình là sinh viên năm 4 ngành Khoa học Máy tính tại Trường ĐH Công nghệ Thông tin (UIT – ĐHQG TP.HCM), theo hướng AI/ML Engineering.",
      en: "I'm a final-year Computer Science student at the University of Information Technology (UIT – VNU-HCM), focused on AI/ML engineering.",
    },
    {
      vi: "Mình quan tâm đến việc đưa mô hình từ notebook ra production: dữ liệu, huấn luyện, đánh giá và triển khai.",
      en: "I care about taking models from notebook to production: data, training, evaluation and deployment.",
    },
    {
      vi: "Ngoài giờ code, mình đọc sách và nghe nhạc — hai thứ giúp mình giữ đầu óc tỉnh táo và tò mò.",
      en: "Outside of code I read books and listen to music — the two things that keep me curious and clear-headed.",
    },
  ] as T[],
  stack: {
    core: ["Python", "PyTorch", "scikit-learn", "Pandas", "SQL", "Git"],
    familiar: ["TypeScript", "React", "Next.js", "FastAPI", "Docker", "Hugging Face"],
  },
};

export const highlights: { title: T; detail: T; tag: string }[] = [
  {
    tag: "🏆",
    title: { vi: "Best Capstone Project", en: "Best Capstone Project" },
    detail: { vi: "Tet Planner — NAB WeCamp Batch 9", en: "Tet Planner — NAB WeCamp Batch 9" },
  },
  {
    tag: "</>",
    title: { vi: "Sudo Code 2026", en: "Sudo Code 2026" },
    detail: { vi: "Tham gia cuộc thi lập trình Sudo Code 2026", en: "Competed in Sudo Code 2026" },
  },
  {
    tag: "🎓",
    title: { vi: "Học bổng UIT Global", en: "UIT Global Scholarship" },
    detail: { vi: "Dành cho sinh viên có IELTS cao", en: "Awarded for high IELTS score" },
  },
  {
    tag: "7.5",
    title: { vi: "IELTS 7.5", en: "IELTS 7.5" },
    detail: { vi: "Làm việc tốt trong môi trường tiếng Anh", en: "Comfortable in English-speaking teams" },
  },
];

export type Project = {
  slug: string;
  name: string;
  year: string;
  summary: T;
  tags: string[];
  badge?: T;
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "tet-planner",
    name: "Tet Planner",
    year: "2025",
    badge: { vi: "Best Capstone · NAB WeCamp 9", en: "Best Capstone · NAB WeCamp 9" },
    summary: {
      vi: "Ứng dụng giúp lên kế hoạch Tết: chi tiêu, việc cần làm và lịch thăm hỏi. Đạt giải Best Capstone Project tại NAB WeCamp Batch 9.",
      en: "An app to plan Lunar New Year — budget, to-dos and visit schedules. Won Best Capstone Project at NAB WeCamp Batch 9.",
    },
    tags: ["Capstone", "Team", "Product"],
  },
  {
    slug: "sudo-code-2026",
    name: "Sudo Code 2026",
    year: "2026",
    summary: {
      vi: "AI telesales tiếng Việt: nhớ khách hàng xuyên phiên và kênh, hybrid RAG để trả lời đúng sản phẩm/chính sách, MCP tools và nhận dạng giọng nói streaming.",
      en: "Vietnamese telesales AI with persistent customer memory across sessions and channels, hybrid RAG for grounded answers, MCP tools and streaming speech recognition.",
    },
    tags: ["LLM", "RAG", "MCP", "Speech"],
    repo: "https://github.com/lngphgthao/sc2026-telesale-agent",
  },
];

export type JourneyItem = { time: string; title: T; place: T; detail: T; kind: "edu" | "work" | "award" };

export const journey: JourneyItem[] = [
  {
    time: "2026",
    kind: "award",
    title: { vi: "Sudo Code 2026", en: "Sudo Code 2026" },
    place: { vi: "Cuộc thi", en: "Competition" },
    detail: { vi: "Thi đấu cùng đội.", en: "Competed with my team." },
  },
  {
    time: "2025",
    kind: "work",
    title: { vi: "NAB WeCamp — Batch 9", en: "NAB WeCamp — Batch 9" },
    place: { vi: "NAB Việt Nam", en: "NAB Vietnam" },
    detail: {
      vi: "Chương trình đào tạo; dự án Tet Planner đạt Best Capstone Project.",
      en: "Training program; our Tet Planner project won Best Capstone Project.",
    },
  },
  {
    time: "2023 – nay",
    kind: "edu",
    title: { vi: "Cử nhân Khoa học Máy tính", en: "B.Sc. Computer Science" },
    place: { vi: "UIT – ĐHQG TP.HCM", en: "UIT – VNU-HCM" },
    detail: { vi: "Học bổng UIT Global (IELTS 7.5).", en: "UIT Global Scholarship (IELTS 7.5)." },
  },
];

export const now = {
  updated: "12/2026",
  doing: { vi: "Hoàn thiện portfolio và tìm vị trí thực tập AI/ML.", en: "Polishing this portfolio and looking for AI/ML internships." } as T,
  reading: [
    { title: "Designing Machine Learning Systems", author: "Chip Huyen", color: "#0c6b61" },
    { title: "Atomic Habits", author: "James Clear", color: "#a86a00" },
    { title: "Sapiens", author: "Yuval Noah Harari", color: "#334155" },
  ],
  listening: [
    { title: "Lofi study mix", artist: "Various", color: "#1d8a7d" },
    { title: "Your favorite album", artist: "Artist", color: "#a86a00" },
  ],
};
