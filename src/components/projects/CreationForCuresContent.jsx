import {
  ContentHeading,
  ContentLink,
  ContentRow,
  ContentText,
} from '@/components/projects/ProjectContentBlocks';

const BASE = 'https://sashaostrow.github.io/public2/public1';

const CAMPAIGN_ROW = [`${BASE}/CC2.png`, `${BASE}/CC3.png`];
const CAMPAIGN_ROW_TWO = [`${BASE}/CC4.png`, `${BASE}/CC.png`];

export default function CreationForCuresContent() {
  return (
    <div>
      <ContentText>
        I worked with the team at Creation for Cures, a non-profit company that donates art kits to
        children in need. Their mission is to bring the joy and healing power of art to children in
        hospitals.
      </ContentText>

      <div className="text-center">
        <ContentLink href="https://creationsforcures.org/">creationsforcures.org</ContentLink>
      </div>

      <ContentHeading>Role: Digital marketing</ContentHeading>
      <ContentRow images={CAMPAIGN_ROW} alt="Creation for Cures campaign design" columns={2} />
      <ContentRow images={CAMPAIGN_ROW_TWO} alt="Creation for Cures campaign design" columns={2} />

      <ContentText>
        The Creations for Cures Art Program gives kids time to get creative and have a moment of
        escape during the challenges they face while receiving treatments in the hospital, stuck in a
        hospital bed, or away from the comforts of home.
      </ContentText>

      <ContentText>
        I worked with the founder and President of Creation for Cures to help bring awareness to
        their non-profit by making posts on Facebook and using Meta Business Suite to report the
        analytics of the posts.
      </ContentText>
    </div>
  );
}