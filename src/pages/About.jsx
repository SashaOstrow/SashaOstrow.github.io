import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import useSiteStyles from '@/hooks/useSiteStyles';
import SiteNavbar from '@/components/site/SiteNavbar';
import SiteFooter from '@/components/site/SiteFooter';
import BackButton from '@/components/site/BackButton';

const PHOTO =
  'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/3d36fc608_Sasha_03.JPG';

const RESUME = 'https://sashaostrow.github.io/public/SashaOstrow_Resume.pdf';
const EMAIL = 'mailto:sostrow@uoregon.edu';
const LINKEDIN = 'https://www.linkedin.com/in/sasha-ostrow/';

const PILL =
  'inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-2 [font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-[#eae6dd] backdrop-blur-md transition-colors hover:border-black hover:bg-black hover:text-white';

export default function About() {
  useSiteStyles();

  return (
    <div>
      <SiteNavbar />

      <main className="mx-auto w-full max-w-[1400px] px-5 pb-24 pt-28 sm:px-10 sm:pt-32">
        <Link
          to="/"
          className="[font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-[#eae6dd]/70 transition-colors hover:text-white"
        >
          ← Back home
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_minmax(0,48%)] md:items-start md:gap-16">
          <div>
            <h1 className="[font-family:Georgia,serif] text-[44px] leading-[1.05] text-[#eae6dd] sm:text-[60px]">
              About me
            </h1>

            <p className="mt-6 [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">
              Hello! I'm Sasha Ostrow. I love anything that allows me to be creative and push me to my full
              potential. I've always been a creative kid, which got me in trouble a few times doodling on
              homework, but I use those flaws to make myself stronger. I knew that I needed to pursue my
              creative side and do something I love.
            </p>

            <p className="mt-6 -rotate-3 [font-family:'Great Vibes',cursive] text-[38px] leading-none text-[#eae6dd]">
              Sasha Ostrow
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a className={PILL} href={RESUME} target="_blank" rel="noreferrer">
                Resume
              </a>
              <a className={PILL} href={EMAIL} aria-label="Email me">
                <i className="fas fa-envelope"></i>
              </a>
              <a className={PILL} href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <figure className="liquid-glass liquid-glass-clear overflow-hidden rounded-[20px] p-2">
            <Image
              src={PHOTO}
              alt="Portrait of Sasha Ostrow"
              className="aspect-[2/3] w-full overflow-hidden rounded-[14px]"
              fittingType="fill"
              focalPointY={0.3}
            />
          </figure>
        </div>

        <BackButton to="/" />
      </main>

      <SiteFooter />
    </div>
  );
}