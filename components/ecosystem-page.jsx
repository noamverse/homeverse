"use client";

import { useEffect } from "react";
import HomeFlywheel from "./home-flywheel";

// ── Data ─────────────────────────────────────────────────────────────────────

const BRANCHES = [
  {
    id: "osher",
    name: "OSHER",
    status: "ACTIVE",
    tone: "active",
    thesis: "Relational Ecosystem Building & Integration.",
    description:
      "OSHER develops, turns around, and integrates relational enterprises and underutilized assets into thriving local ecosystems. We circulate economic value locally so human fullness and maximum profitability reinforce one another.",
    anchor: "#osher",
  },
  {
    id: "forma",
    name: "FORMA",
    status: "ACTIVE",
    tone: "active",
    thesis: "From Land To Lasting Places.",
    description:
      "FORMA develops and delivers the physical infrastructure through which ideas, enterprises, and places become tangible.",
    anchor: "#forma",
  },
  {
    id: "development",
    name: "HOME Development",
    status: "ACTIVE",
    tone: "active",
    thesis: "Relational Development, First Places, & Urbanburbs.",
    description:
      "HOME Development originates, develops, transforms, and stewards physical environments organized around the interconnected experience of human life. We seek to create places that give human activity somewhere to flourish.",
    anchor: "#development",
  },
  {
    id: "hospitality",
    name: "HOME Hospitality",
    status: "ACTIVE",
    tone: "active",
    thesis: "The Immersive Experience of HOME.",
    description:
      "HOME Hospitality translates the philosophy of HOME into the sensory experiences through which people encounter one another. We develop the concepts, operating systems, and experiences that make our philosophy tangible in everyday life.",
    anchor: "#hospitality",
  },
  {
    id: "foreign affairs",
    name: "HOME Foreign Affairs",
    status: "FORMING",
    tone: "forming",
    thesis: "Foreign Affairs Begin Where Foreignness Ends",
    description:
      "HOME Foreign Affairs builds the relational infrastructure through which nations, markets, and cultures can belong to one another. We develop corridors and ecosystems between cities and nations, creating the conditions for value and opportunity to move between worlds that might otherwise remain disconnected.",
    anchor: "#ai",
  },
  {
    id: "ventures",
    name: "HOME Ventures",
    status: "FORMING",
    tone: "forming",
    thesis: "Orchestrating Capital & Venture Building.",
    description:
      "HOME Ventures identifies investment opportunities, structures aligned partnerships, assembles capital, and participates in the ownership and long-term development of value across the ecosystem.",
    anchor: "#ventures",
  },
];

const COMPOUND_NODES = [
  {
    label: "RELATIONSHIP",
    desc: "Everything begins with people. Relationships allow us to recognize potential that isolated transactions would overlook.",
    color: "#4a7fcf",
  },
  {
    label: "STORY",
    desc: "People and possibilities must be received. Stories give meaning to what is being built and make it possible for others to recognize themselves in it.",
    color: "#7c5cbf",
  },
  {
    label: "DISTRIBUTION",
    desc: "The vision needs to reach the world.",
    color: "#d4763b",
  },
  {
    label: "AMPLIFICATION",
    desc: "The right relationships create new reach and circulation.",
    color: "#b43723",
  },
  {
    label: "CAPITALIZATION",
    desc: "Belief now becomes participation.",
    color: "#c9a84c",
  },
  {
    label: "INFRASTRUCTURE",
    desc: "Possibility becomes reality. We build the systems and environments required to make the vision operational.",
    color: "#e8e4dd",
  },
  {
    label: "BELONGING",
    desc: "The ecosystem becomes a place to participate. People build within it, reciprocate, circulate, and benefit.",
    color: "#c9a84c",
  },
];

const BUILDING_NOW = [
  {
    name: "HOME",
    desc: "The development of the overarching institutional architecture, governing philosophy, shared infrastructure, and relationships connecting the entire ecosystem.",
  },
  {
    name: "OSHER",
    desc: "Developing the ecosystem and enterprise development model and identifying opportunities.",
  },
  {
    name: "FORMA",
    desc: "Developing the physical infrastructure and construction capabilities required to translate concepts, plans, and development opportunities into built reality.",
  },
  {
    name: "HOME Development",
    desc: "Originating and advancing the development of integrated relational ecosystems, including the transformation and repositioning of overlooked properties and the creation of new places.",
  },
];

const EMERGING_NEXT = [
  {
    name: "HOME Foreign Affairs",
    desc: "Cultivating international relationships and establishing the institutional foundations for cooperation between people, enterprises, markets, and nations.",
  },
  {
    name: "HOME Hospitality",
    desc: "Developing our hospitality concepts and operating models that bring the philosophy of HOME into everyday life.",
  },
  {
    name: "HOME Ventures",
    desc: "Establishing the investment architecture and ownership structures through which the ecosystem can finance and participate in the long-term value it creates.",
  },
  {
    name: "HOME Hospitality (first concept)",
    desc: "Bringing our first restaurant concept to reality.",
  },
];

const PATHWAYS = [
  {
    condition: "If you build",
    body: "We develop enterprises, cultivate talent, and connect people with the capabilities, resources, and environments required to bring meaningful ideas into the world.",
    linkLabel: "Write to us →",
    href: "mailto:hello@homeverse.family",
    external: false,
  },
  {
    condition: "If you invest",
    body: "We believe capital can participate in the creation of enduring enterprises, integrated places, and institutions that generate shared economic and human value.",
    linkLabel: "Tell us your thesis →",
    href: "mailto:hello@homeverse.family?subject=Investment Thesis",
    external: false,
  },
  {
    condition: "If you gather",
    body: "Through hospitality, shared experiences, and meaningful relationships, we create opportunities to come together beyond our titles, functions, and immediate interests.",
    linkLabel: "Join a gathering →",
    href: "mailto:hello@homeverse.family?subject=Fellowship Gathering",
    external: false,
  },
  {
    condition: "If you're becoming",
    body: "You do not need to arrive with a predetermined role. Explore the ideas, discover the people, and begin with a genuine relationship.",
    linkLabel: "Follow along →",
    href: "https://www.threads.com/@noamverse",
    external: true,
  },
];

// ── Page ─────────────────────────────────────────────────────────────────────

export default function EcosystemPage() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("home-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 }
    );

    document.querySelectorAll(".home-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="page-main eco-page" style={{ position: "relative" }}>

      {/* ── Grain + Blooms ── */}
      <div className="home-grain" aria-hidden="true" />
      <div className="home-bloom-cool" aria-hidden="true" style={{ top: "-8vh", left: "-12vw" }} />
      <div className="home-bloom-warm" aria-hidden="true" style={{ top: "38vh", right: "-6vw" }} />
      <div className="home-bloom-gold" aria-hidden="true" style={{ bottom: "8vh", left: "8vw" }} />

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ══ SECTION 1 — HERO ══════════════════════════════════════════ */}
        <section className="eco-hero home-reveal">
          <div className="eco-hero__wrap">
            <div className="eco-hero__glow" aria-hidden="true" />
            <div className="eco-hero__container">
              <p className="eco-hero__eyebrow">The Map</p>
              <h1 className="eco-hero__title">The HOME Ecosystem</h1>
              <p className="eco-hero__sub">
                HOME is a vertically integrated relational ecosystem building the infrastructure through which people, enterprises, capital, places, 
                and nations can come together to create a more relational world.
              </p>
            </div>
          </div>
        </section>

        {/* ══ SECTION 2 — FLYWHEEL ══════════════════════════════════════ */}
        <section className="eco-flywheel-section">
          <div className="eco-flywheel-bloom" aria-hidden="true" />
          <div className="eco-flywheel-inner home-reveal">
            <HomeFlywheel />
          </div>
        </section>

        {/* ══ SECTION 3 — Our Institutions ═══════════════════════════════ */}
        <section className="eco-branches">
          <div className="container">

            <div className="eco-section-band home-reveal">
              <div className="eco-section-rule" aria-hidden="true" />
              <p className="eco-eyebrow">The Multiverse</p>
              <h2 className="eco-section-title">Our Institutions</h2>
              <p className="eco-section-sub">
                Each institution within HOME has a distinct mandate. Together, they integrate the development of enterprises, places, international relationships, hospitality, and capital.
              </p>
              <div className="eco-section-rule" aria-hidden="true" />
            </div>

            <div className="eco-branch-list" role="list">
              {BRANCHES.map((branch, i) => (
                <article
                  key={branch.id}
                  id={branch.id}
                  className="eco-branch-row home-reveal"
                  style={{ transitionDelay: `${i * 80}ms` }}
                  role="listitem"
                >
                  <div className="eco-branch-left">
                    <span className="eco-branch-name">{branch.name}</span>
                    <span className={`eco-branch-status eco-branch-status--${branch.tone}`}>
                      {branch.status}
                    </span>
                  </div>
                  <div className="eco-branch-mid">
                    <p className="eco-branch-thesis">{branch.thesis}</p>
                    <p className="eco-branch-desc">{branch.description}</p>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* ══ SECTION 4 — HOW IT COMPOUNDS ═════════════════════════════ */}
        <section className="eco-compounds">

          <div className="container">
            <div className="eco-section-band home-reveal">
              <div className="eco-section-rule" aria-hidden="true" />
              <p className="eco-eyebrow">The Mechanism</p>
              <h2 className="eco-section-title">How It Compounds</h2>
              <p className="eco-section-sub">
                The HOME ecosystem is designed to create value through integration. Each cycle strengthens the capabilities and relationships of the entire institution.
              </p>
              <div className="eco-section-rule" aria-hidden="true" />
            </div>
          </div>

          <div className="eco-loop-scroll">
            <div className="eco-loop home-reveal">
              {COMPOUND_NODES.map((node, i) => (
                <div key={node.label} className="eco-loop-track">
                  <div
                    className="eco-node"
                    style={{ animationDelay: `${i * 0.65}s` }}
                  >
                    <div
                      className="eco-node__dot"
                      style={{
                        background: `radial-gradient(ellipse at 38% 38%, ${node.color} 0%, ${node.color}55 55%, transparent 100%)`,
                        boxShadow: `0 0 20px ${node.color}55, 0 0 40px ${node.color}22`,
                      }}
                    />
                    <p className="eco-node__label">{node.label}</p>
                    <p className="eco-node__desc">{node.desc}</p>
                  </div>

                  {i < COMPOUND_NODES.length - 1 && (
                    <div className="eco-connector" aria-hidden="true">
                      <div className="eco-connector__track">
                        <span
                          className="eco-connector__pulse"
                          style={{ animationDelay: `${i * 1.0}s` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="container">
            <p className="eco-loop-coda home-reveal">
              And then the cycle begins again, each time with greater capability and more possibility.
            </p>
          </div>

        </section>

        {/* ══ SECTION 5 — CURRENT & EMERGING ═══════════════════════════ */}
        <section className="eco-current">
          <div className="container">

            <div className="eco-section-band home-reveal">
              <div className="eco-section-rule" aria-hidden="true" />
              <p className="eco-eyebrow">Where We Are</p>
              <h2 className="eco-section-title">Current &amp; Emerging</h2>
              <p className="eco-section-sub">
                We believe in transparency. Here is what we are actively building, and what
                is taking shape next.
              </p>
              <div className="eco-section-rule" aria-hidden="true" />
            </div>

            <div className="eco-current-split">
              <div className="eco-current-col home-reveal">
                <p className="eco-col-header">Building Now</p>
                <div className="eco-col-items">
                  {BUILDING_NOW.map((item) => (
                    <div key={item.name} className="eco-col-item">
                      <p className="eco-col-item__name">{item.name}</p>
                      <p className="eco-col-item__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="eco-current-divider" aria-hidden="true" />

              <div className="eco-current-col home-reveal" style={{ transitionDelay: "200ms" }}>
                <p className="eco-col-header">Emerging Next</p>
                <div className="eco-col-items">
                  {EMERGING_NEXT.map((item) => (
                    <div key={item.name} className="eco-col-item">
                      <p className="eco-col-item__name">{item.name}</p>
                      <p className="eco-col-item__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ══ SECTION 6 — WAYS TO RELATE ═══════════════════════════════ */}
        <section className="eco-relate">
          <div className="container">

            <div className="eco-section-band home-reveal">
              <div className="eco-section-rule" aria-hidden="true" />
              <p className="eco-eyebrow">You Are Invited</p>
              <h2 className="eco-section-title eco-section-title--narrow">Ways To Relate</h2>
              <p className="eco-relate-intro">
                HOME is built through relationships. The ecosystem brings together people with different capabilities, ambitions, resources, and perspectives.
                There is no single way to participate in the world we are building. What matters is the relationship, the shared purpose, and what becomes possible when we build together.
              </p>
              <div className="eco-section-rule" aria-hidden="true" />
            </div>

            <div className="eco-pathways">
              {PATHWAYS.map((pathway, i) => (
                <div
                  key={pathway.condition}
                  className="eco-pathway home-reveal"
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <p className="eco-pathway__body">
                    <em className="eco-pathway__condition">{pathway.condition}:</em>{" "}
                    {pathway.body}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ══ SECTION 7 — CLOSING NOTE ══════════════════════════════════ */}
        <section className="eco-closing home-reveal">
          <div className="eco-closing__glow" aria-hidden="true" />
          <p className="eco-closing__title">
            HOME is an institution built through people, enterprises, capital, places, and relationships, each contributing to a world in which human life can become more interconnected, more prosperous, and more full.
          </p>
          <p className="eco-closing__coda">
            Life is a family, not a marketplace.
          </p>
        </section>

      </div>
    </main>
  );
}
