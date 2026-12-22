import { Link } from "react-router-dom";
import { Breadcrumbs } from "../components/ATLAW/Breadcrumbs";
import { Header } from "../components/ATLAW/Header";
import { Footer } from "../components/ATLAW/Footer";
import { PageMeta } from "../components/ATLAW/PageMeta";
import { IntakeFormSection } from "../components/ATLAW/IntakeFormSection";
import { blogPosts } from "../data/blog";
import "./PersonalInjury.css";

const GOLD = "#C6A257";
const DEEP_NAVY = "#0B1220";
const INK = "#0F172A";
const STONE = "#64748B";
const NAVY_GRAD = "linear-gradient(135deg, #0B1220 0%, #14223B 100%)";

const ArrowRight = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={`h-[14px] w-[14px] transition-transform duration-300 ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      d="M5 12h14M13 5l7 7-7 7"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.6}
    />
  </svg>
);

export const BlogPage = (): JSX.Element => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <PageMeta
        title="Michigan Personal Injury & No-Fault Blog | ATLAW"
        description="Plain-English answers to Michigan auto accident, No-Fault PIP, and personal injury claim questions from the Dearborn attorneys at AT Law Group, PLLC."
        canonical="/blog"
      />
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section
          aria-labelledby="blog-hero-title"
          className="relative w-full overflow-hidden"
          style={{ background: NAVY_GRAD }}
        >
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Blog" }]} />
          <div className="relative mx-auto w-full max-w-[1280px] px-5 pt-14 pb-16 sm:px-8 md:px-14 md:pt-18 md:pb-20 lg:px-16">
            <p
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em]"
              style={{ color: GOLD }}
            >
              ATLAW Legal Insights
            </p>
            <h1
              className="mt-4 max-w-[780px] font-serifDisplay font-normal tracking-[-0.02em] text-white"
              id="blog-hero-title"
              style={{
                fontSize: "clamp(36px, 4.6vw, 58px)",
                lineHeight: "1.08",
              }}
            >
              Michigan Injury &amp; No-Fault{" "}
              <span style={{ color: GOLD }}>Blog.</span>
            </h1>
            <p className="mt-5 max-w-[600px] font-sans text-[16px] leading-[1.65] text-white/75">
              Focused, statute-backed answers to the post-accident questions Michigan drivers and injured families ask most.
            </p>
          </div>
        </section>

        {/* Post List */}
        <section aria-label="Blog articles" className="w-full bg-white">
          <div className="mx-auto w-full max-w-[960px] px-5 py-16 sm:px-8 md:px-14 md:py-20">
            {blogPosts.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-8 md:p-10">
                <p
                  className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em]"
                  style={{ color: GOLD }}
                >
                  Launching Soon
                </p>
                <h2
                  className="mt-3 font-serifDisplay text-[28px] font-normal leading-[1.2]"
                  style={{ color: INK }}
                >
                  Our Michigan No-Fault &amp; Auto Accident series is on the way.
                </h2>
                <p
                  className="mt-3 max-w-[640px] font-sans text-[15px] leading-[1.65]"
                  style={{ color: STONE }}
                >
                  While our first articles are finalized with our attorneys, explore our comprehensive Michigan No-Fault guide and post-accident checklist below.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    to="/resources/michigan-no-fault-guide"
                    className="inline-flex items-center gap-2 rounded-md px-5 py-3 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: DEEP_NAVY }}
                  >
                    Michigan No-Fault Guide
                    <ArrowRight />
                  </Link>
                  <Link
                    to="/resources/what-to-do-after-an-accident"
                    className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors hover:border-slate-500"
                    style={{ color: INK }}
                  >
                    What to Do After an Accident
                    <ArrowRight />
                  </Link>
                </div>
              </div>
            ) : (
              <ul className="flex flex-col divide-y divide-slate-200">
                {blogPosts.map((post) => (
                  <li key={post.slug} className="py-8 first:pt-0 last:pb-0">
                    <Link
                      className="group flex flex-col gap-3 transition-colors"
                      to={`/blog/${post.slug}`}
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]">
                        <span style={{ color: GOLD }}>{post.category}</span>
                        <span aria-hidden="true" style={{ color: STONE }}>
                          &bull;
                        </span>
                        <span style={{ color: STONE }}>{post.dateDisplay}</span>
                        <span aria-hidden="true" style={{ color: STONE }}>
                          &bull;
                        </span>
                        <span style={{ color: STONE }}>{post.readTime}</span>
                      </div>
                      <h2
                        className="font-serifDisplay font-normal leading-[1.2] tracking-[-0.015em] transition-colors group-hover:text-[#0B1220]"
                        style={{
                          color: INK,
                          fontSize: "clamp(24px, 2.5vw, 32px)",
                        }}
                      >
                        {post.title}
                      </h2>
                      <p
                        className="max-w-[700px] font-sans text-[15px] leading-[1.65]"
                        style={{ color: STONE }}
                      >
                        {post.excerpt}
                      </p>
                      <span
                        className="mt-1 inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.16em]"
                        style={{ color: DEEP_NAVY }}
                      >
                        Read article
                        <ArrowRight className="group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <IntakeFormSection />
      </main>
      <Footer />
    </div>
  );
};
