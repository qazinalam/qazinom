"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { NAV_SECTIONS } from "@/lib/constants";
import { PROFILE } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/layout/Container";

export function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const isProjectsRoute = pathname.startsWith("/projects");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionElements = NAV_SECTIONS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    for (const el of sectionElements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(148,163,184,0.15)] bg-[#080B12]/88 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-3.5">
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-2.5 rounded-lg pr-2 text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#38BDF8]/40 bg-[#111827] font-mono text-xs font-bold tracking-wider text-[#38BDF8] transition-colors group-hover:border-[#38BDF8]">
            {PROFILE.monogram}
          </span>
          <span className="font-heading text-base font-bold tracking-wider">
            {PROFILE.brandName}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_SECTIONS.map((item) => {
            const isActive = isProjectsRoute
              ? item.id === "projects"
              : activeSection === item.id;
            const href =
              pathname === "/" && item.id === "projects"
                ? "/#projects"
                : item.href;

            return (
              <Link
                key={item.id}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#38BDF8]/12 text-[#38BDF8]"
                    : "text-[#94A3B8] hover:bg-[#151C2B] hover:text-[#F8FAFC]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F8FAFC]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F8FAFC]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.resumeUrl}
            download="Qazi-Noman-Alam-Data-Engineer.pdf"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#38BDF8] px-3.5 py-2 text-xs font-semibold text-[#080B12] transition-colors hover:bg-sky-300"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#111827] text-[#F8FAFC] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-[rgba(148,163,184,0.15)] bg-[#0D111B] px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_SECTIONS.map((item) => {
              const isActive = isProjectsRoute
                ? item.id === "projects"
                : activeSection === item.id;
              const href =
                pathname === "/" && item.id === "projects"
                  ? "/#projects"
                  : item.href;

              return (
                <Link
                  key={item.id}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium ${
                    isActive
                      ? "bg-[#38BDF8]/12 text-[#38BDF8]"
                      : "text-[#F8FAFC] hover:bg-[#151C2B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[rgba(148,163,184,0.15)] pt-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#111827] text-xs font-medium text-[#F8FAFC]"
              >
                <GitHubIcon className="h-4 w-4 text-[#38BDF8]" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#111827] text-xs font-medium text-[#F8FAFC]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#38BDF8]" />
                <span>LinkedIn</span>
              </a>
            </div>
            <a
              href={PROFILE.resumeUrl}
              download="Qazi-Noman-Alam-Data-Engineer.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#38BDF8] text-xs font-semibold text-[#080B12]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
