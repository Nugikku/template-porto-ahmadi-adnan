import { NAV_ITEMS, SITE_CONFIG } from '@/data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#171412]/15 bg-[#f6f4f0] text-[#171412]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <p className="text-sm font-bold tracking-[-0.01em] uppercase">
            {SITE_CONFIG.brandName}
          </p>
          <p className="mt-1 text-xs text-[#595450]">
            Portofolio statis Next.js (JSX) tanpa database. Siap di-deploy ke Vercel.
          </p>
        </div>

        <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.04em] text-[#171412]/80 uppercase transition-colors hover:text-[#ff4829]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="font-mono text-xs text-[#595450]">
          &copy; {currentYear} {SITE_CONFIG.brandName}
        </p>
      </div>
    </footer>
  );
}
