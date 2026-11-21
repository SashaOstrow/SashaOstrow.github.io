import useSiteStyles from '@/hooks/useSiteStyles';
import SiteNavbar from '@/components/site/SiteNavbar';
import PhotographyContent from '@/components/projects/PhotographyContent';
import SiteFooter from '@/components/site/SiteFooter';

export default function Photography() {
  useSiteStyles();

  return (
    <>
      <SiteNavbar alwaysVisible />
      <div className="photography-page min-h-screen text-foreground">
        <PhotographyContent />
      </div>
      <SiteFooter />
    </>
  );
}