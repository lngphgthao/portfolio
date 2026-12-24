import { Projection } from "@/components/notes/Projection";
import { Part, Prose } from "@/components/Page";

function F({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[0.9375rem] whitespace-nowrap">{children}</span>;
}

/** The same shape three times, lined up so the match is easy to see. */
function LinearCombinations() {
  const rows = [
    { where: "Linear regression", weights: "w", things: "features x", result: "the prediction" },
    { where: "A neuron", weights: "w", things: "inputs x", result: "a sum, before the activation bends it" },
    { where: "Attention", weights: "α", things: "value vectors v", result: "what a word takes from its context" },
  ];
  return (
    <>
      <Prose>
        <p>
          A linear combination takes some vectors, multiplies each by a number, and adds them up:{" "}
          <F>
            β<sub>1</sub>a<sub>1</sub> + … + β<sub>m</sub>a<sub>m</sub>
          </F>
          . The numbers are the coefficients, and finding good ones is usually the whole job.
        </p>
        <p>Once I saw it that way, three topics I had learned separately turned out to be the same step.</p>
      </Prose>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left">
          <thead className="text-[0.875rem] text-muted">
            <tr>
              {["Where", "Weights", "What gets mixed", "What comes out"].map((h) => (
                <th key={h} scope="col" className="py-2 pr-4 font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.where} className="border-t border-rule align-baseline">
                <th scope="row" className="py-3 pr-4 font-semibold">
                  {r.where}
                </th>
                <td className="py-3 pr-4 font-mono text-accent">{r.weights}</td>
                <td className="py-3 pr-4">{r.things}</td>
                <td className="py-3">{r.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Part title="How I remember it">
        <Prose>
          <p>The inputs are information. The weights say how important each one is. The output is the mix.</p>
          <p>A neuron adds one more step, a non-linear activation. Without it, stacking layers would only give another linear combination.</p>
        </Prose>
      </Part>
    </>
  );
}

function ProjectionNote() {
  return (
    <>
      <Prose>
        <p>
          The projection of <F>a</F> onto <F>b</F> is the shadow <F>a</F> casts on the line through <F>b</F>. Turn <F>a</F> and watch the shadow.
        </p>
      </Prose>
      <Projection />
      <Part title="Where the formula comes from">
        <Prose>
          <p>
            The shadow lies along <F>b</F>, so it must be <F>c b</F> for some number <F>c</F>. What is left over, <F>a − c b</F>, is perpendicular to <F>b</F>, so their dot product is zero. Solving that gives:
          </p>
          <p>
            <F>c = (a · b) / (b · b)</F>
          </p>
          <p>
            For example, with <F>a = (3, 4)</F> and <F>b = (1, 0)</F>, <F>c = 3</F>. The projection is <F>(3, 0)</F>: three units along the horizontal axis.
          </p>
        </Prose>
      </Part>
      <Part title="Why it matters for language">
        <Prose>
          <p>
            When both vectors have length 1, the dot product is exactly the cosine of the angle between them. That is cosine similarity, and it is how semantic search compares meanings: embeddings that point the same way are treated as similar, however long they are.
          </p>
        </Prose>
      </Part>
    </>
  );
}

function MatrixFactorization() {
  const kinds = [
    { name: "LU", into: "Lower triangular × upper triangular", use: "Solving systems of linear equations and inverting matrices." },
    { name: "QR", into: "Orthogonal × upper triangular", use: "Least squares, when numerical stability matters." },
    { name: "Eigen", into: "Eigenvectors and eigenvalues", use: "Seeing what a square matrix does to space, and PCA on a covariance matrix." },
    { name: "SVD", into: "Orthogonal × diagonal × orthogonal", use: "Any matrix at all: compression, noise reduction and PCA." },
  ];
  return (
    <>
      <Prose>
        <p>Big matrices are hard to work with. Factorization rewrites one as a product of simpler matrices, each with a property that makes the next step easy.</p>
      </Prose>
      <dl className="mt-6">
        {kinds.map((k) => (
          <div key={k.name} className="grid gap-x-6 border-t border-rule py-4 last:border-b sm:grid-cols-[6rem_1fr]">
            <dt className="text-xl font-bold">{k.name}</dt>
            <dd>
              <p className="font-semibold">{k.into}</p>
              <p className="text-muted">{k.use}</p>
            </dd>
          </div>
        ))}
      </dl>
      <Part title="Choosing one">
        <Prose>
          <p>To solve equations, start with LU or QR. To understand the data itself, use SVD or eigendecomposition.</p>
          <p>A well-known use is recommendation: factorizing a table of people and films into tastes and traits.</p>
        </Prose>
      </Part>
    </>
  );
}

export const noteBodies: Record<string, () => React.ReactNode> = {
  "linear-combinations": LinearCombinations,
  projection: ProjectionNote,
  "matrix-factorization": MatrixFactorization,
};
