"use client";

import { usePathname } from "next/navigation";
import { logout } from "@/server/actions";

const links = [
  { href: "/admin", label: "Resumen" },
  { href: "/admin/template", label: "Plantilla" },
  { href: "/admin/vehicles", label: "Autos" },
  { href: "/admin/import", label: "Importar" },
  { href: "/admin/voting", label: "Votación" },
  { href: "/admin/settings", label: "Ajustes" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="admin-shell">
      <aside className="admin-nav">
        <a href="/admin">
          <img src="/brand/historias.png" alt="Historias de Autos" />
        </a>
        {links.map((link) => {
          const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
          return (
            <a key={link.href} href={link.href} className={active ? "active" : undefined}>
              {link.label}
            </a>
          );
        })}
        <a href="/" target="_blank" rel="noreferrer">
          Ver sitio
        </a>
        <form action={logout}>
          <button className="linkish" type="submit">
            Salir
          </button>
        </form>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
