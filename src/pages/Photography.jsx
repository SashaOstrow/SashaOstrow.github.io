import useSiteStyles from '@/hooks/useSiteStyles';
import SiteNavbar from '@/components/site/SiteNavbar';
import PhotographyContent from '@/components/projects/PhotographyContent';

export default function Photography() {
  useSiteStyles();

  return (
    <>
      <SiteNavbar alwaysVisible />
      <main className="photography-page min-h-screen text-foreground">
        <PhotographyContent />
      </main>
    </>
  );
}