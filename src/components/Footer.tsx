import { SITE } from '../config';
import { useLang } from '../i18n';

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative z-[2] bg-black px-5 py-8 text-[14px] text-white/60 sm:px-8 gutter">
      <div className="mx-auto flex flex-wrap justify-between gap-4">
        <span>
          © {new Date().getFullYear()} {SITE.brand}
        </span>
        <span className="flex gap-6">
          <span>{t.footer.location}</span>
          <a href="legal.html" className="underline-offset-2 transition-colors hover:text-white hover:underline">
            {t.footer.legal}
          </a>
          <a href="#" className="transition-colors hover:text-white">
            {t.footer.top} ↑
          </a>
        </span>
      </div>
    </footer>
  );
}
