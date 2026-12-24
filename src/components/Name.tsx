import { profile } from "@/content/profile";

/** Drops Vietnamese marks: "ả" becomes "a". */
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/Đ/g, "D");

/** "Phương" becomes "Ph", "ư", "ơ", "ng", so each marked letter can be drawn in two layers. */
function pieces(word: string) {
  const out: string[] = [];
  let run = "";
  for (const letter of word) {
    if (plain(letter) === letter) run += letter;
    else {
      if (run) out.push(run);
      out.push(letter);
      run = "";
    }
  }
  return run ? [...out, run] : out;
}

const [family, middle, ...given] = profile.nativeName.split(" ");
const lines = [
  [family, middle],
  given,
];

/** The name with its accent marks in kumquat: the marked letter in colour, the plain letter laid over it. */
export function Name({ ref, className = "" }: { ref?: React.Ref<HTMLDivElement>; className?: string }) {
  return (
    <>
      <h1 className="sr-only">{profile.nativeName}</h1>
      <div ref={ref} aria-hidden="true" className={`w-fit font-serif whitespace-nowrap ${className}`}>
        {lines.map((words) => (
          <div key={words[0]}>
            {words.map((word, i) => (
              <span key={word}>
                {i > 0 && " "}
                {pieces(word).map((p, j) =>
                  plain(p) === p ? (
                    <span key={j} data-full={p} data-base={p}>
                      {p}
                    </span>
                  ) : (
                    <span key={j} data-full={p} data-base={plain(p)} className="inline-grid">
                      <span className="col-start-1 row-start-1 text-accent">{p}</span>
                      <span className="col-start-1 row-start-1">{plain(p)}</span>
                    </span>
                  ),
                )}
              </span>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
