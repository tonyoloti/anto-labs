import { SITE } from '../config';

/** Bandeau décoratif : les compétences défilent en continu. */
export function Marquee() {
  const items = [...SITE.skills, ...SITE.skills];
  return (
    <div aria-hidden className="marquee relative z-[2] overflow-hidden bg-black py-6 text-white sm:py-8">
      <div className="marquee-track">
        {items.map((skill, index) => (
          <span
            key={index}
            className="flex items-center text-[28px] tracking-tight whitespace-nowrap sm:text-[44px]"
            style={{ fontFamily: 'var(--font-heading)' }}>
            {skill}
            <span className="mx-6 text-[#d61f26] sm:mx-10">✳︎</span>
          </span>
        ))}
      </div>
    </div>
  );
}
