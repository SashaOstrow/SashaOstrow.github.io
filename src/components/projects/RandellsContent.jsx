import {
  ContentHeading,
  ContentLink,
  ContentRow,
  ContentText,
} from '@/components/projects/ProjectContentBlocks';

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
      <ContentRow images={POSTERS} alt="Advertisement poster" />

      <ContentHeading>Information Pamphlets</ContentHeading>
      <ContentText>Pamphlet 1: Turtles</ContentText>
      <ContentLink href="https://sashaostrow.github.io/public2/introMediaDesign/turtle.pdf">
        Open pamphlet 1
      </ContentLink>
      <ContentText>Pamphlet 2: Axolotls</ContentText>
      <ContentLink href="https://sashaostrow.github.io/public2/introMediaDesign/axolodel.pdf">
        Open pamphlet 2
      </ContentLink>
    </div>
  );
}