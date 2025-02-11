import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-retroPink text-white py-4">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-xl font-bold">My Retro Dashboard</h1>
        <div className="space-x-4">
          <Link href="/" className="hover:text-neonBlue">Home</Link>
          <Link href="/dashboard" className="hover:text-neonBlue">Dashboard</Link>
          <Link href="/profile" className="hover:text-neonBlue">Profile</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
