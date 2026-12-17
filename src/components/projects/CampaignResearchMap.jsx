import { Fragment } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

const STAGES = [
  {
    step: '01',
    label: 'Research',
    title: 'What we went and found out',
    items: [
      ['90.3%', 'of surveyed fans say they are very likely to come back in 2027'],
      ['53.8%', 'still only made it to one to three games all season'],
      ['65%', 'of the crowd are kids or adults 25–44, while 18–24 is just 8%'],
      ['55%', 'of fans live in Springfield and 26% in Eugene'],
      ['10+', 'local businesses told us theme nights, fireworks and the kids zone are what bring them in'],
      ['529', 'average crowd a game, against 3,700 in Portland and 2,241 for the Emeralds, who are leaving'],
    ],
  },
  {
    step: '02',
    label: 'What it told us',
    title: 'Where the gap actually is',
    items: [
      ['The love is real, the habit is not.', 'Warm word of mouth, but one game a season.'],
      ['Price is already the edge.', '87.1% name affordability as a reason they love the Drifters.'],
      ['The 18–24 pocket is wide open.', 'The smallest slice of the crowd and the least spoken to.'],
      ['Springfield is the home field.', 'Only 26% come from Eugene, so the city is ours to own.'],
      ['Nobody is selling the city.', 'Portland sells a party. The Drifters can sell Springfield.'],
    ],
  },
  {
    step: '03',
    label: 'The insight',
    quote:
      'People want more than a place to watch a game. They want a place to connect, make memories, and feel part of their community.',
    caption: 'It is about more than baseball.',
  },
  {
    step: '04',
    label: 'The campaign',
    title: 'Make The City Blue',
    accent: true,
    items: [
      ['Follow the Blue Line.', 'One painted line from downtown to the ballpark, with stops people collect along the way.'],
      ['Everyone becomes a stop.', 'Bars, cafés, schools and youth leagues carry the line and the schedule.'],
      ['A new crowd, same welcome.', 'Events built for 18–24 without giving up the family night that already works.'],
    ],
  },
];

function StageCard({ stage }) {
  if (stage.quote) {
    return (
      <div className="flex h-full flex-col justify-center rounded-[12px] border border-[#10336D]/25 bg-white/70 p-5">
        <p className="[font-family:Montserrat,sans-serif] text-[10px] uppercase tracking-[0.2em] text-[#10336D]/60">
          {stage.step} · {stage.label}
        </p>
        <p className="mt-3 [font-family:Georgia,serif] text-[19px] leading-[1.35]">“{stage.quote}”</p>
        <p className="mt-3 [font-family:Montserrat,sans-serif] text-[12px] uppercase tracking-[0.12em] text-[#10336D]/70">
          {stage.caption}
        </p>
      </div>
    );
  }

  return (
    <div
      className={
        stage.accent
          ? 'h-full rounded-[12px] bg-[#10336D] p-5 text-[#f2ebe5]'
          : 'h-full rounded-[12px] border border-[#10336D]/25 bg-white/70 p-5'
      }
    >
      <p
        className={`[font-family:Montserrat,sans-serif] text-[10px] uppercase tracking-[0.2em] ${
          stage.accent ? 'text-[#f2ebe5]/60' : 'text-[#10336D]/60'
        }`}
      >
        {stage.step} · {stage.label}
      </p>
      <h4 className="mt-2 [font-family:Georgia,serif] text-[20px] leading-tight">{stage.title}</h4>
      <ul className="mt-3 space-y-2 [font-family:Montserrat,sans-serif] text-[12.5px] leading-snug">
        {stage.items.map(([lead, text]) => (
          <li key={lead} className="flex gap-2">
            <span
              className={`mt-[7px] h-[3px] w-[10px] shrink-0 ${
                stage.accent ? 'bg-[#f2ebe5]/70' : 'bg-[#10336D]/60'
              }`}
            />
            <span className={stage.accent ? 'text-[#f2ebe5]/85' : 'text-[#10336D]/85'}>
              <span className={stage.accent ? 'font-semibold text-[#f2ebe5]' : 'font-semibold text-[#10336D]'}>
                {lead}
              </span>{' '}
              {text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CampaignResearchMap() {
  return (
    <section className="mb-10 rounded-[16px] bg-[#f2ebe5] p-6 text-[#10336D] sm:p-10">
      <p className="[font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.24em] text-[#10336D]/60">
        Research → idea
      </p>
      <h3 className="mt-2 [font-family:Georgia,serif] text-[30px] leading-[1.05] sm:text-[42px]">
        How we got to Make The City Blue
      </h3>
      <p className="mt-3 max-w-3xl [font-family:Montserrat,sans-serif] text-[14px] leading-relaxed text-[#10336D]/80">
        A semester of fan surveys, business interviews and a competition scan, followed until it pointed at
        one direction.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch">
        {STAGES.map((stage, i) => (
          <Fragment key={stage.step}>
            <StageCard stage={stage} />
            {i < STAGES.length - 1 && (
              <div className="flex items-center justify-center text-[#10336D]/45">
                <ArrowDown className="h-5 w-5 lg:hidden" />
                <ArrowRight className="hidden h-5 w-5 lg:block" />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      <p className="mt-7 [font-family:Georgia,serif] text-[17px] italic text-[#10336D]/80 sm:text-[20px]">
        The Drifters win Springfield by reaching beyond the ballpark.
      </p>
    </section>
  );
}