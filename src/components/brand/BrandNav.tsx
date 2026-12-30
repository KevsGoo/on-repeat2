"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_OUT } from "@/lib/motion";
import { supabase } from "@/lib/supabase";
import { ContactForm } from "@/components/contact-form";
import { Button } from "glisse";

interface MenuItem {
  id: string;
  label: string;
  slug: string;
  position: number;
  is_visible: boolean;
}

const FALLBACK_MENU_ITEMS: MenuItem[] = [
  { id: "home", label: "Inicio", slug: "home", position: 0, is_visible: true },
  { id: "videos", label: "Videos", slug: "videos", position: 1, is_visible: true },
  { id: "cover", label: "Cover", slug: "cover", position: 2, is_visible: true },
  { id: "magazines", label: "Magazines", slug: "magazines", position: 3, is_visible: true },
  { id: "social-media", label: "Social", slug: "social-media", position: 4, is_visible: true },
];

const PRODUCTION_ITEM: MenuItem = {
  id: "pricing",
  label: "Producción",
  slug: "pricing",
  position: 90,
  is_visible: true,
};

function withProduction(items: MenuItem[]) {
  if (items.some((item) => item.slug === "pricing")) return items;
  const socialIndex = items.findIndex((item) => item.slug === "social-media");
  if (socialIndex === -1) return [...items, PRODUCTION_ITEM];
  return [...items.slice(0, socialIndex), PRODUCTION_ITEM, ...items.slice(socialIndex)];
}

function hrefFor(item: MenuItem) {
  return item.slug === "home" ? "/" : `/${item.slug}`;
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/pricing") {
    return pathname === "/pricing" || pathname.startsWith("/checkout");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

const NAV_LINK_CLASS =
  "or-mono inline-flex min-h-11 items-center text-[14px] uppercase leading-[1.5] tracking-[0.42px] transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]";

export function BrandNav() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(FALLBACK_MENU_ITEMS);
  const [isOpen, setIsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    let active = true;

    const fetchMenuItems = async () => {
      try {
        const { data, error } = await supabase
          .from("menu_items")
          .select("*")
          .eq("is_visible", true)
          .order("position");

        if (!active || error) return;
        if (data && data.length > 0) setMenuItems(data);
      } catch {
        // Keep the fallback menu; the nav must never disappear.
      }
    };

    fetchMenuItems();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight - 90);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setIsOpen(false);
    setContactOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const items = useMemo(() => withProduction(menuItems), [menuItems]);
  const navItems = items.filter((item) => item.slug !== "home");
  const leftItems = navItems.slice(0, 3);
  const rightItems = navItems.slice(3);
  const solid = !isHome || scrolled || isOpen;

  const renderDesktopLink = (item: MenuItem) => {
    const href = hrefFor(item);
    const active = isActivePath(pathname, href);
    return (
      <Link
        key={item.id}
        href={href}
        className={NAV_LINK_CLASS}
        aria-current={active ? "page" : undefined}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <>
      <div className="az-grain" aria-hidden="true" />

      <header
        className={`inset-x-0 top-0 z-[80] text-[var(--or-paper-cream)] transition-colors duration-200 ${
          isHome ? "fixed" : "relative"
        } ${solid ? "bg-[var(--or-gallery-black)]" : "bg-transparent"}`}
      >
        {/* Desktop: split nav, centred wordmark (measured 77px bar). */}
        <div
          className={`relative hidden h-[77px] items-center px-[30px] transition-opacity duration-200 md:flex ${
            isHome && !scrolled ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <nav className="flex flex-1 items-center gap-14" aria-label="Navegación principal">
            {leftItems.map(renderDesktopLink)}
          </nav>

          {!isHome && (
            <Link
              href="/"
              className="az-wordmark absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[26px] leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]"
              aria-label="On Repeat — inicio"
            >
              On Repeat
            </Link>
          )}

          <div className="flex flex-1 items-center justify-end gap-14">
            {rightItems.map(renderDesktopLink)}
            <Button
              variant="glass"
              className="or-glisse"
              onClick={() => setContactOpen(true)}
            >
              Contacto
            </Button>
          </div>
        </div>

        {/* Mobile bar. */}
        <div
          className={`flex h-16 items-center justify-between px-5 transition-opacity duration-200 md:hidden ${
            isHome && !scrolled ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          {!isHome ? (
            <Link
              href="/"
              className="az-wordmark whitespace-nowrap text-[22px] leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]"
              aria-label="On Repeat — inicio"
            >
              On Repeat
            </Link>
          ) : (
            <span className="w-10" aria-hidden="true" />
          )}

          <Button
            variant="glass"
            size="lg"
            icon={
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="3" y="6.5" width="18" height="2" rx="1" />
                <rect x="3" y="11.5" width="18" height="2" rx="1" />
                <rect x="3" y="16.5" width="18" height="2" rx="1" />
              </svg>
            }
            onClick={() => setIsOpen((value) => !value)}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            aria-controls="brand-mobile-menu"
          />
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="brand-mobile-menu"
            id="brand-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="fixed inset-0 z-[120] flex flex-col overflow-y-auto bg-[var(--or-gallery-black)] text-[var(--or-paper-cream)] md:hidden"
          >
            <div className="flex h-16 shrink-0 items-center justify-between px-5">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="az-wordmark whitespace-nowrap text-[30px] leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]"
                aria-label="On Repeat — inicio"
              >
                On Repeat
              </Link>
              <Button
                ref={closeRef}
                variant="glass"
                size="lg"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                }
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar menú"
              />
            </div>

            <nav className="px-5 pt-[9vh]" aria-label="Navegación principal">
              <ul>
                {navItems.map((item, index) => {
                  const href = hrefFor(item);
                  const active = isActivePath(pathname, href);
                  return (
                    <motion.li
                      key={item.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : DURATION.fast,
                        delay: reduceMotion ? 0 : 0.03 + index * 0.035,
                        ease: EASE_OUT,
                      }}
                    >
                      <Link
                        href={href}
                        onClick={() => setIsOpen(false)}
                        className="or-editorial flex items-baseline gap-3 py-1 text-[40px] leading-[1.12] transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]"
                        aria-current={active ? "page" : undefined}
                      >
                        {item.label}
                        {active && (
                          <span
                            className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--or-rust)]"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
                <li className="pt-4">
                  <Button
                    variant="glass"
                    size="lg"
                    onClick={() => {
                      setIsOpen(false);
                      setContactOpen(true);
                    }}
                  >
                    Contacto
                  </Button>
                </li>
              </ul>
            </nav>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 px-5 pb-8 pt-10">
              <a
                href="mailto:onrepeattco@gmail.com"
                className="or-mono text-[14px] uppercase leading-[1.5] tracking-[0.42px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]"
              >
                onrepeattco@gmail.com
              </a>
              <span className="or-mono text-[12px] uppercase leading-[1.2] tracking-[0.36px] opacity-60">
                Bogotá · Colombia
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactForm isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}

export default BrandNav;
