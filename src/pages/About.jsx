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

const ICON =
  'inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/30 bg-white/10 text-[13px] leading-none text-[#eae6dd] backdrop-blur-md transition-colors hover:border-black hover:bg-black hover:text-white';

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

            <div className="mt-6 space-y-5 [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">
              <p className="text-[#eae6dd]">Hello! I’m Sasha Ostrow</p>
              <p>
                I've grown up in the Portland Metro area my whole life and growing up surrounded by Oregon’s
                nature, from its diverse landscapes and trees to its wildlife and changing seasons, has shaped
                the way I see and appreciate the world around me.
              </p>
              <p>
                One thing to know about me is, I love being creative and I have a passion to be the most
                creative version of myself. I believe that everyone has a different way of thinking and finding
                inspiration, and I’m constantly exploring what sparks my own creative process. Through
                advertising, I hope to continue discovering new perspectives, experimenting with ideas, and
                turning creative thinking into meaningful work.
              </p>
              <p>
                I want to make myself proud of the work I create. I approach every opportunity as a chance to
                learn, whether it leads to success or challenges me in unexpected ways. I believe growth comes
                from being willing to try, make mistakes, and take something valuable away from every
                experience. My main goal is to grow from my experiences and understand how to benefit from the
                things I learn no matter the lesson.
              </p>
              <p>Thanks for taking the time to learn about me,</p>
            </div>

            <p className="signature mt-4 text-[46px] leading-none text-[#eae6dd]">
              Sasha Ostrow
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a className={PILL} href={RESUME} target="_blank" rel="noreferrer">
                Resume
              </a>
              <a className={ICON} href={EMAIL} aria-label="Email me">
                <i className="fas fa-envelope"></i>
              </a>
              <a className={ICON} href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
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