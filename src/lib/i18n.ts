export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

/** Bilingual string helper. */
export type T = { vi: string; en: string };

export const ui = {
  nav: {
    about: { vi: "Giới thiệu", en: "About" },
    projects: { vi: "Dự án", en: "Projects" },
    journey: { vi: "Hành trình", en: "Journey" },
    github: { vi: "GitHub", en: "GitHub" },
    now: { vi: "Hiện tại", en: "Now" },
    contact: { vi: "Liên hệ", en: "Contact" },
  },
  hero: {
    hello: { vi: "Xin chào, mình là", en: "Hi, I'm" },
    cta: { vi: "Liên hệ với mình", en: "Get in touch" },
    cv: { vi: "Tải CV", en: "Download CV" },
    palette: { vi: "nhấn", en: "press" },
    paletteTail: { vi: "để mở menu nhanh", en: "to open the command menu" },
  },
  sections: {
    about: { vi: "Giới thiệu", en: "About" },
    highlights: { vi: "Thành tích", en: "Highlights" },
    projects: { vi: "Dự án", en: "Projects" },
    journey: { vi: "Hành trình", en: "Journey" },
    github: { vi: "Hoạt động GitHub", en: "GitHub activity" },
    now: { vi: "Dạo này", en: "Now" },
    contact: { vi: "Liên hệ", en: "Contact" },
  },
  github: {
    contributions: { vi: "đóng góp trong năm qua", en: "contributions in the last year" },
    repos: { vi: "Repo công khai", en: "Public repos" },
    stars: { vi: "Tổng star", en: "Total stars" },
    followers: { vi: "Người theo dõi", en: "Followers" },
    streak: { vi: "Chuỗi dài nhất (ngày)", en: "Longest streak (days)" },
    languages: { vi: "Ngôn ngữ dùng nhiều", en: "Top languages" },
    noToken: {
      vi: "Thêm GITHUB_TOKEN vào .env.local để hiện lịch đóng góp.",
      en: "Add GITHUB_TOKEN to .env.local to show the contribution calendar.",
    },
    unavailable: { vi: "Chưa tải được dữ liệu GitHub.", en: "GitHub data is unavailable right now." },
  },
  now: {
    doing: { vi: "Đang làm", en: "Doing" },
    reading: { vi: "Đang đọc", en: "Reading" },
    listening: { vi: "Đang nghe", en: "Listening" },
    shelf: { vi: "Kệ sách & đĩa nhạc", en: "Shelf & records" },
  },
  contact: {
    intro: {
      vi: "Mình đang tìm cơ hội thực tập / việc làm AI/ML. Cứ nhắn nhé, mình sẽ phản hồi trong 24 giờ.",
      en: "I'm looking for AI/ML internships and roles. Drop a message — I reply within 24 hours.",
    },
    name: { vi: "Tên", en: "Name" },
    email: { vi: "Email", en: "Email" },
    message: { vi: "Lời nhắn", en: "Message" },
    send: { vi: "Gửi", en: "Send" },
    sending: { vi: "Đang gửi…", en: "Sending…" },
    ok: { vi: "Đã gửi! Mình sẽ phản hồi sớm.", en: "Sent! I'll get back to you soon." },
    fail: { vi: "Gửi thất bại, thử lại hoặc email trực tiếp nhé.", en: "Failed to send — try again or email me directly." },
  },
  palette: {
    placeholder: { vi: "Gõ lệnh hoặc tìm…", en: "Type a command or search…" },
    navigate: { vi: "Đi tới", en: "Navigate" },
    actions: { vi: "Thao tác", en: "Actions" },
    theme: { vi: "Đổi giao diện sáng/tối", en: "Toggle light/dark theme" },
    lang: { vi: "Switch to English", en: "Chuyển sang tiếng Việt" },
    copy: { vi: "Copy email", en: "Copy email" },
    copied: { vi: "Đã copy!", en: "Copied!" },
    empty: { vi: "Không tìm thấy.", en: "No results." },
  },
  footer: { vi: "Thiết kế & code bởi", en: "Designed & built by" },
} as const;

export function t(s: T, l: Locale) {
  return s[l];
}
