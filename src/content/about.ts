/** Only what Thao has said or approved. Leave a gap rather than guess. */
export const uniLife: { title: string; when?: string; text: string }[] = [
  {
    title: "Class leader",
    when: "2023 – now",
    text: "I'm the link between the university, our academic advisor and my class, KHMT2023.4. I pass on news, make sure classmates get the information and benefits they're entitled to, and help answer their questions. In 2025 I was named an Outstanding Class Leader.",
  },
  { title: "UIT Leader Club", text: "I work on the communications side, designing posters for the club's posts." },
  {
    title: "Mùa Hè Xanh and Xuân Tình Nguyện",
    when: "2025, 2026",
    text: "In the Green Summer and Spring Volunteers campaigns, I helped put on a play day where children could get to know technology. I designed posters, got the toys ready, and rehearsed songs, dances and a short play for it.",
  },
  { title: "Tempo Run", when: "2023", text: "I took part in this event from UIT's AI club. The theme was signboard detection." },
];

/** `pieces` shows how a tokenizer might split each greeting. Split by hand. */
export const languages = [
  { name: "Vietnamese", level: "Native", lang: "vi", pieces: ["Xin", " chào"] },
  { name: "English", level: "IELTS 7.5", lang: "en", pieces: ["Hello"] },
  { name: "Korean", level: "Beginner, learning now", lang: "ko", pieces: ["안녕", "하세요"] },
];

export const favouriteSeries = { title: "To All the Boys I've Loved Before", author: "Jenny Han", text: "All three parts, both the books and the films." };

/** Placeholder picks: swap in books Thao chooses. */
export const readingList = [
  { title: "Designing Machine Learning Systems", author: "Chip Huyen", status: "Reading now" },
  { title: "Speech and Language Processing", author: "Dan Jurafsky and James H. Martin", status: "On the list" },
  { title: "Hands-On Machine Learning", author: "Aurélien Géron", status: "On the list" },
];
