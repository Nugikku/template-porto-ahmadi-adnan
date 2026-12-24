'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/MenuToggleIcon';
import { NAV_ITEMS, SITE_CONFIG } from '@/data/portfolioData';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.href.replace('#', ''))];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleNavClick = () => {
    setOpen(false);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 mx-auto w-full transition-all duration-300 ease-out',
        scrolled && !open
          ? 'md:top-4 md:max-w-5xl md:px-4'
          : 'max-w-none'
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className={cn(
          'mx-auto flex h-16 w-full items-center justify-between border-b px-4 transition-all duration-300 ease-out sm:px-6 lg:px-10',
          scrolled && !open
            ? 'border-[#171412]/15 bg-[#f6f4f0]/92 backdrop-blur-md md:rounded-full md:border md:shadow-[0_12px_32px_-16px_rgba(23,20,18,0.18)]'
            : 'border-[#171412]/10 bg-[#f6f4f0]'
        )}
      >
        <a
          href="#hero"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[15px] font-black tracking-[-0.02em] text-[#171412] uppercase transition-colors hover:text-[#ff4829]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 bg-[#ff4829]"
          />
          <span>{SITE_CONFIG.brandName}</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-[44px] items-center rounded-full px-3.5 text-[13px] font-medium tracking-[0.02em] transition-colors',
                  isActive
                    ? 'bg-[#171412] text-[#f6f4f0]'
                    : 'text-[#171412]/80 hover:bg-[#efe9df] hover:text-[#171412]'
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Tablet/Desktop CTA + Mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#kontak"
            className="hidden min-h-[44px] items-center gap-2 rounded-full border border-[#171412] bg-[#171412] px-4 text-[12px] font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase transition-colors hover:border-[#ff4829] hover:bg-[#ff4829] sm:inline-flex"
          >
            <span>Hubungi</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full border border-[#171412]/25 bg-[#f6f4f0] px-3.5 text-[12px] font-semibold tracking-[0.06em] text-[#171412] uppercase transition-colors hover:border-[#171412] lg:hidden"
          >
            <span>{open ? 'Tutup' : 'Menu'}</span>
            <MenuToggleIcon open={open} className="size-4" duration={250} />
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-nav-drawer"
        className={cn(
          'fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between border-t border-[#171412]/12 bg-[#f6f4f0] p-6 transition-opacity duration-200 lg:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none hidden opacity-0'
        )}
      >
        <div className="flex flex-col gap-2">
          {NAV_ITEMS.map((item, idx) => {
            const id = item.href.replace('#', '');
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex min-h-[48px] items-center justify-between border-b border-[#171412]/10 px-2 py-3 text-lg font-semibold transition-colors',
                  isActive ? 'text-[#ff4829]' : 'text-[#171412] hover:text-[#ff4829]'
                )}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#595450]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </a>
            );
          })}
        </div>

        <div className="border-t border-[#171412]/15 pt-5">
          <p className="font-mono text-xs tracking-[0.12em] text-[#595450] uppercase">
            {SITE_CONFIG.statusLabel}
          </p>
          <p className="mt-1 text-sm font-medium text-[#171412]">
            {SITE_CONFIG.statusDetail}
          </p>
          <a
            href="#kontak"
            onClick={handleNavClick}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#ff4829] px-5 text-sm font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase transition-colors hover:bg-[#171412]"
          >
            Kirim Pesan ke Ahmadi Adnan
          </a>
        </div>
      </div>
    </header>
  );
}
