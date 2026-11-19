import MagazineContent from '@/components/projects/MagazineContent';
import RandellsContent from '@/components/projects/RandellsContent';
import BlackFlowContent from '@/components/projects/BlackFlowContent';
import WritingConceptsContent from '@/components/projects/WritingConceptsContent';

const CONTENT = {
  Magazine: MagazineContent,
  "Randell's Reptiles": RandellsContent,
  'Black Flow Reality': BlackFlowContent,
  'Writing Design Concepts': WritingConceptsContent,
};

export function hasProjectContent(title) {
  return Boolean(CONTENT[title]);
}

export default function ProjectContent({ title }) {
  const Component = CONTENT[title];
  return Component ? <Component /> : null;
}