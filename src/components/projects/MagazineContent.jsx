import {
  ContentHeading,
  ContentText,
} from '@/components/projects/ProjectContentBlocks';
import { Image } from '@/components/ui/image';

const pages = Array.from(
  { length: 18 },
  (_, i) => `https://sashaostrow.github.io/public2/magazine/magazine_${String(i + 1).padStart(2, '0')}.png`,
);

export default function MagazineContent() {
  return (
    <div>
      <ContentText>
        This project was meant to practice using InDesign and understand fonts, text, and images used
        together as its own unique artistic form. I wanted to make my magazine about being a woman. I
        used abstract photos, while still maintaining the point that women are often seen not as
        powerful or are important. I also added slides showing community, caring about one another and
        being connected to who you are.
      </ContentText>

      <ContentHeading>Assignment: Redesign company</ContentHeading>

      <div className="pages-center">
        <Image src={pages[0]} alt="Magazine page 1" />
      </div>

      <div className="pages">
        {pages.slice(1, 17).map((src, i) => (
          <Image key={src} src={src} alt={`Magazine page ${i + 2}`} />
        ))}
      </div>

      <div className="pages-center">
        <Image src={pages[17]} alt="Magazine page 18" />
      </div>
    </div>
  );
}