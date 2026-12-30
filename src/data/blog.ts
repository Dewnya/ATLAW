/* ----------------------------------------------------------------------------
   ATLAW — Blog Posts (Auto Accidents & Michigan No-Fault)

   Only firm-approved posts belong in `blogPosts`. Each post includes a
   45–60 word AEO direct-answer summary, structured H2/H3 blocks, optional
   FAQs (rendered with FAQPage JSON-LD), and verified internal links.
   Published posts are automatically prerendered and added to sitemap.xml
   via src/entry-server.tsx. Newest first.
---------------------------------------------------------------------------- */

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] };

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogInternalLink {
  label: string;
  href: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  /** ISO date, e.g. "2026-12-21" — used for BlogPosting schema + sorting. */
  date: string;
  /** Human display date, e.g. "December 21, 2026". */
  dateDisplay: string;
  readTime: string;
  author: string;
  reviewedBy?: string;
  excerpt: string;
  /** 45–60 word AEO direct-answer lead displayed at the top of the post. */
  directAnswer: string;
  image?: string;
  body: BlogBlock[];
  faqs?: BlogFaq[];
  relatedLinks: BlogInternalLink[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "michigan-no-fault-insurance-chiropractor-after-car-accident",
    title: "Does Michigan No-Fault Insurance Cover Chiropractor Visits After a Car Accident?",
    seoTitle: "Does Michigan No-Fault Cover a Chiropractor After a Car Accident?",
    seoDescription:
      "Learn how Michigan No-Fault PIP covers a chiropractor after a car accident under MCL 500.3107, what's covered, costs, and how treatment impacts your claim.",
    category: "Auto Accidents",
    date: "2026-12-30",
    dateDisplay: "December 30, 2026",
    readTime: "6 min read",
    author: "AT Law Group",
    reviewedBy: "Dewnya A. Bazzi, Esq.",
    excerpt:
      "Michigan No-Fault PIP insurance generally covers chiropractic care after a car accident under MCL 500.3107 when treatment is reasonably necessary, crash-related, and within licensed scope.",
    directAnswer:
      "Yes, Michigan No-Fault Personal Injury Protection (PIP) insurance generally covers chiropractic care after a car accident under MCL 500.3107, as long as the treatment is reasonably necessary, related to the crash, and within the chiropractor's current licensed scope of practice. Reimbursement is subject to Michigan's statutory fee schedule, your chosen PIP medical coverage tier, and proper medical documentation.",
    body: [
      {
        type: "heading",
        text: "Should I See a Chiropractor After a Car Accident in Michigan?",
      },
      {
        type: "paragraph",
        text: "Yes, seeing a chiropractor after a car accident can be helpful if you are experiencing neck pain, back stiffness, headaches, or soft-tissue soreness. Many auto accident injuries do not show full symptoms immediately at the scene due to adrenaline. Prompt evaluation creates a clear medical record linking your pain directly to the collision.",
      },
      {
        type: "subheading",
        text: "Doctor or Chiropractor After a Car Accident: Which Should You See First?",
      },
      {
        type: "paragraph",
        text: "If you have severe pain, dizziness, numbness, loss of consciousness, or suspect a fracture or concussion, go to an emergency room or urgent care doctor first to rule out life-threatening injuries. Once urgent conditions are ruled out, a licensed chiropractor can often help manage ongoing musculoskeletal pain, spinal misalignment, and mobility issues. In Michigan No-Fault claims, combining a primary care or urgent care evaluation with follow-up chiropractic care typically strengthens your documentation.",
      },
      {
        type: "heading",
        text: "How Does Michigan No-Fault PIP Cover Chiropractic Care? (MCL 500.3107)",
      },
      {
        type: "paragraph",
        text: 'Under Michigan\'s No-Fault Act (MCL 500.3107), PIP insurance pays for all "reasonably necessary products, services, and accommodations" for an injured person\'s care, recovery, or rehabilitation. For chiropractic care, MCL 500.3107b outlines the statutory limits on reimbursement.',
      },
      {
        type: "paragraph",
        text: "Note that the older January 1, 2009 scope-of-practice limit only applies to chiropractic services rendered before July 2, 2021 (following Michigan's 2020 amendment). Today, for an auto insurer to pay your chiropractor bill after a car accident, the treatment generally needs to be:",
      },
      {
        type: "list",
        items: [
          "Reasonably necessary for your care, recovery, or rehabilitation",
          "Related to the auto accident",
          "Within the chiropractor's current licensed scope of practice under Michigan law",
          "Subject to the statutory fee schedule (MCL 500.3157) and your selected PIP medical coverage level",
        ],
      },
      {
        type: "paragraph",
        text: "That typically includes physical examinations and evaluations related to the spine and nervous system, manual spinal adjustments and manipulations, diagnostic X-rays or imaging related to the spine, and other physical measures or therapies within a chiropractor's current licensed scope. For a full breakdown of how Michigan's six PIP medical coverage tiers affect your overall benefit limits, see our Michigan No-Fault Insurance Guide.",
      },
      {
        type: "heading",
        text: "Can You See a Chiropractor and a Physical Therapist at the Same Time?",
      },
      {
        type: "paragraph",
        text: "Yes. Michigan No-Fault does not make you choose between chiropractic care and physical therapy. Under MCL 500.3107, each type of treatment can be covered when it is reasonably necessary for your care, recovery, or rehabilitation and related to the crash. Insurers sometimes question overlapping treatment as duplicative, so it helps when each provider documents what they are treating and why.",
      },
      {
        type: "paragraph",
        text: '"One of the biggest misconceptions I see with my clients is that they think they cannot have chiropractic services and physical therapy at the same time. It\'s important to get an attorney and treaters who understand what the law will actually pay for and when. The goal is to get better as fast as possible and get all your bills paid!" — Dewnya A. Bazzi, Esq., Principal Attorney, AT Law Group',
      },
      {
        type: "heading",
        text: "What Is the Cost of a Chiropractor After a Car Accident?",
      },
      {
        type: "paragraph",
        text: "If your Michigan No-Fault PIP policy covers your care, your out-of-pocket cost for eligible chiropractic visits is typically minimal or zero, up to your selected PIP medical limit (Unlimited, $500,000, $250,000, $250,000 with exclusions, or $50,000 for Medicaid enrollees; Medicare enrollees may opt out). Under Michigan's provider fee schedule (MCL 500.3157), eligible services are generally reimbursed at 190% of Medicare (or 52.5% of the provider's January 2019 charge for non-Medicare services), and providers may not bill you for the difference. If you opted out of PIP medical coverage or exceed your selected limit, your health insurance or personal funds may have to cover the balance.",
      },
      {
        type: "paragraph",
        text: "Always confirm that the chiropractic clinic accepts Michigan auto insurance billing and understands the statutory fee schedule limits. Keeping a record of every visit, billing statement, and referral helps prevent surprise bills later. To understand how different auto policies interact with medical bills, visit our Car Accident Insurance resource page.",
      },
      {
        type: "heading",
        text: "How Long Should You Go to a Chiropractor After an Accident?",
      },
      {
        type: "paragraph",
        text: "There is no fixed number of visits that applies to every crash victim. How long you should see a chiropractor after a car accident depends on the severity of your injuries, your recovery progress, and your doctor's treatment plan.",
      },
      {
        type: "list",
        items: [
          "Mild soft-tissue injuries: Often require a few weeks of regular visits before tapering off.",
          "Moderate neck or back injuries (such as whiplash): May require several weeks to a few months of consistent care alongside physical therapy or specialist follow-ups.",
        ],
      },
      {
        type: "paragraph",
        text: "Consistency matters for both your health and your claim. Long gaps in treatment give auto insurance adjusters an opening to argue that your injuries were minor or unrelated to the accident.",
      },
      {
        type: "heading",
        text: "Can a Chiropractor After a Car Accident Affect Your Settlement?",
      },
      {
        type: "paragraph",
        text: "Yes. Consistent, well-documented chiropractic care can help support both your PIP benefit claim and any potential third-party pain-and-suffering claim under MCL 500.3135. Adjusters and defense attorneys look at objective medical findings, diagnostic imaging, and treatment notes to evaluate the extent of an injury.",
      },
      {
        type: "paragraph",
        text: "To pursue a third-party pain-and-suffering claim under MCL 500.3135, Michigan law generally requires proving that the crash caused a serious impairment of body function (or death or permanent serious disfigurement). A chiropractor alone usually cannot diagnose every serious injury, so if pain persists or worsens after a few weeks, following up with a medical doctor (MD/DO), orthopedic specialist, or neurologist is important.",
      },
      {
        type: "paragraph",
        text: "Remember that under MCL 500.3145(1), Michigan generally imposes a one-year deadline to file suit for unpaid No-Fault benefits unless written notice of injury is given or benefits were paid within that year. Michigan also enforces a one-year-back rule on unpaid medical bills (MCL 500.3145(2)), though under MCL 500.3145(3) the clock is generally tolled from the date you submit a specific claim for payment until the insurer formally denies it, provided you pursue the claim with reasonable diligence.",
      },
      {
        type: "heading",
        text: "Talk to a Michigan Car Accident Attorney",
      },
      {
        type: "paragraph",
        text: "If your auto insurer has denied, delayed, or cut off your chiropractic benefits, or you were seriously injured and want to know whether you can recover from the other driver, call (313) 406-7606 or contact AT Law Group to start your free case review. We welcome clients to our Dearborn office for a consultation, and if you are unable to visit, home or hospital visits can be arranged as needed. The first conversation is free, in English, Arabic, French, Mandarin, Urdu, or Spanish, and there is no fee unless we recover money for you.",
      },
      {
        type: "paragraph",
        text: "This article is general information about Michigan law as of December 2026; it is not legal advice for your situation. Results depend on the facts of each case, and past results do not guarantee a future outcome.",
      },
    ],
    faqs: [
      {
        question: "Can you go to a chiropractor after a car accident without a referral?",
        answer:
          "Yes. In Michigan, you can generally see a licensed chiropractor directly after a car accident without a referral from a primary care doctor, though having an initial ER or doctor visit helps create a stronger overall medical record.",
      },
      {
        question: "How many times should I go to a chiropractor after an accident?",
        answer:
          "The number of visits depends entirely on your injury and how your body responds to treatment. Follow a licensed provider's written care plan rather than an arbitrary number, and keep every appointment documented.",
      },
      {
        question: "Can I get chiropractic care and physical therapy at the same time under Michigan No-Fault?",
        answer:
          "Yes. Michigan No-Fault PIP can cover chiropractic care and physical therapy at the same time when both are reasonably necessary and related to the crash. Insurers sometimes challenge overlapping treatment as duplicative, so make sure each provider documents what they are treating and why.",
      },
      {
        question: "Is massage a part of chiropractic care after an accident in Michigan?",
        answer:
          "Massage done as part of treatment within the chiropractor's licensed scope can be covered under Michigan No-Fault PIP if it is reasonably necessary and crash-related, subject to the statutory fee schedule and your PIP coverage level. However, standalone massage billed separately is often challenged by insurers.",
      },
      {
        question: "Can a personal injury chiropractor help your case?",
        answer:
          "Yes, a chiropractor experienced with Michigan auto accidents typically understands how to document crash-related injuries properly and bill under No-Fault guidelines. However, always prioritize medical quality and transparency over clinics that push unnecessary treatments.",
      },
    ],
    relatedLinks: [
      {
        label: "Michigan No-Fault Insurance Guide",
        href: "/resources/michigan-no-fault-guide",
      },
      {
        label: "Car Accident Insurance",
        href: "/personal-injury/car-accident-insurance",
      },
    ],
  },
];

export const blogBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((p) => p.slug === slug);
