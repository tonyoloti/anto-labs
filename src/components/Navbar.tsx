import { useEffect, useState } from 'react';

import { SITE } from '../config';
import { LangSwitch, useLang } from '../i18n';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function Navbar() {
  const { t } = useLang();
  const nav = [
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.contact, href: '#contact' },
  ];
  const [open, setOpen] = useState(false);
  // Texte blanc sur fond sombre ; noir quand le menu mobile (fond blanc) est ouvert.
  // Une fois la vidéo dépassée, la barre prend un fond clair et du texte noir.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const onVideo = SITE.heroTone === 'dark' && !scrolled;
  const ink = onVideo ? 'text-white' : 'text-black';
  const bar = onVideo && !open ? 'bg-white' : 'bg-black';
  const contact = `mailto:${SITE.email}`;

  return (
    <>
      <div aria-hidden className="scroll-progress fixed top-0 left-0 z-[11] h-[3px] w-full bg-[#d61f26]" />
      <nav
        className={`fixed top-0 left-0 z-10 flex w-full items-center justify-between px-5 py-4 gutter transition-all duration-300 sm:px-8 sm:py-5 md:grid md:grid-cols-[1fr_auto_1fr] ${scrolled ? 'border-b border-black/10 bg-[#f5f1ea]/85 backdrop-blur-md md:py-4' : 'border-b border-transparent md:py-7'}`}>
        <a href="#" className={`relative z-20 flex items-center gap-3 transition-colors ${open ? 'text-black' : ink}`}>
          <span className="text-[21px] tracking-tight sm:text-[24px]" style={{ fontFamily: 'var(--font-heading)' }}>
            {SITE.brand}®
          </span>
          <span className="text-[22px] select-none sm:text-[25px]" style={{ letterSpacing: '-0.02em' }}>
            ✳︎
          </span>
        </a>

        <div className={`hidden items-center gap-10 text-[16px] md:flex lg:gap-12 ${ink}`}>
          {nav.map((link) => (
            <a key={link.href} href={link.href} className="group relative py-1 transition-opacity hover:opacity-80">
              {link.label}
              <span className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className={`hidden items-center justify-self-end gap-5 md:flex ${ink}`}>
          <LangSwitch />
          <a
            href={SITE.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-opacity hover:opacity-60">
            <GitHubIcon className="h-5 w-5" />
          </a>
          {SITE.links.linkedin ? (
            <a
              href={SITE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition-opacity hover:opacity-60">
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </a>
          ) : null}
          <a href={contact} className={`rounded-full border px-5 py-2 text-[15px] transition-colors ${onVideo ? 'border-white hover:bg-white hover:text-black' : 'border-black hover:bg-black hover:text-white'}`}>
            {t.nav.getInTouch}
          </a>
        </div>

        <div className={`relative z-20 flex items-center gap-4 md:hidden ${open ? 'text-black' : ink}`}>
          <LangSwitch />
        <button
          type="button"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex flex-col gap-[5px] p-1">
          <span className={`h-[2px] w-6 ${bar} transition-all duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`h-[2px] w-6 ${bar} transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`h-[2px] w-6 ${bar} transition-all duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
        </div>
      </nav>

      <div
        className="fixed inset-0 z-[9] flex flex-col justify-center gap-8 bg-white/95 px-8 backdrop-blur-sm transition-opacity duration-300 md:hidden"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }}>
        {nav.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-[32px] font-medium text-black">
            {link.label}
          </a>
        ))}
        <a href={contact} onClick={() => setOpen(false)} className="text-[32px] font-medium text-black underline underline-offset-2">
          {t.nav.getInTouch}
        </a>
        <div className="flex gap-6 text-black">
          <a href={SITE.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon className="h-7 w-7" />
          </a>
          {SITE.links.linkedin ? (
            <a href={SITE.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon className="h-7 w-7" />
            </a>
          ) : null}
        </div>
      </div>
    </>
  );
}
