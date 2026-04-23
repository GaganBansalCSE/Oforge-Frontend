import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FileText,
  ChevronDown,
  ChevronUp,
  Mail,
  Scale,
  AlertTriangle,
  Sparkles,
  ArrowLeft,
} from "lucide-react";

const sectionsData = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    icon: FileText,
    content: [
      "By accessing or using oForge, you confirm that you have read, understood, and agreed to be bound by these Terms of Service and our Privacy Policy.",
      "These Terms apply to all users, including visitors, registered users, project owners, collaborators, and contributors.",
      "If you do not agree with any part of these Terms, you must discontinue use of the platform immediately.",
    ],
  },
  {
    id: "eligibility",
    title: "2. Eligibility & Account Responsibility",
    icon: ShieldCheck,
    content: [
      "You must provide accurate information during signup, including your name, college, academic year, and relevant profile details.",
      "You are responsible for maintaining the confidentiality of your account credentials and for all actions performed under your account.",
      "oForge may suspend or terminate accounts found impersonating others, sharing false credentials, or engaging in malicious activity.",
    ],
  },
  {
    id: "usage",
    title: "3. Acceptable Use of Platform",
    icon: Scale,
    content: [
      "oForge is intended for legitimate collaboration on software, engineering, and technical projects.",
      "You agree not to post spam, plagiarized work, harmful code, misleading project claims, abusive content, or unlawful material.",
      "You must not attempt to exploit, reverse engineer, or interfere with platform integrity, security, or user experience.",
      "Project owners are responsible for transparent scope, role expectations, and fair collaboration practices.",
    ],
  },
  {
    id: "content",
    title: "4. User Content, Ownership & License",
    icon: FileText,
    content: [
      "You retain ownership of content you create and post on oForge (including project descriptions, proposals, documents, and discussions).",
      "By posting content on oForge, you grant us a limited, non-exclusive, worldwide license to host, store, display, and process that content solely for platform functionality, moderation, and improvement.",
      "You are solely responsible for ensuring your content does not violate any third-party rights, including copyright, trademark, confidentiality, or licensing obligations.",
    ],
  },
  {
    id: "pro",
    title: "5. Pro Access & Community Review",
    icon: Sparkles,
    content: [
      "oForge Pro may be granted through quality-based contributions (e.g., technical writeups, case studies, educational posts), as per platform policy.",
      "Pro access decisions are made through internal review systems and may involve editorial or automated evaluation signals.",
      "We reserve the right to revoke Pro status in cases of fraud, plagiarism, abuse, or policy violation.",
    ],
  },
  {
    id: "privacy",
    title: "6. Privacy & Data Handling",
    icon: ShieldCheck,
    content: [
      "Your use of oForge is also governed by our Privacy Policy, which explains how we collect, use, and protect your information.",
      "We implement reasonable safeguards to protect account and platform data; however, no digital system can be guaranteed 100% secure.",
      "You agree to use strong credentials and report suspicious account activity promptly.",
    ],
  },
  {
    id: "termination",
    title: "7. Suspension & Termination",
    icon: AlertTriangle,
    content: [
      "We reserve the right to suspend, restrict, or terminate access to oForge for users who violate these Terms, applicable law, or community safety standards.",
      "In severe cases (including abuse, harassment, fraud, or security threats), actions may be taken without prior notice.",
      "Upon termination, your right to access and use platform services ceases immediately.",
    ],
  },
  {
    id: "liability",
    title: "8. Disclaimer & Limitation of Liability",
    icon: Scale,
    content: [
      'oForge is provided on an "as is" and "as available" basis without warranties of any kind, express or implied.',
      "We do not guarantee uninterrupted availability, complete accuracy of user-generated content, or guaranteed project outcomes.",
      "To the maximum extent permitted by law, oForge and its operators are not liable for any indirect, incidental, special, consequential, or punitive damages arising from use of the platform.",
    ],
  },
  {
    id: "changes",
    title: "9. Changes to Terms",
    icon: FileText,
    content: [
      "We may update these Terms from time to time to reflect product, legal, or policy changes.",
      "Material updates will be posted with a revised Effective Date.",
      "Continued use of oForge after updates means you accept the revised Terms.",
    ],
  },
  {
    id: "law",
    title: "10. Governing Law",
    icon: Scale,
    content: [
      "These Terms shall be governed by and interpreted in accordance with applicable laws of India, without regard to conflict of law principles.",
      "Any disputes arising from these Terms shall be subject to the jurisdiction of competent courts as applicable.",
    ],
  },
];

const TermsOfService = () => {
  const [openSection, setOpenSection] = useState("acceptance");
  const [accepted, setAccepted] = useState(false);

  const effectiveDate = useMemo(() => {
    const d = new Date();
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }, []);

  return (
    <main className="bg-white min-h-screen" data-testid="terms-page">
      {/* Top bar */}
      <section className="border-b border-zinc-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-700 hover:text-zinc-900 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            Legal
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-emerald-200 bg-emerald-50 text-emerald-800 rounded-full px-3 py-1 mb-6">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                Terms of Service
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-zinc-900">
              Clear terms for serious builders.
            </h1>

            <p className="mt-5 text-zinc-600 text-base sm:text-lg leading-relaxed">
              oForge is built for focused student collaboration. These Terms
              explain your rights, responsibilities, and platform policies so
              teams can build with trust and clarity.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-md border border-zinc-200 bg-zinc-50 px-4 py-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  Effective date
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-900">
                  {effectiveDate}
                </div>
              </div>

              <div className="rounded-md border border-zinc-200 bg-zinc-50 px-4 py-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  Platform
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-900">
                  oForge
                </div>
              </div>

              <div className="rounded-md border border-zinc-200 bg-zinc-50 px-4 py-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  Version
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-900">
                  v1.0
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* TOC */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-24">
              <div className="rounded-md border border-zinc-200 overflow-hidden">
                <div className="px-4 py-3 border-b border-zinc-200 bg-zinc-50">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    On this page
                  </div>
                </div>

                <nav className="p-2">
                  {sectionsData.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block px-3 py-2 rounded text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 transition"
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="mt-4 rounded-md border border-dashed border-emerald-300 bg-emerald-50 p-4">
                <p className="text-sm text-emerald-900 leading-relaxed">
                  Need clarification on legal terms?
                </p>
                <a
                  href="mailto:legal@oforge.app"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-emerald-800 hover:text-emerald-900"
                >
                  <Mail className="w-4 h-4" />
                  legal@oforge.app
                </a>
              </div>
            </div>
          </aside>

          {/* Terms content */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-4">
            {sectionsData.map((section) => {
              const Icon = section.icon;
              const isOpen = openSection === section.id;

              return (
                <article
                  id={section.id}
                  key={section.id}
                  className="rounded-md border border-zinc-200 bg-white overflow-hidden scroll-mt-24"
                >
                  <button
                    onClick={() =>
                      setOpenSection((prev) =>
                        prev === section.id ? "" : section.id
                      )
                    }
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-zinc-50 transition"
                  >
                    <div className="flex items-start gap-3 pr-4">
                      <Icon className="w-5 h-5 text-emerald-700 mt-0.5 flex-shrink-0" />
                      <h2 className="font-serif text-xl sm:text-2xl leading-tight text-zinc-900">
                        {section.title}
                      </h2>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-zinc-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-zinc-500 flex-shrink-0" />
                    )}
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 border-t border-zinc-100">
                        <ul className="mt-4 space-y-3">
                          {section.content.map((point, idx) => (
                            <li
                              key={idx}
                              className="text-sm sm:text-base text-zinc-700 leading-relaxed"
                            >
                              <span className="text-emerald-700 mr-2">•</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Agreement box */}
            <div className="mt-6 rounded-md border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-600"
                />
                <span className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  By continuing you agree to our{" "}
                  <Link to="/terms" className="text-emerald-700 hover:text-emerald-800 underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-emerald-700 hover:text-emerald-800 underline">
                    Privacy Policy
                  </Link>.
                </span>
              </label>

              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <button
                  disabled={!accepted}
                  className={`px-5 py-2.5 rounded-md text-sm font-medium transition ${
                    accepted
                      ? "bg-zinc-900 text-white hover:bg-emerald-700"
                      : "bg-zinc-200 text-zinc-500 cursor-not-allowed"
                  }`}
                >
                  I Accept & Continue
                </button>

                <Link
                  to="/privacy"
                  className="px-5 py-2.5 rounded-md border border-zinc-300 text-sm font-medium text-zinc-700 hover:text-zinc-900 hover:border-zinc-900 transition text-center"
                >
                  Read Privacy Policy
                </Link>
              </div>
            </div>

            {/* mini note */}
            <p className="text-xs text-zinc-500 font-mono uppercase tracking-[0.14em]">
              Last reviewed: {effectiveDate}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TermsOfService;