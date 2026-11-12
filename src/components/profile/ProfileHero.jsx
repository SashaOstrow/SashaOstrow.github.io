import { ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';

const HERO_BACKGROUND =
  'radial-gradient(86% 114% at 26% 42%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 34%, rgba(255,255,255,0) 68%)';

export default function ProfileHero({ profile }) {
  return (
    <section
      id="top"
      aria-label="Profile introduction"
      className="relative w-full overflow-hidden border-b border-border/70"
      style={{ background: `${HERO_BACKGROUND}, hsl(var(--background))` }}
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 min-[880px]:grid-cols-[1fr_47%] min-[880px]:gap-8">
          {/* Copy: headline pinned top, bio + CTA low-left */}
          <div className="flex min-w-0 flex-col gap-10 min-[880px]:justify-between min-[880px]:gap-0">
            <div>
              {profile.availability && (
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {profile.availability}
                </span>
              )}
              <h1 className="mt-5 font-heading text-[clamp(2.5rem,8vw,6.4rem)] font-medium leading-[0.95] tracking-[-0.03em]">
                {profile.display_name}
              </h1>
              <p className="mt-4 max-w-[34ch] text-base leading-snug text-muted-foreground sm:text-lg">
                {profile.headline}
              </p>
            </div>

            <div className="flex flex-col items-start gap-5">
              <p className="max-w-[42ch] text-[15px] leading-[1.55] text-muted-foreground min-[880px]:max-w-[392px]">
                {profile.bio}
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-3 rounded-full border border-foreground/55 px-6 py-4 text-[13px] font-medium uppercase tracking-[0.14em] text-foreground transition-colors hover:border-foreground hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                >
                  View projects
                  <ArrowRight
                    className="h-5 w-5 flex-none transition-transform group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </a>
                <a
                  href="#contact"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>

          {/* Photo panel */}
          <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/60 bg-[#0b0b0b] min-[880px]:aspect-[602/628] min-[880px]:w-[calc(100%_-_38px)]">
            <Image
              src={profile.photo_url}
              alt={`${profile.display_name} at work`}
              className="h-full w-full"
              fittingType="fill"
              focalPointY={0.4}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              <span>{profile.company || 'Independent'}</span>
              <span className="text-foreground">{profile.location}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}