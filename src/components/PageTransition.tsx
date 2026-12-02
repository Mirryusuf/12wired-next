"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

/**
 * On every route change: a black curtain with a silver edge lifts off the new
 * page while its content rises in. The `key`s remount both on navigation,
 * which restarts their CSS animations.
 *
 * The curtain is skipped on the first load — the intro (home) or the page's
 * own entrance already covers that. The count is derived during render (not
 * in an effect) so the curtain is in the very first frame of the new page;
 * an effect would show the page uncovered for a frame, then flash black.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [shown, setShown] = useState(pathname);
  const [navigations, setNavigations] = useState(0);

  if (shown !== pathname) {
    setShown(pathname);
    setNavigations((n) => n + 1);
  }

  return (
    <>
      {navigations > 0 ? <div key={navigations} aria-hidden className="route-curtain" /> : null}
      <div key={pathname} className="animate-page-in">
        {children}
      </div>
    </>
  );
}
