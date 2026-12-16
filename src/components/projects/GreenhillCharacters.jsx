import { Image } from '@/components/ui/image';

const CHARACTERS = [
  {
    name: 'Batty',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/dd220804a3c5fc1516f6f96d00bfc4b7_Batty.png',
  },
  {
    name: 'Cally',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/c1545c76b570b0bd6ea8a159a29c6fa1_Cally.png',
  },
  {
    name: 'Dount',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/1730aaaf9a7e68bd3c445e6a2c739947_Dount.png',
  },
  {
    name: 'Mr. Tabbs',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/f138a16d62ac0728e2f698a1a95e0a7d_MrTabbs.png',
  },
  {
    name: 'Muddy',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/27eaf706c7884b584e3fc3f09c1ef430_Muddy.png',
  },
  {
    name: 'Overcooked',
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/90b37a907348c95fe6208c356c71fab1_Overcooked.png',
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