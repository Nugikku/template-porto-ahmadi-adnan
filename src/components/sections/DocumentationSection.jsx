'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DOCUMENTATION_DATA } from '@/data/portfolioData';

export function DocumentationSection({ items = DOCUMENTATION_DATA }) {
  const categories = ['Semua', ...Array.from(new Set(items.map((item) => item.category)))];
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeDoc, setActiveDoc] = useState(null);

  const filteredItems =
    selectedCategory === 'Semua'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveDoc(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDoc]);

  return (
    <section
      id="dokumentasi"
      aria-labelledby="dokumentasi-heading"
      className="scroll-mt-20 border-t border-[#171412]/12 bg-[#f6f4f0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff4829] uppercase">
                03 / Dokumentasi
              </p>
              <h2
                id="dokumentasi-heading"
                className="mt-3 font-[family-name:var(--font-inter)] text-3xl font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-4xl"
              >
                Catatan &amp; Panduan
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#595450] sm:text-base">
                Dokumentasi singkat mengenai arsitektur statis, sistem warna, serta cara deployment portofolio ini di Vercel.
              </p>

              <div
                role="group"
                aria-label="Filter kategori dokumentasi"
                className="mt-8 flex flex-wrap gap-2"
              >
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        'min-h-[44px] rounded-full border px-4 text-xs font-semibold tracking-[0.06em] uppercase transition-colors',
                        isActive
                          ? 'border-[#171412] bg-[#171412] text-[#f6f4f0]'
                          : 'border-[#171412]/25 bg-transparent text-[#171412] hover:border-[#171412]'
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right editorial ledger */}
          <div className="lg:col-span-8">
            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-[#171412]/15 bg-[#efe9df] p-8">
                <p className="font-semibold text-[#171412]">
                  Tidak ada dokumentasi pada kategori &ldquo;{selectedCategory}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('Semua')}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-[#171412] px-5 text-xs font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase transition-colors hover:bg-[#ff4829]"
                >
                  Tampilkan Semua
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#171412]/15 border-y border-[#171412]/15">
                {filteredItems.map((doc) => (
                  <article key={doc.id} className="py-7 sm:py-9">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-5">
                        <span className="font-mono text-sm font-semibold text-[#ff4829]">
                          {doc.index}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#595450] uppercase">
                            <span>{doc.category}</span>
                            <span aria-hidden="true">/</span>
                            <span>{doc.date}</span>
                          </div>
                          <h3 className="mt-2 text-xl font-bold tracking-[-0.02em] text-[#171412] sm:text-2xl">
                            {doc.title}
                          </h3>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#595450] sm:text-base">
                            {doc.summary}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveDoc(doc)}
                        aria-label={`Baca catatan ${doc.title}`}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-[#171412]/30 px-4 text-xs font-semibold tracking-[0.08em] text-[#171412] uppercase transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]"
                      >
                        <span>Baca</span>
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal reader for documentation */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/65 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveDoc(null);
          }}
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#171412]/20 bg-[#f6f4f0] p-6 text-[#171412] shadow-2xl sm:p-10">
            <div className="flex items-start justify-between gap-4 border-b border-[#171412]/15 pb-5">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-[#ff4829] uppercase">
                  {activeDoc.index} / {activeDoc.category} / {activeDoc.date}
                </p>
                <h3
                  id="doc-modal-title"
                  className="mt-2 font-[family-name:var(--font-inter)] text-2xl font-black tracking-[-0.02em] uppercase"
                >
                  {activeDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Tutup catatan"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:bg-[#171412] hover:text-[#f6f4f0]"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#171412]/90 sm:text-base">
              {activeDoc.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex justify-end border-t border-[#171412]/15 pt-5">
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#171412] px-6 text-xs font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase transition-colors hover:bg-[#ff4829]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
