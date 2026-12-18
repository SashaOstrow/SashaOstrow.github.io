import { Image } from '@/components/ui/image';

const CHARACTERS = [
  {
    name: 'Batty',
    slug: 'corgi',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/a885beeebb7d90cf30f86b16959af643_Batty-halo.png',
  },
  {
    name: 'Cally',
    slug: 'calico',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/7d83610c90b2db45bd32f86658c3356a_Cally-halo.png',
  },
  {
    name: 'Dount',
    slug: 'pug',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/706ce0910bc6c0c9a658dae61a812422_Dount-halo.png',
  },
  {
    name: 'Mr. Tabbs',
    slug: 'tabby',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/9d239094e69e2413c164ed6a61801ffa_MrTabbs-halo.png',
  },
  {
    name: 'Muddy',
    slug: 'poodle',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/d33b216bd069f3f76694ef3b238bc683_Muddy-halo.png',
  },
  {
    name: 'Overcooked',
    slug: 'black-cat',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/b9d58ed0e8ab1012662702c4ac5a7e18_Overcooked-halo.png',
  },
];

export default function GreenhillCharacters({ onSelect }) {
  return (
    <ul className="mx-auto grid w-full max-w-3xl grid-cols-3 gap-4 sm:grid-cols-6 sm:gap-3">
      {CHARACTERS.map((character) => (
        <li key={character.name} className="text-center">
          <button
            type="button"
            onClick={() => onSelect?.(character.slug)}
            aria-label={`See the drawing of ${character.name}`}
            className="group mx-auto block w-full cursor-pointer rounded-full transition-transform duration-200 hover:-translate-y-0.5 hover:ring-2 hover:ring-[#eae6dd]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eae6dd]"
          >
            <Image
              src={character.src}
              alt={`${character.name} character headshot`}
              className="mx-auto block aspect-square w-full rounded-full"
            />
          </button>
          <span className="mt-2 block [font-family:Montserrat,sans-serif] text-[12px] text-[#eae6dd]/75">
            {character.name}
          </span>
        </li>
      ))}
    </ul>
  );
}