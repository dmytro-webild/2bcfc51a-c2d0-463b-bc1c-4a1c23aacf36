import SEO from "@/components/SEO";
import { BLOG_POSTS } from "@/data/blogData";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import { BookOpen, Clock, Calendar, User, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "AS Polychem Technical Compounding Blog",
      "description": "Technical B2B guides and insights for footwear sole compounding, rubber processing, anti-moisture additives, and polymer selection.",
      "url": "https://aspolychem.org/blog",
      "blogPost": BLOG_POSTS.map((post) => ({
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.excerpt,
        "datePublished": post.publishDate,
        "author": {
          "@type": "Organization",
          "name": post.author
        },
        "url": `https://aspolychem.org/blog/${post.slug}`
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://aspolychem.org/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://aspolychem.org/blog"
        }
      ]
    }
  ];

  return (
    <>
      <SEO
        title="Footwear Chemical Compounding Blog & Technical Insights | AS Polychem"
        description="Read expert technical guides on footwear raw material selection, rubber compounding, EVA vs. TPR comparison, anti-moisture additives, and mould release optimization."
        canonical="https://aspolychem.org/blog"
        keywords="footwear chemical blog, rubber compounding guide, EVA vs TPR sole comparison, Pass Microns anti moisture, silicone mould release, AS Polychem insights"
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative pt-[clamp(6rem,14svh,8rem)] pb-[clamp(2.5rem,5vw,4rem)] bg-background text-foreground border-b border-border/40">
        <div className="mx-auto w-[var(--container)] flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <BookOpen className="w-4 h-4" />
            <span>Technical Knowledge Hub & Insights</span>
          </div>
          <h1 className="text-[length:min(var(--text-display),10vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.02] tracking-tight max-w-[16em]">
            AS Polychem Footwear & Polymer Technical Insights
          </h1>
          <p className="mt-5 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground text-pretty">
            In-depth guides, chemical formulation analysis, defect elimination techniques, and compounding recommendations from our polymer engineering desk.
          </p>
        </div>
      </section>

      {/* Article Grid Section */}
      <section className="py-[var(--section-space)] bg-background">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="card p-6 rounded-[var(--radius-card)] bg-card/60 border border-border/60 flex flex-col justify-between group transition-all duration-300 hover:border-accent/40"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[calc(var(--radius-card)-0.25rem)] mb-5">
                    <img
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-md px-3 py-1 rounded-full text-accent font-mono text-xs font-semibold border border-border/50">
                      {post.category}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-accent" /> {post.publishDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-accent" /> {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-[length:var(--text-h3)] font-bold text-foreground mb-3 group-hover:text-accent transition-colors leading-tight">
                    <a href={`/blog/${post.slug}`}>
                      {post.title}
                    </a>
                  </h2>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                    <User className="w-3.5 h-3.5 text-accent" />
                    <span>{post.author}</span>
                  </div>
                  <a
                    href={`/blog/${post.slug}`}
                    className="btn-secondary text-xs min-h-[2.25rem] px-4 inline-flex items-center gap-1.5"
                  >
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div id="contact">
        <ContactDarkFormCardTerminal
          label="Have a Technical Compounding Question?"
          title="Connect directly with our polymer engineers"
          description="Request custom compounding advice, datasheets, or material samples for your footwear production line."
        />
      </div>
    </>
  );
}
