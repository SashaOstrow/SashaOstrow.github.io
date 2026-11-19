import {
  ContentHeading,
  ContentImage,
  ContentNote,
  ContentRow,
  ContentText,
} from '@/components/projects/ProjectContentBlocks';
import PamphletFlipbook from '@/components/projects/PamphletFlipbook';
import FigmaSlidesDropdown from '@/components/projects/FigmaSlidesDropdown';

const ADS_ROW_ONE = [
  'https://sashaostrow.github.io/public2/black%20flow/ad_face.png',
  'https://sashaostrow.github.io/public2/black%20flow/BlackFlow_codeBuddy.png',
  'https://sashaostrow.github.io/public2/black%20flow/ad2.png',
];

const ADS_ROW_TWO = [
  'https://sashaostrow.github.io/public2/black%20flow/avatar%20womenindd.png',
  'https://sashaostrow.github.io/public2/black%20flow/avatar.png',
  'https://sashaostrow.github.io/public2/black%20flow/ad_headset_final.png',
];

export default function BlackFlowContent() {
  return (
    <div>
      <ContentText>
        During the summer, I did an internship abroad program through my university. It was a two
        month long internship where I got placed with a Japanese company that was English friendly. I
        ended up working for a start-up company with multiple other interns directly under the founder
        to help build his business and brainstorm with him. The founder lived in the US for most of his
        life, so the company was fully run in English and all the work I produced was made in English.
      </ContentText>

      <ContentHeading>Assignment: Redesign company</ContentHeading>
      <ContentRow images={ADS_ROW_ONE} alt="Advertisement design" originalLayout="posters" />
      <ContentRow images={ADS_ROW_TWO} alt="Advertisement design" originalLayout="images" />

      <ContentNote>
        These are not official ads. During my time at this company, these designs didn&apos;t get
        printed or published. These are meant to be the beginning of what would hopefully be some kind
        of campaign. These are ideas I came up with and made with the intention to inspire other people
        to build upon the work I did to make a more cohesive branding style.
      </ContentNote>

      <ContentHeading>Designing the brand</ContentHeading>
      <PamphletFlipbook
        title="Brand Guide"
        src="https://sashaostrow.github.io/public2/black%20flow/brand-page.pdf"
      />

      <ContentText>Business Card</ContentText>
      <ContentImage
        src="https://sashaostrow.github.io/public2/black%20flow/band_card%20[Recovered].png"
        alt="Business card design"
      />

      <FigmaSlidesDropdown
        embedUrl="https://embed.figma.com/slides/Pc2RVGLlIymdwsgd6dCO9G/Black-Flow-Reality?node-id=1-42&embed-host=share"
        title="Black Flow Reality brand slides"
      />
    </div>
  );
}