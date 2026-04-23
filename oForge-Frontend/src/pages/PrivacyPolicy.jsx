import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  Database,
  Eye,
  Globe,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  Mail,
  FileText,
  AlertTriangle,
} from "lucide-react";

const sectionsData = [
  {
    id: "overview",
    title: "1. Overview",
    icon: FileText,
    content: [
      "This Privacy Policy explains how oForge collects, uses, stores, and protects your personal information when you use our platform.",
      "By accessing or using oForge, you agree to the practices described in this Privacy Policy.",
      "If you do not agree with this policy, please discontinue use of the platform.",
    ],
  },
  {
    id: "collect",
    title: "2. Information We Collect",
    icon: Database,
    content: [
      "Account Information: name, email, username, college, academic year, and profile details you provide during registration.",
      "Platform Activity: project posts, proposals, team interactions, chats, comments, and collaboration metadata.",
      "Technical Data: device/browser type, IP address, log data, pages visited, and usage analytics for performance and security.",
      "Optional Information: links to GitHub/portfolio and other profile fields you choose to share.",
    ],
  },
  {
    id: "use",
    title: "3. How We Use Information",
    icon: Eye,
    content: [
      "To provide and improve oForge features, including project discovery, proposal workflows, and team collaboration tools.",
      "To personalize user experience such as skill-based recommendations, relevant feeds, and useful content suggestions.",
      "To maintain safety, detect abuse/spam, prevent fraud, and enforce platform policies.",
      "To communicate important updates, policy changes, account notifications, and support responses.",
    ],
  },
  {
    id: "sharing",
    title: "4. Data Sharing & Disclosure",
    icon: Globe,
    content: [
      "We do not sell your personal information to third parties.",
      "We may share limited data with trusted service providers (hosting, analytics, security, communication tools) strictly to operate the platform.",
      "We may disclose information if required by law, legal process, or to protect platform rights, users, and community safety.",
      "If oForge is involved in a merger, acquisition, or restructuring, user data may be transferred as part of that transaction, subject to applicable safeguards.",
    ],
  },
  {
    id: "retention",
    title: "5. Data Retention",
    icon: Database,
    content: [
      "We retain personal information only as long as needed for legitimate platform, legal, and security purposes.",
      "Some information may remain in backups/logs for limited periods even after account deletion requests.",
      "Aggregated or anonymized analytics data may be retained for product insights and system improvement.",
    ],
  },
  {
    id: "security",
    title: "6. Security Measures",
    icon: Lock,
    content: [
      "We use reasonable technical and organizational safeguards to protect personal information against unauthorized access, alteration, disclosure, or destruction.",
      "Despite our efforts, no online system is completely secure; users should also maintain strong passwords and account hygiene.",
      "Please report suspected security incidents to our support/legal contact immediately.",
    ],
  },
  {
    id: "rights",
    title: "7. Your Rights & Choices",
    icon: ShieldCheck,
    content: [
      "You may update or correct your profile information from account settings where available.",
      "You may request access, correction, or deletion of your personal data, subject to legal and operational constraints.",
      "You may opt out of non-essential communications while still receiving critical account/security notifications.",
    ],
  },
  {
    id: "children",
    title: "8. Children’s Privacy",
    icon: AlertTriangle,
    content: [
      "oForge is intended for students and users who meet the minimum legal age requirements in their jurisdiction.",
      "We do not knowingly collect personal data from children where prohibited by law.",
      "If you believe data was submitted in violation of this section, contact us for review and removal.",
    ],
  },
  {
    id: "changes",
    title: "9. Changes to this Policy",
    icon: FileText,
    content: [
      "We may update this Privacy Policy from time to time based on legal, product, or operational changes.",
      "Material changes will be reflected via updated Effective Date and, where appropriate, in-platform notice.",
      "Continued use of oForge after updates indicates acceptance of the revised policy.",
    ],
  },
  {
    id: "contact",
    title: "10. Contact Us",
    icon: Mail,
    content: [
      "For privacy-related concerns, data requests, or policy clarifications, contact us at legal@oforge.app.",
      "For general support requests, use the official support channels available on the platform.",
    ],
  },
];

const PrivacyPolicy = () => {
  const [openSection, setOpenSection] = useState("overview");
  const [consent, setConsent] = useState(false);

  const effectiveDate = useMemo(() => {
    const d = new Date();
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }, []);

  return (
    <main className="bg-white min-h-screen" data-testid="privacy-page">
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
            Privacy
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
                Privacy Policy
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-zinc-900">
              Privacy for people who build.
            </h1>

            <p className="mt-5 text-zinc-600 text-base sm:text-lg leading-relaxed">
              We designed oForge for serious collaboration, and that includes
              responsible data practices. This policy explains what we collect,
              why we collect it, and the choices you have.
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
                  Scope
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-900">
                  Platform & Services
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
                  Privacy or data request?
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

          {/* Content */}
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

            {/* Consent box */}
            <div className="mt-6 rounded-md border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-600"
                />
                <span className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  By continuing you agree to our{" "}
                  <Link
                    to="/terms"
                    className="text-emerald-700 hover:text-emerald-800 underline"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="text-emerald-700 hover:text-emerald-800 underline"
                  >
                    Privacy Policy
                  </Link>.
                </span>
              </label>

              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <button
                  disabled={!consent}
                  className={`px-5 py-2.5 rounded-md text-sm font-medium transition ${
                    consent
                      ? "bg-zinc-900 text-white hover:bg-emerald-700"
                      : "bg-zinc-200 text-zinc-500 cursor-not-allowed"
                  }`}
                >
                  I Understand & Continue
                </button>

                <Link
                  to="/terms"
                  className="px-5 py-2.5 rounded-md border border-zinc-300 text-sm font-medium text-zinc-700 hover:text-zinc-900 hover:border-zinc-900 transition text-center"
                >
                  Read Terms of Service
                </Link>
              </div>
            </div>

            <p className="text-xs text-zinc-500 font-mono uppercase tracking-[0.14em]">
              Last reviewed: {effectiveDate}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;