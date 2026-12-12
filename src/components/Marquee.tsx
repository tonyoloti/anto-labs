import { SITE } from '../config';

/** Fin bandeau décoratif : les compétences défilent en continu. */
export function Marquee() {
  const items = [...SITE.skills, ...SITE.skills];
  return (
    <div aria-hidden className="relative z-[2] border-t border-black/10 bg-[#f5f1ea] text-black/55">
      {/* Le fondu des bords est sur ce bloc intérieur : le fond reste opaque. */}
      <div className="marquee overflow-hidden py-5">
        <div className="marquee-track">
        {items.map((skill, index) => (
          <span key={index} className="flex items-center text-[13px] tracking-[0.18em] whitespace-nowrap uppercase">
            {skill}
            <span className="mx-7 text-[11px] text-[#d61f26] sm:mx-10">✳︎</span>
          </span>
        ))}
        </div>
      </div>
    </div>
  );
}
