export function PageHero({
  badge,
  title,
  description
}: {
  badge?: string;
  title: string;
  description: string;
}) {
  return (
    <section className="mb-8">
      {badge ? <p className="mb-2 text-sm uppercase tracking-[0.22em] text-[#8d6d45]">{badge}</p> : null}
      <h1 className="font-display text-[42px] leading-[1.05] tracking-[-0.03em] text-[#4f2712] sm:text-[50px] lg:text-[56px]">{title}</h1>
      <div className="mt-3 ornament-divider">
        <span />
      </div>
      <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#5f513f]">{description}</p>
    </section>
  );
}
