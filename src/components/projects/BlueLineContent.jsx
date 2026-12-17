import CanvaSlideshow from '@/components/site/CanvaSlideshow';

const VIEW_URL = 'https://www.canva.com/design/DAHb4FPq2-U/drEm_oYDQXhcE3c6_Mo5Kg/view';

export default function BlueLineContent({ project }) {
  return (
    <div className="mb-10">
      <CanvaSlideshow title={project?.title || 'The Springfield Drifters'} viewUrl={VIEW_URL} />
    </div>
  );
}