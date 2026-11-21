import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const LABELS = {
  illustration: 'Back to Illustration',
  ui_ux: 'Back to UI/UX',
  design: 'Back to Design',
};

export default function BackToWorkLink({ category }) {
  const [visible, setVisible] = useState(true);
  const label = LABELS[category] || 'Back to UI/UX';

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setVisible(currentScrollY < 70 || currentScrollY < lastScrollY);
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Link
      to="/#projects"
      className={`fixed left-6 top-[86px] z-[900] inline-flex items-center gap-2 rounded-none bg-[#1a1d23] px-4 py-2.5 [font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-all duration-300 hover:text-foreground ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
      }`}
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </Link>
  );
}