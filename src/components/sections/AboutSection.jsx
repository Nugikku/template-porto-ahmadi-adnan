import { ABOUT_DATA } from '@/data/portfolioData';

export function AboutSection({ data = ABOUT_DATA }) {
  return (
    <section
      id="tentang"
      aria-labelledby="tentang-heading"
      className="scroll-mt-20 border-t border-[#171412]/12 bg-[#f6f4f0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff4829] uppercase">
          05 / Tentang
        </p>

        <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="tentang-heading"
              className="font-[family-name:var(--font-inter)] text-3xl font-black leading-[1.05] tracking-[-0.03em] text-[#171412] uppercase sm:text-4xl lg:text-5xl"
            >
              {data.headline}
            </h2>
            <div className="mt-6 h-1 w-16 bg-[#ff4829]" />
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-[#171412]/90 sm:text-lg">
              {data.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <dl className="mt-12 grid gap-6 border-t border-[#171412]/15 pt-8 sm:grid-cols-2">
              {data.capabilities.map((cap) => (
                <div key={cap.label}>
                  <dt className="font-mono text-xs tracking-[0.14em] text-[#595450] uppercase">
                    {cap.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-[#171412] sm:text-base">
                    {cap.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
