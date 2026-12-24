import { EDUCATION_DATA } from '@/data/portfolioData';

export function EducationSection({ items = EDUCATION_DATA }) {
  return (
    <section
      id="pendidikan"
      aria-labelledby="pendidikan-heading"
      className="scroll-mt-20 border-t border-[#171412]/12 bg-[#efe9df]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#171412]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff4829] uppercase">
              04 / Pendidikan
            </p>
            <h2
              id="pendidikan-heading"
              className="mt-3 font-[family-name:var(--font-inter)] text-3xl font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-5xl"
            >
              Riwayat Akademik
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#595450]">
            Daftar latar belakang pendidikan dan pelatihan. Entri di bawah ini dapat disesuaikan langsung di <code className="font-mono">src/data/portfolioData.js</code>.
          </p>
        </div>

        <ol className="divide-y divide-[#171412]/15 border-b border-[#171412]/15">
          {items.map((edu, index) => (
            <li
              key={`${edu.institution}-${index}`}
              className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8"
            >
              <div className="sm:col-span-3">
                <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#ff4829] uppercase">
                  {edu.period}
                </span>
                <p className="mt-1 text-xs text-[#595450]">{edu.location}</p>
              </div>

              <div className="sm:col-span-5">
                <h3 className="text-lg font-bold tracking-[-0.015em] text-[#171412] sm:text-xl">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#171412]/80">
                  {edu.program}
                </p>
              </div>

              <div className="sm:col-span-4">
                <p className="text-sm leading-relaxed text-[#595450]">
                  {edu.notes}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
