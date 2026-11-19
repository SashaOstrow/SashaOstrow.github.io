import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import WorkGrid from '@/components/site/WorkGrid';
import WorkCollage from '@/components/site/WorkCollage';
import ImageLightbox from '@/components/site/ImageLightbox';

const TABS = [
  { key: 'illustration', label: 'Illustration' },
  { key: 'ui_ux', label: 'UI/UX' },
  { key: 'design', label: 'Design' },
];

const TAB_STORAGE_KEY = 'work-active-tab';

let lastActiveTab = null;

function initialTab() {
  let saved = null;
  try {
    saved = window.sessionStorage.getItem(TAB_STORAGE_KEY);
  } catch {
    saved = null;
  }
  const candidate = saved || lastActiveTab;
  return TABS.some((tab) => tab.key === candidate) ? candidate : 'design';
}

function rememberTab(key) {
  lastActiveTab = key;
  try {
    window.sessionStorage.setItem(TAB_STORAGE_KEY, key);
  } catch {
    // storage unavailable (e.g. embedded preview) - the in-memory value still covers navigation
  }
}

export default function WorkTabs({ projects }) {
  const [active, setActive] = useState(initialTab);
  const [previewIndex, setPreviewIndex] = useState(null);
  const items = projects.filter((project) => project.category === active);
  // Pieces shown uncropped take a full row, so the cropped tiles stay side by side.
  const isFullWidth = (project) => project.title === 'Ink Experiments';
  const tiles = [...items.filter((project) => !isFullWidth(project)), ...items.filter(isFullWidth)];

  function selectTab(key) {
    setActive(key);
    rememberTab(key);
  }

  function step(target) {
    setPreviewIndex((target + tiles.length) % tiles.length);
  }

  return (
    <section id="projects" className="w-full px-6 py-14">
      <div className="h1-small">What would you like to see?</div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {TABS.map((tab) => {
          const selected = tab.key === active;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => selectTab(tab.key)}
              className="rounded-full border px-5 py-2 [font-family:Montserrat,sans-serif] text-[14px] transition-colors"
              style={{
                borderColor: selected ? '#eae6dd' : 'rgba(168,171,168,0.45)',
                backgroundColor: selected ? '#eae6dd' : 'transparent',
                color: selected ? '#1a1d23' : '#a8aba8',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div role="status" className="mt-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#a8aba8]" />
          <span className="sr-only">Loading</span>
        </div>
      ) : active === 'design' || active === 'ui_ux' ? (
        <WorkGrid projects={items} />
      ) : (
        <WorkCollage
          lead={items.filter((project) => !isFullWidth(project))}
          feature={items.find(isFullWidth)}
          onOpen={setPreviewIndex}
        />
      )}

      <ImageLightbox
        projects={tiles}
        index={previewIndex}
        onIndexChange={step}
        onClose={() => setPreviewIndex(null)}
      />
    </section>
  );
}