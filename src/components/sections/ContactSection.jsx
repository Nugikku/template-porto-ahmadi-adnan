'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { HERO_DATA, SITE_CONFIG } from '@/data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorMsg('Mohon lengkapi nama, alamat email, dan pesan Anda sebelum mengirim.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorMsg('Format alamat email belum valid.');
      return;
    }

    setStatus('submitting');

    // Karena website ini statis tanpa database, kita menyiapkan tautan mailto sekaligus konfirmasi UI
    const subject = encodeURIComponent(`Pesan Portofolio dari ${name.trim()}`);
    const body = encodeURIComponent(
      `Nama: ${name.trim()}\nEmail: ${email.trim()}\n\nPesan:\n${message.trim()}`
    );

    window.setTimeout(() => {
      setStatus('sent');
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    }, 250);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setStatus('idle');
    setErrorMsg('');
  };

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="scroll-mt-20 bg-[#171412] py-20 text-[#f6f4f0] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff4829] uppercase">
              06 / Kontak
            </p>
            <h2
              id="kontak-heading"
              className="mt-3 font-[family-name:var(--font-inter)] text-3xl font-black tracking-[-0.03em] uppercase sm:text-5xl"
            >
              Mari Berdiskusi
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#f6f4f0]/75 sm:text-base">
              Terbuka untuk kolaborasi pembuatan website, proyek frontend Next.js, atau diskusi teknis seputar arsitektur web statis.
            </p>

            <div className="mt-10 space-y-4 border-t border-[#f6f4f0]/15 pt-8">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group flex min-h-[44px] items-center justify-between border-b border-[#f6f4f0]/12 py-3 text-sm transition-colors hover:text-[#ff4829]"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail className="size-4 text-[#ff4829]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </span>
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>

              {HERO_DATA.socialLinks
                .filter((link) => !link.href.startsWith('mailto:'))
                .map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[44px] items-center justify-between border-b border-[#f6f4f0]/12 py-3 text-sm transition-colors hover:text-[#ff4829]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#f6f4f0]/15 bg-[#f6f4f0]/[0.04] p-6 sm:p-10">
              {status === 'sent' ? (
                <div className="py-8">
                  <CheckCircle2 className="size-10 text-[#ff4829]" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-bold">Aplikasi email dibuka</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#f6f4f0]/75">
                    Draf pesan Anda telah disiapkan untuk dikirim ke {SITE_CONFIG.email}. Jika aplikasi email tidak terbuka otomatis, Anda dapat menyalin alamat email di sebelah kiri.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-[#f6f4f0]/30 px-5 text-xs font-semibold tracking-[0.08em] uppercase transition-colors hover:border-[#ff4829] hover:bg-[#ff4829]"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono text-xs tracking-[0.12em] text-[#f6f4f0]/80 uppercase">
                        Nama
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama Anda"
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#f6f4f0]/20 bg-[#171412] px-4 py-2.5 text-sm text-[#f6f4f0] placeholder:text-[#f6f4f0]/40 focus:border-[#ff4829] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block font-mono text-xs tracking-[0.12em] text-[#f6f4f0]/80 uppercase">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#f6f4f0]/20 bg-[#171412] px-4 py-2.5 text-sm text-[#f6f4f0] placeholder:text-[#f6f4f0]/40 focus:border-[#ff4829] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block font-mono text-xs tracking-[0.12em] text-[#f6f4f0]/80 uppercase">
                      Pesan
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan pesan atau detail kebutuhan Anda di sini..."
                      className="mt-2 w-full rounded-lg border border-[#f6f4f0]/20 bg-[#171412] px-4 py-3 text-sm text-[#f6f4f0] placeholder:text-[#f6f4f0]/40 focus:border-[#ff4829] focus:outline-none"
                    />
                  </div>

                  {status === 'error' && errorMsg && (
                    <p role="alert" className="text-sm font-medium text-[#ff7457]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#ff4829] px-7 text-xs font-semibold tracking-[0.1em] text-[#f6f4f0] uppercase transition-colors hover:bg-[#f6f4f0] hover:text-[#171412] disabled:opacity-60"
                  >
                    <span>{status === 'submitting' ? 'Menyiapkan...' : 'Kirim Pesan'}</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
