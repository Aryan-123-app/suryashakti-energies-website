/**
 * Shared section title — green line image size: width={48} height={3}
 * Spacing: mb-10 lg:mb-16 | title text-[32px] lg:text-[40px]
 */
interface SectionHeadingProps {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
  lineSrc: string;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  lineSrc,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-[803px] text-center lg:mb-16">
      <p className="font-abhaya text-[20px] tracking-[2px] text-black lg:text-[25px]">
        {label}
      </p>
      <h2 className="font-abhaya mt-2 text-[32px] leading-tight text-[#10108d] lg:text-[40px]">
        {title}
      </h2>
      <div className="mx-auto my-3 h-[3px] w-12 rounded-full bg-brand-green" />
      {subtitle && (
        <p className="mx-auto mt-4 max-w-[569px] font-afacad text-[15px] text-black/80 lg:text-[17px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
