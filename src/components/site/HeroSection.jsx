import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const HERO_PHOTO =
  'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/df1d28fbb_sasha-hero.jpg';

const ASSETS = 'https://sashaostrow.github.io';

const PILL_BASE =
  'inline-flex items-center rounded-full border border-white/30 px-4 py-2 [font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-[#eae6dd] backdrop-blur-md transition-colors hover:border-black hover:bg-black hover:text-white';

const PILL = `${PILL_BASE} bg-white/10`;

const GREEN_PILL = `${PILL_BASE} bg-[rgba(24,89,76,0.9)]`;

const ICON =
  'inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/30 bg-white/10 text-[13px] leading-none text-[#eae6dd] transition-colors hover:border-black hover:bg-black hover:text-white';

const ABOUT = '/about';
const RESUME = `${ASSETS}/public/SashaOstrow_Resume.pdf`;
const EMAIL = 'mailto:sostrow@uoregon.edu';
const LINKEDIN = 'https://www.linkedin.com/in/sasha-ostrow/';

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-screen w-full items-end justify-start overflow-hidden px-5 pb-16 pt-8 sm:px-8 md:items-center md:py-16">
      <img
        src={HERO_PHOTO}
        alt="Sasha Ostrow standing in front of dinosaur skeletons at a museum"
        className="absolute inset-0 -z-10 h-full w-full scale-[1.02] rounded-none object-cover object-[56%_28%] grayscale blur-[0.7px] contrast-[0.96] brightness-[1.03]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#111111]/80 via-[#111111]/25 to-[#111111]/10 md:bg-gradient-to-r md:from-[#111111]/80 md:via-[#111111]/20 md:to-[#111111]/0" />

      <div className="liquid-glass liquid-glass-clear w-full max-w-md rounded-[26px] p-7 sm:p-9 md:ml-2 lg:ml-12">
        <h1 className="[font-family:Georgia,serif] text-[42px] leading-[0.95] text-[#eae6dd] sm:text-[56px]">
          Sasha Ostrow
        </h1>
        <p className="mt-4 [font-family:Montserrat,sans-serif] text-[16px] leading-relaxed text-[#d2d6a2]">
          Welcome to my portfolio!
        </p>
        <p className="mt-3 [font-family:Montserrat,sans-serif] text-[14px] leading-relaxed text-[#eae6dd]/85">
          I'm Sasha Ostrow, a student at the University of Oregon majoring in advertising with a minor in
          computer information technology and business.
        </p>
        <div className="mt-6 grid w-fit grid-cols-[auto_auto_auto] items-center gap-2.5">
          <a
            href="#projects"
            className={`${GREEN_PILL} col-span-2 col-start-1 row-start-1 justify-center`}
          >
            View my projects
          </a>
          <Link className={`${PILL} col-start-1 row-start-2 justify-center`} to={ABOUT}>
            About me
          </Link>
          <a
            className={`${PILL} col-start-2 row-start-2 justify-center`}
            href={RESUME}
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <div className="col-start-3 row-start-2 flex items-center gap-2.5">
            <a className={ICON} href={EMAIL} aria-label="Email me">
              <i className="fas fa-envelope"></i>
            </a>
            <a className={ICON} href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>

      <a
        href="#programs"
        className="scroll-cue absolute inset-x-0 bottom-5 z-10 flex flex-col items-center gap-1 text-[#eae6dd] hover:text-[#eae6dd] focus:text-[#eae6dd]"
      >
        <span className="scroll-cue-label [font-family:Montserrat,sans-serif] text-[16px] tracking-[0.08em]">
          <span className="scroll-cue-shadow" aria-hidden="true">scroll to learn more</span>
          scroll to learn more
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={1.5} aria-hidden="true" />
      </a>
    </section>
  );
}