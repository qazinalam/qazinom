import Link from "next/link";
import { Mail, ArrowUpRight, MapPin } from "lucide-react";
import { NAV_SECTIONS } from "@/lib/constants";
import { PROFILE } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgba(148,163,184,0.15)] bg-[#080B12]">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#F8FAFC] hover:text-[#38BDF8]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#38BDF8]/40 bg-[#111827] font-mono text-xs font-bold text-[#38BDF8]">
                {PROFILE.monogram}
              </span>
              <span className="font-heading text-base font-bold tracking-wider">
                {PROFILE.brandName}
              </span>
            </Link>
            <p className="mt-3 text-sm font-medium text-[#F8FAFC]">
              {PROFILE.name}
            </p>
            <p className="mt-0.5 text-sm text-[#94A3B8]">
              {PROFILE.brandPositioning}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-xs text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.experienceYears} Experience</span>
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_SECTIONS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
              Connect
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#38BDF8]" />
                  <span>github.com/qazinalam</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#38BDF8]" />
                  <span>linkedin.com/in/qazinalam</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
                >
                  <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[rgba(148,163,184,0.15)] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono text-slate-400">
            Phase 1 Foundation · Next.js App Router &amp; TypeScript
          </p>
        </div>
      </Container>
    </footer>
  );
}
