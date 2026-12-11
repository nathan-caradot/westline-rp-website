"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

const ACTIVE_CLASS = "page-loader--active";
const LOADER_DURATION = 560;

export function PageTransitionLoader() {
  const pathname = usePathname();
  const loaderRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const scheduleStop = useCallback(() => {
    stopTimer();
    timerRef.current = setTimeout(() => loaderRef.current?.classList.remove(ACTIVE_CLASS), LOADER_DURATION);
  }, [stopTimer]);

  const startLoader = useCallback(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    loader.classList.remove(ACTIVE_CLASS);
    void loader.offsetWidth;
    loader.classList.add(ACTIVE_CLASS);
    scheduleStop();
  }, [scheduleStop]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) return;

      startLoader();
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [startLoader]);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    if (!loader.classList.contains(ACTIVE_CLASS)) startLoader();
    else scheduleStop();
    return stopTimer;
  }, [pathname, scheduleStop, startLoader, stopTimer]);

  return (
    <div ref={loaderRef} className="page-loader page-loader--active" role="status" aria-label="Chargement de la page">
      <div className="page-loader__brand">
        <Image src="/images/logo-sans-fond.png" alt="" width={112} height={112} priority />
        <span>WESTLINE</span>
      </div>
      <div className="page-loader__track" aria-hidden="true"><i /></div>
    </div>
  );
}
