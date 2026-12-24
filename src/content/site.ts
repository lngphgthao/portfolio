/** The site's pages, named like files in a notebook folder. The side navigation reads this. */
export type PageLink = { href: string; file: string; title: string; short?: string };

export const home: PageLink = { href: "/", file: "portfolio.ipynb", title: "Portfolio" };

export const projectPages: PageLink[] = [
  { href: "/projects/vectoriis", file: "vectoriis.ipynb", title: "Vectoriis" },
  { href: "/projects/legal-slm", file: "legal-slm.ipynb", title: "Fine-tuning for Vietnamese law", short: "Vietnamese law" },
  { href: "/projects/nature-explorer", file: "nature-explorer.ipynb", title: "Nature Explorer" },
];

export const studies: PageLink = { href: "/studies", file: "studies.ipynb", title: "Studies" };
export const about: PageLink = { href: "/about", file: "about.md", title: "About me" };
export const notesIndex: PageLink = { href: "/notes", file: "all-notes.md", title: "Notes" };

export const notes: (PageLink & { slug: string; summary: string })[] = [
  {
    slug: "linear-combinations",
    href: "/notes/linear-combinations",
    file: "linear-combinations.md",
    title: "One idea behind regression, neurons and attention",
    short: "Linear combinations",
    summary: "Scale some vectors, add them up. The same step keeps coming back.",
  },
  {
    slug: "projection",
    href: "/notes/projection",
    file: "projection.md",
    title: "How much of one vector points along another",
    short: "Projection",
    summary: "Projection, the dot product and cosine similarity in one picture you can turn.",
  },
  {
    slug: "matrix-factorization",
    href: "/notes/matrix-factorization",
    file: "factorization.md",
    title: "Four ways to take a matrix apart",
    short: "Matrix factorization",
    summary: "LU, QR, SVD and eigendecomposition, and when to reach for each.",
  },
];

export const allPages = [home, ...projectPages, studies, about, notesIndex, ...notes];
export const hasPage = (slug: string) => projectPages.some((p) => p.href.endsWith(`/${slug}`));
