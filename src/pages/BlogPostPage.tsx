import { useParams, Navigate } from "react-router-dom";
import SEO from "@/components/SEO";
import { BLOG_POSTS } from "@/data/blogData";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import { Calendar, Clock, User, ArrowLeft, Tag, CheckCircle2 } from "lucide-react";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "image": post.imageSrc,
      "datePublished": post.publishDate,
      "author": {
        "@type": "Person",
        "name": post.author,
        "jobTitle": post.authorTitle
      },
      "publisher": {
        "@type": "Organization",
        "name": "AS Polychem (India) LLP",
        "logo": {
          "@type": "ImageObject",
          "url": "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796835548860-vy29frno.jpg"
        }
      },
      "url": `https://aspolychem.org/blog/${post.slug}`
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": post.title,
          "item": `https://aspolychem.org/blog/${post.slug}`
        }
      ]
    }
  ];

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <SEO
        title={`${post.title} | AS Polychem Technical Blog`}
        description={post.excerpt}
        canonical={`https://aspolychem.org/blog/${post.slug}`}
        keywords={post.tags.join(", ")}
        ogType="article"
        ogImage={post.imageSrc}
        schema={schema}
      />

      {/* Hero / Article Header */}
      <article className="pt-[clamp(6rem,14svh,8rem)] pb-[var(--section-space)] bg-background text-foreground">
        <div className="mx-auto w-[var(--container)] max-w-[54rem]">
          {/* Back link */}
          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-accent transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Technical Insights
          </a>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <span>{post.category}</span>
          </div>

          <h1 className="text-[length:min(var(--text-h1),8vw)] font-[family-name:var(--font-heading)] font-bold leading-[1.08] tracking-tight text-balance">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-6 py-4 border-y border-border/40 text-xs font-mono text-muted-foreground">
            <div className="flex items-center gap-2 text-foreground font-semibold">
              <User className="w-4 h-4 text-accent" />
              <span>{post.author} ({post.authorTitle})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-accent" />
              <span>{post.publishDate}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-accent" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="my-8 overflow-hidden rounded-[var(--radius-card)] border border-border/50 bg-card/60 p-2 shadow-2xl">
            <div className="relative aspect-[21/9] w-full overflow-hidden rounded-[calc(var(--radius-card)-0.25rem)]">
              <img
                src={post.imageSrc}
                alt={post.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Article Excerpt */}
          <div className="p-6 rounded-2xl bg-card/50 border border-border/60 text-lg leading-relaxed text-foreground font-medium mb-10">
            {post.excerpt}
          </div>

          {/* Article Content Sections */}
          <div className="space-y-10 text-base leading-relaxed text-muted-foreground">
            {post.content.map((sec, i) => (
              <section key={i} className="space-y-4">
                <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-bold text-foreground tracking-tight">
                  {sec.heading}
                </h2>
                {sec.body.map((para, pIdx) => (
                  <p key={pIdx} className="text-[length:var(--text-body)] leading-relaxed text-pretty">
                    {para}
                  </p>
                ))}

                {sec.subsections && sec.subsections.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 pt-4">
                    {sec.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="p-5 rounded-xl bg-card/40 border border-border/50">
                        <h3 className="text-base font-bold text-foreground mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                          {sub.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {sub.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Tags */}
          <div className="mt-12 pt-6 border-t border-border/40 flex flex-wrap items-center gap-2">
            <Tag className="w-4 h-4 text-accent" />
            {post.tags.map((t, idx) => (
              <span key={idx} className="px-3 py-1 rounded-full bg-accent/10 text-accent font-mono text-xs font-semibold border border-accent/20">
                #{t}
              </span>
            ))}
          </div>

          {/* Author Callout */}
          <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-card/80 to-card/40 border border-border/60 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold font-mono text-lg shrink-0">
              ASP
            </div>
            <div>
              <h3 className="font-bold text-foreground text-sm">{post.author}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                AS Polychem Technical Compounding Desk. 27+ years of chemical supply expertise for footwear sole manufacturers across Pan India from Agra Office & Kanpur Office.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-12 bg-background/50 border-t border-border/40">
          <div className="mx-auto w-[var(--container)] max-w-[54rem]">
            <h2 className="text-[length:var(--text-h2)] font-bold text-foreground mb-6">Related Technical Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rPost) => (
                <a
                  key={rPost.slug}
                  href={`/blog/${rPost.slug}`}
                  className="card p-5 rounded-xl bg-card/60 border border-border/60 hover:border-accent/40 transition-colors block"
                >
                  <span className="font-mono text-xs text-accent font-semibold block mb-2">{rPost.category}</span>
                  <h3 className="text-sm font-bold text-foreground line-clamp-2 mb-2">{rPost.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{rPost.excerpt}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <div id="contact">
        <ContactDarkFormCardTerminal
          label="Inquire About This Technical Formulation"
          title="Speak with AS Polychem Compounding Specialists"
          description="Request product samples, technical datasheets (TDS), or compounding assistance based on this article. Agra Office & Kanpur Office."
        />
      </div>
    </>
  );
}
