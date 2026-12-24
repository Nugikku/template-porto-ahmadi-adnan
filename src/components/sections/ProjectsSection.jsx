'use client';

import { useRef } from 'react';
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PROJECTS_DATA } from '@/data/portfolioData';

const host = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeOut = (t) => 1 - (1 - t) ** 3;
const ENTER = 0.72;

function arrived(j, v, count) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / ENTER));
}

function ProjectPreviewCanvas({ p }) {
  const bg = p.palette?.bg || '#efe9df';
  const ink = p.palette?.ink || '#171412';
  const secondary = p.palette?.secondary || p.accent || '#ff4829';

  if (p.image) {
    return (
      <img
        src={p.image}
        alt={`Tampilan ${p.name}`}
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        className="block aspect-[16/9] w-full object-cover object-top max-sm:aspect-[4/5]"
      />
    );
  }

  return (
    <div
      className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden p-6 max-sm:aspect-[4/5] sm:p-10 lg:p-14"
      style={{ backgroundColor: bg, color: ink }}
    >
      <div className="flex items-center justify-between border-b border-current/15 pb-4">
        <span className="font-mono text-xs tracking-[0.16em] uppercase opacity-75">
          {p.tag}
        </span>
        <span className="font-mono text-xs tracking-[0.16em] uppercase opacity-75">
          {p.year}
        </span>
      </div>

      <div className="my-auto max-w-2xl py-6">
        <div
          className="mb-4 h-1.5 w-14"
          style={{ backgroundColor: secondary }}
        />
        <h3 className="font-[family-name:var(--font-inter)] text-2xl font-black tracking-[-0.03em] uppercase sm:text-4xl lg:text-5xl">
          {p.name}
        </h3>
        <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-80 sm:text-base lg:text-lg">
          {p.summary}
        </p>
      </div>

      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.1em] uppercase opacity-65">
        <span>Static Export</span>
        <span aria-hidden="true">/</span>
        <span>{p.display ?? host(p.url)}</span>
      </div>
    </div>
  );
}

function VisitCorner({ p, ground }) {
  const R = 18;
  const corner = (
    <svg aria-hidden="true" width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  );

  return (
    <div className="absolute right-0 bottom-0 z-10">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Kunjungi ${p.name} di ${host(p.url)} (buka di tab baru)`}
        className="group flex min-h-[44px] items-center gap-4 rounded-tl-[20px] py-3 pr-2 pl-5 text-[#171412] outline-none sm:gap-5 sm:py-4 sm:pr-3 sm:pl-7"
        style={{ background: ground }}
      >
        <span className="flex flex-col leading-tight">
          <span className="max-w-[200px] truncate text-[15px] font-semibold tracking-[-0.015em] sm:max-w-xs sm:text-[18px]">
            {p.name}
          </span>
          <span className="text-[12px] text-[#595450] underline-offset-4 group-hover:underline group-focus-visible:underline sm:text-[14px]">
            {p.display ?? host(p.url)}
          </span>
        </span>
        <span
          className="grid size-11 shrink-0 place-items-center rounded-full text-[#f6f4f0] transition-transform duration-200 ease-out group-hover:rotate-45 group-active:scale-90 sm:size-[52px]"
          style={{ background: p.accent }}
        >
          <ArrowUpRight className="size-5 sm:size-6" strokeWidth={2.2} aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}

function DeckCard({ p, i, count, progress, still, ground }) {
  const above = (v) => {
    let n = 0;
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count);
    return Math.min(3, n);
  };

  const y = useTransform(progress, (v) => `${(1 - arrived(i, v, count)) * 108 - above(v) * 5}svh`);
  const rotateX = useTransform(progress, (v) => -(1 - arrived(i, v, count)) * 30 + above(v) * 5);
  const scale = useTransform(progress, (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.05);
  const filter = useTransform(
    progress,
    (v) => `blur(${((1 - arrived(i, v, count)) ** 2 * 12 + above(v) * 1.1).toFixed(2)}px)`
  );
  const dim = useTransform(progress, (v) => above(v) * 0.15);
  const stillY = useTransform(progress, (v) => (arrived(i, v, count) >= 0.5 ? '0svh' : '110svh'));

  return (
    <motion.article
      aria-label={`${p.name}: ${p.summary}`}
      className="col-start-1 row-start-1 mt-[3svh] w-[min(100%,calc(82svh*16/9),1380px)] origin-[50%_25%] will-change-[transform,filter] max-sm:w-full"
      style={{ zIndex: i + 1, ...(still ? { y: stillY } : { y, rotateX, scale, filter }) }}
    >
      <div
        className="relative overflow-hidden rounded-[24px] border border-[#171412]/12 shadow-[0_40px_80px_-35px_rgba(23,20,18,0.35)]"
        style={{ background: ground }}
      >
        <ProjectPreviewCanvas p={p} />
        <VisitCorner p={p} ground={ground} />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#171412]"
          style={{ opacity: still ? 0 : dim }}
        />
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ projects = PROJECTS_DATA, ground = '#f6f4f0', className }) {
  const deck = useRef(null);
  const reduce = useReducedMotion() ?? false;
  const count = projects.length;
  const { scrollYProgress } = useScroll({ target: deck, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 380, damping: 48, mass: 0.35 });

  return (
    <section
      id="projek"
      aria-labelledby="projek-heading"
      className={cn('scroll-mt-20 border-t border-[#171412]/12 bg-[#f6f4f0] pt-16 sm:pt-24', className)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#171412]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff4829] uppercase">
              02 / Projek
            </p>
            <h2
              id="projek-heading"
              className="mt-3 font-[family-name:var(--font-inter)] text-3xl font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-5xl"
            >
              Karya Terpilih
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#595450] sm:text-base">
            Gulir ke bawah untuk melihat tumpukan kartu proyek. Data di bawah ini menggunakan contoh placeholder yang dapat Anda ganti di berkas data portofolio.
          </p>
        </div>
      </div>

      {count === 0 ? (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
          <div className="rounded-2xl border border-[#171412]/15 bg-[#efe9df] p-8 text-center">
            <p className="font-medium text-[#171412]">Belum ada proyek yang ditampilkan.</p>
            <p className="mt-2 text-sm text-[#595450]">
              Tambahkan entri proyek pada <code className="font-mono">src/data/portfolioData.js</code> untuk menampilkannya di sini.
            </p>
          </div>
        </div>
      ) : (
        <MotionConfig reducedMotion="user">
          <div
            ref={deck}
            className="relative w-full"
            style={{ height: `${Math.max(1, count) * 95}svh` }}
          >
            <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-4 [perspective:1800px] sm:px-10 lg:px-14">
              {projects.map((p, i) => (
                <DeckCard
                  key={p.url + i}
                  p={p}
                  i={i}
                  count={count}
                  progress={progress}
                  still={reduce}
                  ground={ground}
                />
              ))}
            </div>
          </div>
        </MotionConfig>
      )}
    </section>
  );
}
