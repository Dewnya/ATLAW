import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "../components/ATLAW/Breadcrumbs";
import { Header } from "../components/ATLAW/Header";
import { Footer } from "../components/ATLAW/Footer";
import { PageMeta } from "../components/ATLAW/PageMeta";
import { IntakeFormSection } from "../components/ATLAW/IntakeFormSection";
import { NotFoundPage } from "./NotFoundPage";
import { blogBySlug } from "../data/blog";
import "./PersonalInjury.css";

const GOLD = "#C6A257";
const DEEP_NAVY = "#0B1220";
const INK = "#0F172A";
const STONE = "#64748B";
const NAVY_GRAD = "linear-gradient(135deg, #0B1220 0%, #14223B 100%)";

export const BlogPostPage = (): JSX.Element => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) return <NotFoundPage />;

  const siteUrl = "https://www.atlawgroup.com";
  const postUrl = `${siteUrl}/blog/${post.slug}`;

  const schema: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription,
      datePublished: post.date,
      dateModified: post.date,
      mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
      author: {
        "@type": "Organization",
        name: post.author,
        url: siteUrl,
      },
      ...(post.reviewedBy
        ? {
            reviewedBy: {
              "@type": "Person",
              name: post.reviewedBy,
              jobTitle: "Principal Attorney",
              worksFor: {
                "@type": "LegalService",
                name: "AT Law Group, PLLC",
                url: siteUrl,
              },
            },
          }
        : {}),
      publisher: {
        "@type": "LegalService",
        name: "AT Law Group, PLLC",
        url: siteUrl,
      },
    },
  ];

  if (post.faqs && post.faqs.length > 0) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <PageMeta
        title={post.seoTitle}
        description={post.seoDescription}
        canonical={`/blog/${post.slug}`}
        schema={schema}
      />
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section
          aria-labelledby="blog-post-title"
          className="relative w-full overflow-hidden"
          style={{ background: NAVY_GRAD }}
        >
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Blog", to: "/blog" },
              { label: post.title },
            ]}
          />
          <div className="relative mx-auto w-full max-w-[960px] px-5 pt-12 pb-14 sm:px-8 md:px-14 md:pt-16 md:pb-18">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[11px] font-semibold uppercase tracking-[0.2em]">
              <span style={{ color: GOLD }}>{post.category}</span>
              <span className="text-white/40">&bull;</span>
              <span className="text-white/75">{post.dateDisplay}</span>
              <span className="text-white/40">&bull;</span>
              <span className="text-white/75">{post.readTime}</span>
            </div>
            <h1
              id="blog-post-title"
              className="mt-4 font-serifDisplay font-normal tracking-[-0.02em] text-white"
              style={{
                fontSize: "clamp(30px, 4vw, 48px)",
                lineHeight: "1.12",
              }}
            >
              {post.title}
            </h1>
           <p className="mt-4 font-sans text-[14px] text-white/70">
              {post.reviewedBy
                ? `Reviewed by ${post.reviewedBy}`
                : `By ${post.author}`}
            </p>
          </div>
        </section>

        {/* Article Body */}
        <article className="mx-auto w-full max-w-[820px] px-5 py-12 sm:px-8 md:py-16">
          {/* AEO Direct-Answer Summary Box */}
          <div
            className="mb-10 rounded-lg border-l-4 bg-slate-50 p-6"
            style={{ borderColor: GOLD }}
          >
            <p
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: DEEP_NAVY }}
            >
              Quick Answer
            </p>
            <p
              className="mt-2 font-sans text-[16px] leading-[1.7]"
              style={{ color: INK }}
            >
              {post.directAnswer}
            </p>
          </div>

          {/* Structured Content Blocks */}
          <div className="space-y-6 font-sans text-[16px] leading-[1.75] text-slate-700">
            {post.body.map((block, i) => {
              if (block.type === "heading") {
                return (
                  <h2
                    key={i}
                    className="pt-4 font-serifDisplay text-[26px] font-normal leading-[1.25]"
                    style={{ color: INK }}
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "subheading") {
                return (
                  <h3
                    key={i}
                    className="pt-2 font-sans text-[19px] font-semibold leading-[1.35]"
                    style={{ color: DEEP_NAVY }}
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "list") {
                return (
                  <ul key={i} className="list-disc space-y-2 pl-6">
                    {block.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={i}>{block.text}</p>;
            })}
          </div>

          {/* FAQ Section */}
          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-12 border-t border-slate-200 pt-10">
              <h2
                className="font-serifDisplay text-[26px] font-normal"
                style={{ color: INK }}
              >
                Frequently Asked Questions
              </h2>
              <div className="mt-6 space-y-6">
                {post.faqs.map((faq, idx) => (
                  <div key={idx} className="rounded-lg border border-slate-200 p-5">
                    <h3
                      className="font-sans text-[16px] font-semibold"
                      style={{ color: DEEP_NAVY }}
                    >
                      {faq.question}
                    </h3>
                    <p
                      className="mt-2 font-sans text-[15px] leading-[1.65]"
                      style={{ color: STONE }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Verified Internal Links */}
          {post.relatedLinks.length > 0 && (
            <aside className="mt-12 rounded-lg border border-slate-200 bg-slate-50/70 p-6">
              <p
                className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: GOLD }}
              >
                Related Michigan Resources
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {post.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="font-sans text-[15px] font-medium underline decoration-[#C6A257] underline-offset-4 hover:text-[#0B1220]"
                      style={{ color: DEEP_NAVY }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </article>

        <IntakeFormSection />
      </main>
      <Footer />
    </div>
  );
};
