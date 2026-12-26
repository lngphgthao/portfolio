/** Course projects. Facts and figures come from each team's own report; all were team work. */
export const familyFacts = "An is the father of Lan and Hòa. Lan is the mother of Vy. Vy likes Korean food and pretty dolls. Hòa is the husband of Yến.";

/** Translated from the CS229 report's story. Predicate names are simplified. */
export const familyQuestions = [
  { ask: "Who is Vy's mother?", logic: "mother(X, vy)", answer: "Lan" },
  { ask: "Is Hòa Yến's husband?", logic: "husband(hoa, yen)", answer: "Yes" },
  { ask: "What does Vy like?", logic: "likes(vy, X)", answer: "Korean food and pretty dolls" },
];

/** Test accuracy on Stanford Dogs, from table 5 of the CS231 report. */
export const dogScores = [
  { features: "Vision Transformer", accuracy: 94.3 },
  { features: "CLIP", accuracy: 74.0 },
  { features: "SIFT", accuracy: 46.0 },
];

/** Subject codes with their Vietnamese names, as printed in the university's timetables. */
export const subjects = {
  IT001: "Nhập môn lập trình",
  MA003: "Đại số tuyến tính",
  MA006: "Giải tích",
  IT002: "Lập trình hướng đối tượng",
  IT003: "Cấu trúc dữ liệu và giải thuật",
  IT012: "Tổ chức và Cấu trúc Máy tính II",
  MA004: "Cấu trúc rời rạc",
  MA005: "Xác suất thống kê",
  CS115: "Toán cho Khoa học máy tính",
  IT004: "Cơ sở dữ liệu",
  IT005: "Nhập môn mạng máy tính",
  IT007: "Hệ điều hành",
  CS221: "Xử lý ngôn ngữ tự nhiên",
  CS114: "Máy học",
  CS112: "Phân tích và thiết kế thuật toán",
  CS117: "Tư duy tính toán",
  SE104: "Nhập môn Công nghệ phần mềm",
  CS229: "Ngữ nghĩa học tính toán",
  CS231: "Nhập môn Thị giác máy tính",
  CS419: "Truy xuất thông tin",
  CS311: "Kỹ thuật lập trình trí tuệ nhân tạo",
  IE106: "Thiết kế giao diện người dùng",
  CS105: "Đồ họa máy tính",
  CS431: "Các kĩ thuật học sâu và ứng dụng",
  CS338: "Nhận dạng",
  NT209: "Lập trình hệ thống",
  CS406: "Xử lý ảnh và ứng dụng",
  CS505: "Khoá luận tốt nghiệp",
};
export type SubjectCode = keyof typeof subjects;

/** Specialised subjects marked 9.0 or higher, from the transcript up to semester 2, 2025 – 2026. */
export const topMarks: { code: SubjectCode; mark: string }[] = [
  { code: "CS221", mark: "10" },
  { code: "CS105", mark: "9.7" },
  { code: "CS229", mark: "9.6" },
  { code: "CS431", mark: "9.3" },
  { code: "IE106", mark: "9.2" },
  { code: "CS231", mark: "9.0" },
];

/**
 * Averages are from the same transcript and count every subject with credits. General subjects such as politics are left off the lists.
 * A semester without an average is still going.
 */
export const years: { year: string; when: string; semesters: { average?: string; subjects: SubjectCode[] }[] }[] = [
  {
    year: "Year 1",
    when: "2023 – 2024",
    semesters: [
      { average: "8.83", subjects: ["IT001", "MA003", "MA006"] },
      { average: "9.26", subjects: ["IT002", "IT003", "IT012", "MA004", "MA005"] },
    ],
  },
  {
    year: "Year 2",
    when: "2024 – 2025",
    semesters: [
      { average: "8.61", subjects: ["CS115", "IT004", "IT005", "IT007"] },
      { average: "8.36", subjects: ["CS221", "CS114", "CS112", "CS117", "SE104"] },
    ],
  },
  {
    year: "Year 3",
    when: "2025 – 2026",
    semesters: [
      { average: "9.00", subjects: ["CS229", "CS231", "CS419", "CS311", "IE106"] },
      { average: "9.04", subjects: ["CS105", "CS431", "CS338", "NT209"] },
    ],
  },
  {
    year: "Year 4",
    when: "2026 – 2027",
    semesters: [{ subjects: ["CS406", "CS505"] }],
  },
];
