import { Cat } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="hidden lg:flex justify-between py-5 items-center sticky top-0 h-20 bg-zinc-950 z-50">
      <div>
        <Cat size={65} />
      </div>
      <ul className="flex font-medium gap-5">
        <li className="text-lg">Home</li>
        <li className="text-lg">About</li>
        <li className="text-lg">Projects</li>
        <li className="text-lg">Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
