import { Mail } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  className?: string;
  showHandle?: boolean;
}

export function SocialLinks({ className, showHandle = true }: SocialLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {SOCIAL_LINKS.map((item) => {
        const isExternal = item.id !== "email";
        const Icon =
          item.id === "github"
            ? GitHubIcon
            : item.id === "linkedin"
              ? LinkedInIcon
              : Mail;

        return (
          <a
            key={item.id}
            href={item.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
          >
            <Icon className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>{showHandle ? item.handle : item.label}</span>
          </a>
        );
      })}
    </div>
  );
}
