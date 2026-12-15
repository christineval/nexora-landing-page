export default function SectionIntro({ title, description, id }) {
  return (
    <div id={id} className="scroll-mt-24">
      <h2 className="max-w-3xl text-balance text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink md:text-[44px]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted md:text-[18px]">
          {description}
        </p>
      )}
    </div>
  );
}
