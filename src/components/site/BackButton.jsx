import { Link } from 'react-router-dom';

export default function BackButton({ to = '/#projects' }) {
  return (
    <div className="mt-[70px] text-center">
      <Link
        to={to}
        className="inline-block rounded-full border border-white bg-transparent px-[100px] py-5 [font-family:Montserrat,sans-serif] text-[15px] text-[#eae6dd] transition-all duration-300 hover:-translate-y-1 hover:bg-[#2e333c] hover:font-bold hover:text-white"
      >
        Back
      </Link>
    </div>
  );
}