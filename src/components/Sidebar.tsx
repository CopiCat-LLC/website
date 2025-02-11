"use client"; // required if you plan to use state or hooks in Next.js App Router

import Link from "next/link";
import { usePathname } from "next/navigation"; // For highlighting active link (optional)

const Sidebar = () => {
  // Get current path to highlight active navigation item
  const pathname = usePathname();

  const navItems = [
    { name: "Overview", href: "/dashboard" },
    { name: "Projects", href: "/dashboard/projects" },
    { name: "Services", href: "/dashboard/services" },
    { name: "Team", href: "/dashboard/team" },
    { name: "Settings", href: "/dashboard/settings" },
  ];

  return (
    <aside className="bg-darkBg text-white w-64 min-h-screen p-4">
      <h2 className="text-2xl font-bold mb-8">CopiCat</h2>
      <nav className="flex flex-col space-y-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`p-2 rounded hover:bg-retroPink hover:text-darkBg transition ${
                isActive ? "bg-retroPink text-darkBg" : ""
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
