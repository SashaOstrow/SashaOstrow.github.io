import { Github, Globe, Linkedin, Mail, Twitter } from 'lucide-react';

export default function ContactSection({ profile }) {
  const links = [
    profile.github_username && {
      label: 'GitHub',
      href: `https://github.com/${profile.github_username}`,
      icon: Github,
    },
    profile.linkedin_url && { label: 'LinkedIn', href: profile.linkedin_url, icon: Linkedin },
    profile.twitter_url && { label: 'X', href: profile.twitter_url, icon: Twitter },
    profile.website && { label: 'Website', href: profile.website, icon: Globe },
  ].filter(Boolean);

  return (
    <section id="contact">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="rounded-2xl border border-border bg-card p-8 sm:p-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-lg">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                Contact
              </span>
              <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                Curious what we could build?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Open to UX/UI and art-direction roles in any kind of team — in-house, studio, remote or
                freelance. I reply within a day.
              </p>
            </div>

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                <Mail className="h-4 w-4" />
                {profile.email}
              </a>
            )}
          </div>

          {links.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-2.5 border-t border-border pt-8">
              {links.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {profile.display_name} · Built with DevProfile
        </p>
      </div>
    </section>
  );
}