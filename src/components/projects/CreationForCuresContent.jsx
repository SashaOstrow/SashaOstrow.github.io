import { Image } from '@/components/ui/image';
import {
  ContentHeading,
  ContentLink,
  ContentRow,
  ContentText,
} from '@/components/projects/ProjectContentBlocks';

const BASE = 'https://sashaostrow.github.io/public2/public1';

const CAMPAIGN_IMAGES = [`${BASE}/CC2.png`, `${BASE}/CC3.png`, `${BASE}/CC4.png`];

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
      <ContentRow images={CAMPAIGN_IMAGES} alt="Creation for Cures campaign design" originalLayout="images" />

      <div className="mx-auto mb-8 grid w-full max-w-5xl grid-cols-1 items-center gap-5 sm:grid-cols-2">
        <div className="space-y-5 [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90 sm:text-right">
          <p>
            The Creations for Cures Art Program gives kids time to get creative and have a moment of
            escape during the challenges they face while receiving treatments in the hospital, stuck
            in a hospital bed, or away from the comforts of home.
          </p>
          <p>
            I worked with the founder and President of Creation for Cures to help bring awareness to
            their non-profit by making posts on Facebook and using Meta Business Suite to report the
            analytics of the posts.
          </p>
        </div>
        <Image
          src={`${BASE}/CC.png`}
          alt="Creation for Cures volunteer campaign poster"
          className="mx-auto w-full max-w-[320px] rounded-[10px] sm:mx-0"
        />
      </div>
    </div>
  );
}