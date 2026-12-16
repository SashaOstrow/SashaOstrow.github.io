import { Image } from '@/components/ui/image';

const CHARACTERS = [
  {
    name: 'Batty',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/bc36c377e9de849d048a521d62ebf0c4_Batty-clean.png',
  },
  {
    name: 'Cally',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/b43d9e8aabb270eaaa1d35b670cb5c7c_Cally-clean.png',
  },
  {
    name: 'Dount',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/24a44a2e49e0b22651a7cb0794ad569f_Dount-clean.png',
  },
  {
    name: 'Mr. Tabbs',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/7822e0fabafa337765e649dd9605e7f8_MrTabbs-clean.png',
  },
  {
    name: 'Muddy',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/ff10a14ca3a68861f81fc689d01391a4_Muddy-clean.png',
  },
  {
    name: 'Overcooked',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/53249630a68366af6634c5b7b90850f4_Overcooked-clean.png',
  },
];

export default function GreenhillCharacters() {
  return (
    <ul className="mx-auto grid w-full max-w-3xl grid-cols-3 gap-4 sm:grid-cols-6 sm:gap-3">
      {CHARACTERS.map((character) => (
        <li key={character.name} className="text-center">
          <Image
            src={character.src}
            alt={`${character.name} character headshot`}
            className="mx-auto block aspect-square w-full rounded-full"
          />
          <span className="mt-2 block [font-family:Montserrat,sans-serif] text-[12px] text-[#eae6dd]/75">
            {character.name}
          </span>
        </li>
      ))}
    </ul>
  );
}