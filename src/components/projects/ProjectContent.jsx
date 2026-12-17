import MagazineContent from '@/components/projects/MagazineContent';
import RandellsContent from '@/components/projects/RandellsContent';
import BlackFlowContent from '@/components/projects/BlackFlowContent';
import WritingConceptsContent from '@/components/projects/WritingConceptsContent';
import PhotographyContent from '@/components/projects/PhotographyContent';
import GreenhillContent from '@/components/projects/GreenhillContent';
import CreationForCuresContent from '@/components/projects/CreationForCuresContent';
import BlueLineContent from '@/components/projects/BlueLineContent';

const CONTENT = {
  'The Springfield Drifters': BlueLineContent,
  Magazine: MagazineContent,
  "Randell's Reptiles": RandellsContent,
  'Black Flow Reality': BlackFlowContent,
  'Writing Design Concepts': WritingConceptsContent,
  Photography: PhotographyContent,
  'Greenhill Humane Society': GreenhillContent,
  'Creation for Cures': CreationForCuresContent,
};

export function hasProjectContent(title) {
  return Boolean(CONTENT[title]);
}

export default function ProjectContent({ title, project }) {
  const Component = CONTENT[title];
  return Component ? <Component project={project} /> : null;
}