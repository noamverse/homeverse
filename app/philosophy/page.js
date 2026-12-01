const expressions = [
  { label: "Business", tagline: "Enterprise as relationship rather than extraction." },
  { label: "Hospitality", tagline: "Orchestrating belonging." },
  { label: "Investing", tagline: "Stewardship and shared value." },
  { label: "Storytelling", tagline: "Soul piercing expression and resonation." },
  { label: "Community", tagline: "Creating kinship and shared identity." },
];

export const metadata = {
  title: "Philosophy",
  description:
    "A world built on one idea: life should feel more like a family, and less like a marketplace.",
};

export default function PhilosophyPage() {
  return (
    <main className="page-main">

      {/* 1. Hero */}
      <section className="phil-hero">
        <div className="phil-hero__wrap">
          <div className="phil-hero__glow" aria-hidden="true" />
          <div className="phil-hero__container">
            <p className="phil-hero__eyebrow">A worldview, not a pitch.</p>
            <h1 className="phil-hero__title">Life is a family, not a marketplace.</h1>
            <p className="phil-hero__sub">
              HOME designs, builds, and operates vertically integrated relational
              ecosystems where economic value and human fullness reinforce one another.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Core Principle */}
      <section className="phil-core">
        <div className="container">
          <p className="phil-label">The Core</p>
          <blockquote className="phil-core__quote">
            Human beings should relate to one another as family, rather than transactions.
          </blockquote>
          <p className="phil-core__body">
  Modern life has been systematically fragmented. Where we live, work, eat, build, invest, gather, and belong
  have been separated into disconnected silos, each organized around its own function and commercial logic. People become consumers, businesses become revenue streams, places become assets, and relationships become instruments of opportunity. The human being is reduced to a role within a system that rarely accounts for the fullness of their life. HOME exists to bring the world back together.
</p>

<p
  className="phil-core__body"
  style={{ marginTop: "1.5rem" }}
>
  We take people, enterprises, places, and institutions organized around isolated transactions and bring them into interconnected, interoperating systems of human life. 
  We originate opportunities, develop enterprises, raise capital, transform places, cultivate relationships, and build the infrastructure through which entire cities and ecosystems can flourish.
</p>

<p
  className="phil-core__body"
  style={{ marginTop: "1.5rem" }}
>
  Whether we are turning around an underperforming enterprise, developing an entrepreneurial venture, transforming an overlooked property, or connecting institutions across borders, we consistently ask ourselves what becomes possible when we build around the full experience of being human.
    
          </p>
        </div>
      </section>

      {/* 3. The Shift */}
      <section className="phil-shift">
        <div className="container">
          <p className="phil-label">The Shift</p>
          <div className="phil-shift__cols">
            <div className="phil-shift__col phil-shift__col--left">
              <p className="phil-shift__col-head">The Default System</p>
              <ul className="phil-shift__words">
                {["Fragmentation", "Transaction", "Optimization", "Extraction"].map((w) => (
                  <li key={w} className="phil-shift__word">{w}</li>
                ))}
              </ul>
            </div>
            <div className="phil-shift__divider" role="separator" aria-hidden="true" />
            <div className="phil-shift__col phil-shift__col--right">
              <p className="phil-shift__col-head phil-shift__col-head--gold">What We Build Instead</p>
              <ul className="phil-shift__words">
                {["Relationship", "Reciprocity", "Integration", "Circulation"].map((w) => (
                  <li key={w} className="phil-shift__word">{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Where It Shows Up */}
      <section className="phil-expressions">
        <div className="container">
          <p className="phil-label">Where It Shows Up</p>
          <p className="phil-expressions__intro">
            This is not a philosophy confined to a particular industry. It is an organizing principle for human life. 
            It changes how we build, how we do business, how we invest, how we welcome people, and how we relate to one another.
          </p>
          <div className="phil-expressions__grid">
            {expressions.map((e) => (
              <div key={e.label} className="phil-expr-card">
                <p className="phil-expr-card__label">{e.label}</p>
                <p className="phil-expr-card__tagline">{e.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Invitation */}
      <section className="phil-invitation">
        <div className="phil-invitation__glow" aria-hidden="true" />
        <div className="container phil-invitation__inner">
          <h2 className="phil-invitation__title">
            If this sounds like the world you want to live in — you are already part of it.
          </h2>
          <p className="phil-invitation__sub">
            HOME is building the institutional infrastructure for a more relational way of organizing life. The work takes shape through genuine relationships, enterprises, places, and communities. And it grows through what we create together.
            There is another way to build. Welcome HOME.
          </p>
        </div>
      </section>

    </main>
  );
}
