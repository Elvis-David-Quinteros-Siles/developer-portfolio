import { Github, Linkedin, Mail } from "lucide-react";

import { GITHUB_PROJECTS_URL } from "@/content/links";
import { useProfile } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";

const APP_NAME = import.meta.env.VITE_APP_NAME ?? "Portfolio";

export function Footer() {
  const { t } = useI18n();
  const footer = t.layout.footer;
  const { data: profile } = useProfile();
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-line bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row">
        <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
          <img
            src="/logo-edqs.png"
            alt="EDQS Technologies"
            width={220}
            height={167}
            className="h-auto w-[220px] opacity-90 transition-opacity hover:opacity-100"
          />
          <div>
            <p className="font-mono text-sm text-muted">
              © {year} {profile.full_name} — {APP_NAME}
            </p>
            <p className="mt-1 text-xs text-faint">
              {footer.builtWith}
            </p>
          </div>
        </div>

        <nav aria-label={footer.ariaLabel}>
          <ul className="flex items-center gap-4">
            {profile.github_url && (
              <li>
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-muted transition-colors hover:text-accent"
                >
                  <Github className="size-5" aria-hidden="true" />
                </a>
              </li>
            )}
            <li>
              <a
                href={GITHUB_PROJECTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={footer.githubProjects}
                title={footer.githubProjects}
                className="text-muted transition-colors hover:text-accent"
              >
                <Github className="size-5" aria-hidden="true" />
              </a>
            </li>
            {profile.linkedin_url && (
              <li>
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-muted transition-colors hover:text-accent"
                >
                  <Linkedin className="size-5" aria-hidden="true" />
                </a>
              </li>
            )}
            <li>
              <a
                href={`mailto:${profile.email}`}
                aria-label={footer.sendEmail}
                className="text-muted transition-colors hover:text-accent"
              >
                <Mail className="size-5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      </div>

      {/* Firma: el nombre a todo el ancho, recortado por abajo, como cierre */}
      <div aria-hidden="true" className="overflow-hidden">
        <p className="font-display mx-auto max-w-[100rem] select-none whitespace-nowrap bg-gradient-to-b from-ink/25 to-transparent bg-clip-text px-4 text-center text-[17vw] leading-[0.8] text-transparent [margin-bottom:-0.12em]">
          Elvis Quinteros
        </p>
      </div>
    </footer>
  );
}
