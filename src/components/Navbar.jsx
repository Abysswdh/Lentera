"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Plus, Search, X } from "lucide-react";
import AuthButton from "@/components/AuthButton";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import { createClient } from "@/lib/supabase/client";

const NAV_LINKS = [
  { href: "/jelajah", label: "Jelajah" },
  { href: "/petisi", label: "Petisi" },
  { href: "/urun-dana", label: "Urun Dana" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [pageNavSection, setPageNavSection] = useState(null);
  const [hasHero, setHasHero] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const syncPageState = () => {
      setHasHero(Boolean(document.getElementById("guest-hero")));
      setPageNavSection(
        document
          .querySelector("[data-nav-section]")
          ?.getAttribute("data-nav-section") || null
      );
      setScrolled(window.scrollY > 36);
    };

    syncPageState();
    window.addEventListener("scroll", syncPageState, { passive: true });

    const mainEl = document.querySelector("main");
    const observer = mainEl ? new MutationObserver(syncPageState) : null;
    if (observer && mainEl) {
      observer.observe(mainEl, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-nav-section"],
      });
    }

    return () => {
      window.removeEventListener("scroll", syncPageState);
      observer?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) {
      setAuthReady(true);
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user || null);
      setAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const isTransparent = hasHero && !scrolled && !open;
  const activeNav =
    NAV_LINKS.find((item) => pathname === item.href)?.href ||
    pageNavSection ||
    null;
  const indicatorNav = hoveredNav ?? activeNav;

  function handleSearch(event) {
    event.preventDefault();
    const targetPath = pathname === "/urun-dana" ? "/urun-dana" : "/petisi";
    const trimmed = searchTerm.trim();
    setOpen(false);
    router.push(
      trimmed ? `${targetPath}?q=${encodeURIComponent(trimmed)}` : targetPath
    );
  }

  return (
    <header
      className={`${
        hasHero ? "fixed left-0 right-0 top-0" : "sticky top-0"
      } z-40 transition-all duration-300 ${
        isTransparent
          ? "border-b border-transparent bg-transparent"
          : "border-b border-neutral-200/80 bg-white/95 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-18 w-full max-w-[1680px] items-center justify-between gap-4 px-6 sm:px-10 lg:px-14 xl:px-20">
        {/* Left: Brand + Stage Navigation */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            onClick={() => setOpen(false)}
          >
            <img
              src={
                isTransparent
                  ? "/logos/lentera-wordmark-white.svg"
                  : "/logos/lentera-wordmark-dark.svg"
              }
              alt="Lentera"
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <div
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = activeNav === item.href;
              const isCurrent = indicatorNav === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.href)}
                  onFocus={() => setHoveredNav(item.href)}
                  onBlur={() => setHoveredNav(null)}
                  className={`relative py-1.5 text-sm font-semibold transition-colors ${
                    isTransparent
                      ? active || isCurrent
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                      : active
                      ? "text-orange-600"
                      : isCurrent
                      ? "text-neutral-950"
                      : "text-neutral-600 hover:text-neutral-950"
                  }`}
                >
                  {item.label}
                  {isCurrent && (
                    <motion.span
                      layoutId="navbar-link-underline"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      className="bg-lentera-gradient pointer-events-none absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Center: Compact Search Bar */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-xs flex-1 lg:block"
        >
          <div className="relative">
            <Search
              className={`pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 ${
                isTransparent ? "text-white/65" : "text-neutral-400"
              }`}
            />
            <input
              id="navbar-search-desktop"
              name="q"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari inovasi atau lokasi..."
              className={`w-full rounded-lg border py-1.5 pl-8.5 pr-3 text-xs outline-none transition-colors ${
                isTransparent
                  ? "border-white/25 bg-white/10 text-white placeholder:text-white/65 focus:border-white/60"
                  : "border-neutral-200 bg-neutral-50/70 text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-950 focus:bg-white"
              }`}
            />
          </div>
        </form>

        {/* Right: Creator Modal Action + Avatar/Masuk */}
        <div className="hidden items-center gap-3 md:flex">
          <CreateCampaignModal
            isLoggedIn={Boolean(user)}
            trigger={
              <span className="inline-flex items-center gap-1.5">
                <Plus className="h-3.5 w-3.5" />
                Mulai Petisi
              </span>
            }
            triggerClassName={`rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
              isTransparent
                ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
                : "border-neutral-200 bg-white text-neutral-900 hover:border-neutral-950"
            }`}
          />

          <AuthButton
            user={user}
            ready={authReady}
            inverted={isTransparent}
            onSignedOut={() => setUser(null)}
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className={`inline-flex items-center justify-center rounded-lg border p-2 md:hidden ${
            isTransparent
              ? "border-white/30 text-white"
              : "border-neutral-200 text-neutral-800"
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-neutral-200/80 bg-white md:hidden"
          >
            <div className="px-6 py-5">
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    id="navbar-search-mobile"
                    name="q"
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Cari inovasi atau lokasi..."
                    className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-2.5 pl-9 pr-3 text-sm text-neutral-900 outline-none focus:border-neutral-950 focus:bg-white"
                  />
                </div>
              </form>

              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const active = activeNav === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                        active
                          ? "bg-orange-50 text-orange-600"
                          : "text-neutral-700 hover:bg-neutral-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-3 border-t border-neutral-100 pt-3">
                <CreateCampaignModal
                  isLoggedIn={Boolean(user)}
                  onTriggerClick={() => setOpen(false)}
                  trigger={
                    <span className="inline-flex items-center justify-center gap-1.5">
                      <Plus className="h-4 w-4" />
                      Mulai Petisi
                    </span>
                  }
                  triggerClassName="mb-3 block w-full rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-center text-sm font-bold text-neutral-900 hover:border-neutral-950"
                />
                <AuthButton
                  user={user}
                  ready={authReady}
                  mobile
                  onNavigate={() => setOpen(false)}
                  onSignedOut={() => setUser(null)}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
