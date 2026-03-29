import Link from "next/link";
import { usePathname } from "next/navigation";
interface navLink {
  href: string;
  children: React.ReactNode;
}
export default function NavLinks({ href, children }: navLink) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      className={`text-sm text-green-900  border-transparent font-bold transition-all p-1 ${isActive ? "border-b-2 border-green-700 " : ""}`}
    >
      {children}
    </Link>
  );
}
