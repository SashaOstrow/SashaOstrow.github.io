import {
  ContentHeading,
  ContentImage,
  ContentRow,
  ContentText,
} from '@/components/projects/ProjectContentBlocks';

const EVENT_POSTERS = [
  'https://sashaostrow.github.io/public2/public1/OstrowS_EventPoster1.png',
  'https://sashaostrow.github.io/public2/public1/OstrowS_EventPoster2.png',
  'https://sashaostrow.github.io/public2/public1/OstrowS_EventPoster3.png',
];

const CAMPAIGN_POSTERS = [
  'https://sashaostrow.github.io/public2/Campaign/campaign/Dragon.1.png',
  'https://sashaostrow.github.io/public2/Campaign/campaign/camelon.png',
  'https://sashaostrow.github.io/public2/Campaign/campaign/cloud.png',
];

export default function WritingConceptsContent() {
  return (
    <div>
      <ContentText>
        This class helped me learn a lot about design and how to see the world with a creative lens. I
        was able to explore Adobe products and teach myself things I never knew how to use before.
      </ContentText>

      <ContentHeading>Assignment: Event Poster</ContentHeading>
      <ContentRow images={EVENT_POSTERS} alt="Event poster" />
      <ContentText>
        For this assignment we were meant to come up with any kind of event. I chose to do an event
        that would happen on campus for line dancing. The vision I had was capturing boots dancing, like
        they have minds of their own. I wanted to give it a magical feel that made people feel like if
        they went to this event they could dance as freely as the boots. I hoped that if posters like
        these got put up around campus they would be able to stand out in the overwhelming crowd of
        posters and hopefully catch people&apos;s eyes.
      </ContentText>

      <ContentHeading>Assignment: Campaign Project</ContentHeading>
      <ContentRow images={CAMPAIGN_POSTERS} alt="Prismacolor advertising poster" />
      <ContentText>
        For our final project we made a campaign for our company of choice. I chose Prismacolors, a
        company that sells art supplies, but most known for their colored pencils. In these print ads, I
        personally drew parts of the design to make the posters feel more hand crafted, combining mixed
        media by putting together traditional art with digital media. The goal of the print ads is to
        make people feel that if they used Prismacolors their art can come to life, through creativity
        and skill.
      </ContentText>
      <ContentText>
        Part of this assignment was also picking two other ways to execute our ad. I chose to do a bus
        design and use Prismacolor&apos;s preexisting webpage to make a digital community.
      </ContentText>

      <ContentHeading>Bus Design</ContentHeading>
      <ContentImage src="https://sashaostrow.github.io/public2/Campaign/campaign/bus.1.png" alt="Prismacolor bus design" wide small />
      <ContentText>
        For the bus, I&apos;d hope to be able to take advantage of the city life and have multiple buses
        with this design so the world could see what Prismacolor has to offer outside of the digital
        realm.
      </ContentText>

      <ContentHeading>Digital Community</ContentHeading>
      <ContentRow
        images={[
          'https://sashaostrow.github.io/public2/Campaign/campaign/Webpage.png',
          'https://sashaostrow.github.io/public2/Campaign/campaign/Webpage2.png',
        ]}
        alt="Prismacolor advertising webpage"
        columns={2}
      />
      <ContentText>
        For my second idea, Prismacolor would add a new tab on their website, where they would have a
        digital community where artists can inspire each other. The idea is to have new prompts each week
        for artists to interpret and push themselves to do something they wouldn&apos;t do otherwise.
        It&apos;s meant to make people look for the details in their life and take a picture of their
        subject of choice, and implement it into their drawing. People can scroll through other
        people&apos;s posts and be able to like each other&apos;s art, with a few featured pieces to push
        people to try their best.
      </ContentText>
    </div>
  );
}