"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, type MouseEvent, type ReactNode } from "react";

const HOME_SCROLL_KEY = "cc-home-scroll";

function readHomeScroll() {
  const raw = sessionStorage.getItem(HOME_SCROLL_KEY);
  if (raw == null) return null;
  const y = Number(raw);
  return Number.isFinite(y) && y >= 0 ? y : null;
}

function rememberHomeScroll(y: number) {
  sessionStorage.setItem(HOME_SCROLL_KEY, String(y));
}

/**
 * The back link pushes `/` again. Next then scrolls the document to the top
 * inside the same view transition, so the new snapshot is the hero. Saving the
 * offset and restoring it in a layout effect puts the car back on screen
 * before that snapshot.
 *
 * The key is cleared on the next frame, not in the effect, because Strict Mode
 * runs the effect twice and the cleanup would drop it before the second pass.
 */
export function RestoreHomeScroll() {
  useLayoutEffect(() => {
    const raw = sessionStorage.getItem(HOME_SCROLL_KEY);
    if (raw == null) return;
    const y = Number(raw);
    if (!Number.isFinite(y) || y < 0) {
      sessionStorage.removeItem(HOME_SCROLL_KEY);
      return;
    }
    const restore = () => window.scrollTo(0, y);
    restore();
    const frame = requestAnimationFrame(() => {
      restore();
      sessionStorage.removeItem(HOME_SCROLL_KEY);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return null;
}

function isPlainClick(event: MouseEvent<HTMLAnchorElement>) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey &&
    !event.defaultPrevented
  );
}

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
  const path = usePathname();
  const leavingHome = path === "/" && href.startsWith("/vehicles/");
  const returningHome = href === "/" && path.startsWith("/vehicles/");

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!isPlainClick(event)) return;
    if (leavingHome) {
      rememberHomeScroll(window.scrollY);
      return;
    }
    if (returningHome) {
      if (readHomeScroll() == null) rememberHomeScroll(0);
      return;
    }
    sessionStorage.removeItem(HOME_SCROLL_KEY);
  }

  return (
    <Link
      href={href}
      prefetch
      className={className}
      transitionTypes={types}
      scroll={returningHome ? false : undefined}
      onClick={onClick}
    >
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
