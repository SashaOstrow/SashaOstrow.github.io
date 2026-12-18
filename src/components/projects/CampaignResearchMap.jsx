const STAGES = [
  {
    step: '01',
    label: 'Research',
    title: 'What we went and found out',
    type: 'stats',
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
    type: 'findings',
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
    type: 'quote',
    quote:
      'People want more than a place to watch a game. They want a place to connect, make memories, and feel part of their community.',
    caption: 'It is about more than baseball.',
  },
  {
    step: '04',
    label: 'The campaign',
    title: 'Make The City Blue',
    type: 'campaign',
    items: [
      ['Follow the Blue Line.', 'One painted line from downtown to the ballpark, with stops people collect along the way.'],
      ['Everyone becomes a stop.', 'Bars, cafés, schools and youth leagues carry the line and the schedule.'],
      ['A new crowd, same welcome.', 'Events built for 18–24 without giving up the family night that already works.'],
    ],
  },
];

function StageBody({ stage }) {
  if (stage.type === 'quote') {
    return (
      <blockquote className="max-w-3xl">
        <p className="[font-family:Georgia,serif] text-[21px] leading-[1.35] text-[#eae6dd] sm:text-[30px]">
          “{stage.quote}”
        </p>
        <p className="mt-4 [font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.2em] text-[#eae6dd]/50">
          {stage.caption}
        </p>
      </blockquote>
    );
  }

  if (stage.type === 'stats') {
    return (
      <>
        <h3 className="[font-family:Georgia,serif] text-[21px] leading-tight text-[#eae6dd] sm:text-[27px]">
          {stage.title}
        </h3>
        <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {stage.items.map(([figure, text]) => (
            <div key={figure}>
              <dt className="[font-family:Georgia,serif] text-[26px] leading-none text-[#eae6dd]">{figure}</dt>
              <dd className="mt-2 [font-family:Montserrat,sans-serif] text-[12.5px] leading-snug text-[#eae6dd]/65">
                {text}
              </dd>
            </div>
          ))}
        </dl>
      </>
    );
  }

  if (stage.type === 'campaign') {
    return (
      <div className="rounded-[10px] bg-[#10336D] p-6 text-[#f2ebe5] sm:p-8">
        <h3 className="[font-family:Georgia,serif] text-[24px] leading-tight sm:text-[32px]">{stage.title}</h3>
        <ul className="mt-5 space-y-4">
          {stage.items.map(([lead, text]) => (
            <li key={lead} className="[font-family:Montserrat,sans-serif] text-[13.5px] leading-relaxed">
              <span className="block font-semibold text-[#f2ebe5]">{lead}</span>
              <span className="text-[#f2ebe5]/80">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <>
      <h3 className="[font-family:Georgia,serif] text-[21px] leading-tight text-[#eae6dd] sm:text-[27px]">
        {stage.title}
      </h3>
      <dl className="mt-6 max-w-3xl space-y-5">
        {stage.items.map(([lead, text]) => (
          <div key={lead}>
            <dt className="[font-family:Georgia,serif] text-[17px] leading-snug text-[#eae6dd] sm:text-[19px]">
              {lead}
            </dt>
            <dd className="mt-1 [font-family:Montserrat,sans-serif] text-[13px] leading-relaxed text-[#eae6dd]/65">
              {text}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function Stage({ stage }) {
  return (
    <section className="grid grid-cols-1 gap-5 border-t border-[#eae6dd]/15 py-10 sm:grid-cols-[84px_1fr] sm:gap-12">
      <div className="flex items-baseline gap-3 sm:block">
        <span className="[font-family:Georgia,serif] text-[32px] leading-none text-[#eae6dd]/30 sm:text-[40px]">
          {stage.step}
        </span>
        <p className="[font-family:Montserrat,sans-serif] text-[10px] uppercase tracking-[0.2em] text-[#eae6dd]/50 sm:mt-3">
          {stage.label}
        </p>
      </div>
      <div>
        <StageBody stage={stage} />
      </div>
    </section>
  );
}

export default function CampaignResearchMap() {
  return (
    <section className="mb-14">
      <p className="text-center [font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.24em] text-[#eae6dd]/50">
        Research → idea
      </p>
      <h2 className="mt-3 text-center [font-family:Georgia,serif] text-[24px] leading-tight text-[#eae6dd] sm:text-[32px]">
        How we got to Make The City Blue
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center [font-family:Montserrat,sans-serif] text-[14px] leading-relaxed text-[#eae6dd]/80">
        A semester of fan surveys, business interviews and a competition scan, followed until it pointed at one
        direction.
      </p>

      <div className="mt-12">
        {STAGES.map((stage) => (
          <Stage key={stage.step} stage={stage} />
        ))}
      </div>

      <p className="border-t border-[#eae6dd]/15 pt-8 text-center [font-family:Georgia,serif] text-[17px] italic text-[#eae6dd]/75 sm:text-[20px]">
        The Drifters win Springfield by reaching beyond the ballpark.
      </p>
    </section>
  );
}