"use client";

import Link from "next/link";
import { useEffect } from "react";

 // ── Story-body formatting ───────────────────────────────────────────────────
 // Formatting is deliberately opt-in so existing plain-text stories keep the
 // exact paragraph treatment they already have.

 function renderInlineFormatting(value, keyPrefix) {
   const parts = value.split(/(\*\*.+?\*\*|\*[^*]+?\*)/g);

   return parts.map((part, index) => {
     if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
       return <strong key={keyPrefix + "-bold-" + index}>{part.slice(2, -2)}</strong>;
     }

     if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
       return <em key={keyPrefix + "-italic-" + index}>{part.slice(1, -1)}</em>;
     }

     return part;
   });
 }

 function parseStoryBlocks(body) {
   const entries = Array.isArray(body) ? body : [];
   const blocks = [];

   for (let i = 0; i < entries.length; i += 1) {
     const entry = typeof entries[i] === "string" ? entries[i] : String(entries[i] ?? "");

     // A large statement is enclosed by two explicit ::: markers. If the
     // closing marker is missing, the opening marker remains ordinary text.
     if (entry === ":::large") {
       const closingIndex = entries.indexOf(":::", i + 1);

       if (closingIndex > i + 1) {
         blocks.push({
           type: "large",
           content: entries.slice(i + 1, closingIndex).map((item) =>
             typeof item === "string" ? item : String(item ?? "")
           ),
         });
         i = closingIndex;
         continue;
       }
     }

     if (entry === "---") {
       blocks.push({ type: "divider" });
       continue;
     }

     if (entry.startsWith("### ")) {
       blocks.push({ type: "heading3", content: entry.slice(4) });
       continue;
     }

     if (entry.startsWith("## ")) {
       blocks.push({ type: "heading2", content: entry.slice(3) });
       continue;
     }

     if (entry.startsWith("> ")) {
       blocks.push({ type: "quote", content: entry.slice(2) });
       continue;
     }

     blocks.push({ type: "paragraph", content: entry });
   }

   return blocks;
 }

 function StoryBody({ body }) {
   const blocks = parseStoryBlocks(body);

   return (
     <div style={{ maxWidth: "65ch", margin: "0 auto" }}>
       {blocks.map((block, i) => {
         const revealStyle = { transitionDelay: (i * 60) + "ms" };
         const key = "story-block-" + i;

         if (block.type === "divider") {
           return (
             <hr
               key={key}
               className="story-body-divider home-reveal"
               aria-hidden="true"
               style={revealStyle}
             />
           );
         }

         if (block.type === "heading2" || block.type === "heading3") {
           const Heading = block.type === "heading2" ? "h2" : "h3";
           const levelClass = block.type === "heading2" ? "story-body-heading--h2" : "story-body-heading--h3";

           return (
             <Heading
               key={key}
               className={"story-body-heading " + levelClass + " home-reveal"}
               style={revealStyle}
             >
               {renderInlineFormatting(block.content, key)}
             </Heading>
           );
         }

         if (block.type === "quote") {
           return (
             <blockquote
               key={key}
               className="story-body-quote home-reveal"
               style={revealStyle}
             >
               <p>{renderInlineFormatting(block.content, key)}</p>
             </blockquote>
           );
         }

         if (block.type === "large") {
           return (
             <div
               key={key}
               className="story-body-large home-reveal"
               style={revealStyle}
             >
               {block.content.map((line, lineIndex) => (
                 <p key={key + "-line-" + lineIndex}>
                   {renderInlineFormatting(line, key + "-line-" + lineIndex)}
                 </p>
               ))}
             </div>
           );
         }

         return (
           <p
             key={key}
             className="home-reveal story-body-paragraph"
             style={{
               fontFamily: "Inter, sans-serif",
               fontSize: "1.05rem",
               lineHeight: 1.75,
               color: "var(--text)",
               marginBottom: "1.75rem",
               transitionDelay: (i * 60) + "ms",
             }}
           >
             {renderInlineFormatting(block.content, key)}
           </p>
         );
       })}
     </div>
   );
 }


export default function StoryArticleClient({ story, related }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("home-revealed");
            observer.unobserve(e.target);
          }
        });
      },
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 }
    );
    document.querySelectorAll(".home-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const [year, month, day] = story.publishedDate.split("-").map(Number);

const formattedDate = new Date(year, month - 1, day).toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

  return (
    <main style={{ position: "relative", minHeight: "100vh" }}>
      <div className="home-grain" aria-hidden="true" />
      <div className="home-bloom-cool" aria-hidden="true" style={{ top: "-5vh", left: "-10vw" }} />
      <div className="home-bloom-warm" aria-hidden="true" style={{ top: "35vh", right: "-5vw" }} />
      <div className="home-bloom-gold" aria-hidden="true" style={{ bottom: "5vh", left: "10vw" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "var(--max-width)", margin: "0 auto", padding: "2rem 2rem 8rem" }}>

        {/* Back link */}
        <div style={{ paddingTop: "2rem" }}>
          <Link href="/stories" style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.8rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--gold)",
            opacity: 0.75,
          }}>
            ← Back to Stories
          </Link>
        </div>

        {/* Article header */}
        <header style={{ textAlign: "center", maxWidth: "65ch", margin: "4rem auto 0" }}>
          <p className="home-reveal" style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--gold)",
            opacity: 0.7,
            marginBottom: "1.5rem",
          }}>
            {story.category}
          </p>

          <h1 className="home-reveal" style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 600,
            lineHeight: 1.2,
            color: "var(--ink)",
            maxWidth: "24ch",
            margin: "0 auto 1.5rem",
          }}>
            {story.title}
          </h1>

          <p className="home-reveal" style={{
            fontFamily: "Inter, sans-serif",
            fontStyle: "italic",
            fontSize: "0.9rem",
            color: "var(--gold)",
            opacity: 0.7,
            marginBottom: "4rem",
          }}>
            {story.byline} · {formattedDate} · {story.readTime}
          </p>
        </header>

        {/* Hero image — natural aspect ratio, gradient border */}
        {story.heroImage && (
          <div className="home-reveal story-article-hero">
            <img
              src={story.heroImage}
              alt={story.title}
              className="story-article-hero__img"
            />
          </div>
        )}

        {/* Body — supports plain paragraphs and optional editorial formatting markers */}
        <StoryBody body={story.body} />

        {/* Hairline divider */}
        <div className="home-reveal" style={{
          maxWidth: "360px",
          margin: "4rem auto",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
        }} />

        {/* More Stories */}
        {related.length > 0 && (
          <section className="home-reveal" style={{ maxWidth: "860px", margin: "0 auto" }}>
            <p style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--gold)",
              opacity: 0.65,
              textAlign: "center",
              marginBottom: "2.5rem",
            }}>
              More Stories
            </p>
            <div className="story-more-grid">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/stories/${rel.slug}`}
                  className="story-more-card"
                  aria-label={`Read "${rel.title}"`}
                >
                  <div className="story-more-card__image">
                    {rel.heroImage && (
                      <img
                        src={rel.heroImage}
                        alt={rel.title}
                      />
                    )}
                  </div>
                  <div className="story-more-card__body">
                    <p className="story-more-card__category">{rel.category}</p>
                    <p className="story-more-card__title">{rel.title}</p>
                    <span className="story-more-card__read" aria-hidden="true">Read →</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>
    </main>
  );
}
