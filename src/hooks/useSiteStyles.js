import { useEffect } from 'react';

const STYLES = [
  'https://fonts.googleapis.com/css2?family=Poppins&family=Playfair+Display&family=Roboto&family=Inter&family=Montserrat&family=Oswald&family=Bebas+Neue&family=Pacifico&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css',
  'https://sashaostrow.github.io/style.css',
];

export default function useSiteStyles() {
  useEffect(() => {
    const links = STYLES.map((href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
      return link;
    });
    return () => links.forEach((link) => link.remove());
  }, []);
}