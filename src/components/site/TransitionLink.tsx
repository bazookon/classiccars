"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function TransitionLink({
  href,
  types = [],
  className,
  children,
}: {
  href: string;
  types?: string[];
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} prefetch className={className} transitionTypes={types}>
      {children}
    </Link>
  );
}

export function HomeLink({ className, children }: { className?: string; children: ReactNode }) {
  const path = usePathname();
  const types = path.startsWith("/vehicles/") ? ["nav-back"] : ["nav-fade"];
  return (
    <TransitionLink href="/" types={types} className={className}>
      {children}
    </TransitionLink>
  );
}
