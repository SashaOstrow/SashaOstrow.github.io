import {
  ContentHeading,
  ContentRow,
  ContentText,
} from '@/components/projects/ProjectContentBlocks';
import PamphletFlipbook from '@/components/projects/PamphletFlipbook';
import FigmaSlidesDropdown from '@/components/projects/FigmaSlidesDropdown';

const POSTERS = [
  'https://sashaostrow.github.io/public2/introMediaDesign/bearedDragon_ad.png',
  'https://sashaostrow.github.io/public2/introMediaDesign/leapardgecko_ad.png',
  'https://sashaostrow.github.io/public2/introMediaDesign/pacman_ad.png',
];

export default function RandellsContent() {
  return (
    <div>
      <ContentText>
        Randell&apos;s Reptiles is a local company near Eugene in a city called Lebanon. They are a
        small family owned company that were in some dire need of a new logo. Alongside that I made 3
        ad posters promoting customers to adopt commonly sold exotic pets and 2 pamphlets to better
        educate customers on pets they may be interested in before making the purchase.
      </ContentText>

      <ContentHeading>Ad Posters</ContentHeading>
      <ContentRow images={POSTERS} alt="Advertisement poster" originalLayout="posters" />

      <ContentHeading centered>Information Pamphlets</ContentHeading>
      <PamphletFlipbook
        title="Pamphlet 1: Turtles"
        src="https://sashaostrow.github.io/public2/introMediaDesign/turtle.pdf"
      />
      <PamphletFlipbook
        title="Pamphlet 2: Axolotls"
        src="https://sashaostrow.github.io/public2/introMediaDesign/axolodel.pdf"
      />

      <FigmaSlidesDropdown
        embedUrl="https://embed.figma.com/slides/JAN4WgIeHcoY4pJr7Zplad/Randell-s-Brand--Copy-?node-id=1-88&embed-host=share"
        title="Randell's Reptiles brand slides"
      />
    </div>
  );
}