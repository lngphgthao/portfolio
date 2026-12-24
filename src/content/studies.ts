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

/** Specialised subjects marked 9.0 or higher, from the transcript up to semester 2, 2025 – 2026. */
export const topMarks = [
  { subject: "Natural Language Processing", mark: "10" },
  { subject: "Computer Graphics", mark: "9.7" },
  { subject: "Computational Semantics", mark: "9.6" },
  { subject: "Deep Learning", mark: "9.3" },
  { subject: "User Interface Design", mark: "9.2" },
  { subject: "Computer Vision", mark: "9.0" },
];

/**
 * Averages are from the same transcript and count every subject with credits. General subjects such as politics are left off the lists.
 * A semester without an average is still going.
 */
export const years: { year: string; when: string; semesters: { average?: string; subjects: string[] }[] }[] = [
  {
    year: "Year 4",
    when: "2026 – 2027",
    semesters: [{ subjects: ["Image Processing and Applications", "Undergraduate thesis"] }],
  },
  {
    year: "Year 3",
    when: "2025 – 2026",
    semesters: [
      { average: "9.00", subjects: ["Computational Semantics", "Computer Vision", "Information Retrieval", "AI Programming Techniques", "User Interface Design"] },
      { average: "9.04", subjects: ["Computer Graphics", "Deep Learning", "Pattern Recognition", "System Programming"] },
    ],
  },
  {
    year: "Year 2",
    when: "2024 – 2025",
    semesters: [
      { average: "8.61", subjects: ["Mathematics for Computer Science", "Databases", "Computer Networks", "Operating Systems"] },
      { average: "8.36", subjects: ["Natural Language Processing", "Machine Learning", "Algorithm Design and Analysis", "Computational Thinking", "Software Engineering"] },
    ],
  },
  {
    year: "Year 1",
    when: "2023 – 2024",
    semesters: [
      { average: "8.83", subjects: ["Introduction to Programming", "Linear Algebra", "Calculus"] },
      { average: "9.26", subjects: ["Object-Oriented Programming", "Data Structures and Algorithms", "Computer Architecture", "Discrete Mathematics", "Probability and Statistics"] },
    ],
  },
];
