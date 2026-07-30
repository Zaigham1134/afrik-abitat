import Image from "next/image";

/** Matches home page newsletter copy and line break. */
const NEWSLETTER_COPY = (
  <>
    Get the latest African real estate trends, <br />
    expert insights, and exclusive investment opportunities.
  </>
);

export const NEWSLETTER_TITLE_CLASSNAME =
  "text-[18px] font-medium leading-tight tracking-[-0.05em] text-black sm:text-[22px] md:text-[24px] lg:text-[32px]";

export const NEWSLETTER_BODY_CLASSNAME =
  "text-[14px] font-normal leading-[1.5] text-[#2f2f2f] sm:text-[16px] sm:leading-[1.6] md:text-[17px] lg:text-[18px] lg:leading-[30px]";

/** Matches standalone newsletter sections (properties, about, etc.). */
export const NEWSLETTER_HORIZONTAL_CLASS =
  "mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-20";

type NewsletterSectionProps = {
  className?: string;
  titleClassName?: string;
  bodyClassName?: string;
  /** CSS background image URL (properties-style decorative art). */
  decorativeBackgroundImage?: string;
  /** Renders inside a parent container (e.g. home Get Started card). */
  embedded?: boolean;
  /** Next/Image src when embedded (e.g. /image112.png). */
  embeddedDecorativeImage?: string;
  /** Bottom padding for embedded layout (e.g. `pb-5` = 20px on home). */
  embeddedBottomPadding?: string;
};

function NewsletterForm({ compact }: { compact?: boolean }) {
  return (
    <div className="relative w-full max-w-[420px] shrink-0">
      <input
        type="email"
        placeholder="Your Email"
        className={
          compact
            ? "relative z-10 h-[44px] w-full rounded-full border-2 border-[#40d000]/40 px-4 pr-[90px] text-[12px] text-[#40d000] outline-none transition focus:border-[#40d000] placeholder:text-[#40d000] sm:h-[52px] sm:px-6 sm:pr-[120px] sm:text-[14px]"
            : "relative z-10 h-[44px] w-full rounded-full border-2 border-[#40d000]/40 px-4 pr-[90px] text-[12px] text-[#40d000] outline-none transition focus:border-[#40d000] placeholder:text-[#40d000] sm:h-[52px] sm:px-6 sm:pr-[120px] sm:text-[14px]"
        }
      />
      <button
        type="button"
        className={
          compact
            ? "absolute right-0 top-0 z-20 h-[44px] rounded-full bg-[#40d000] px-4 text-[12px] font-semibold text-white shadow-[0_20px_60px_rgba(64,208,0,0.6)] transition hover:translate-y-[-2px] hover:shadow-[0_25px_70px_rgba(64,208,0,0.75)] sm:h-[52px] sm:px-8 sm:text-[14px]"
            : "absolute right-0 top-0 z-20 h-[44px] rounded-full bg-[#40d000] px-4 text-[12px] font-semibold text-white shadow-[0_20px_60px_rgba(64,208,0,0.6)] transition hover:translate-y-[-2px] hover:shadow-[0_25px_70px_rgba(64,208,0,0.75)] sm:h-[52px] sm:px-8 sm:text-[14px]"
        }
      >
        Submit
      </button>
    </div>
  );
}

function NewsletterGrid({
  titleClassName,
  bodyClassName,
  compact,
  embedded,
  embeddedBottomPadding = "pb-[5px]",
}: {
  titleClassName: string;
  bodyClassName: string;
  compact?: boolean;
  embedded?: boolean;
  embeddedBottomPadding?: string;
}) {
  const paddingClass = embedded
    ? `pt-6 sm:pt-7 lg:pt-8 ${embeddedBottomPadding}`
    : "py-8 lg:py-10";

  return (
    <div
      className={`relative z-10 flex w-full max-w-[1600px] flex-col items-center gap-6 text-center sm:gap-8 md:flex-row md:items-center md:justify-between md:gap-10 md:text-left lg:flex-row lg:items-center lg:justify-between lg:text-left ${paddingClass}`}
    >
      <h2 className={`shrink-0 ${titleClassName}`}>Join Our Newsletter</h2>
      <p className={`shrink-0 ${bodyClassName}`}>{NEWSLETTER_COPY}</p>
      <NewsletterForm compact={compact ?? embedded} />
    </div>
  );
}

export default function NewsletterSection({
  className = "",
  titleClassName = NEWSLETTER_TITLE_CLASSNAME,
  bodyClassName = NEWSLETTER_BODY_CLASSNAME,
  decorativeBackgroundImage,
  embedded = false,
  embeddedDecorativeImage,
  embeddedBottomPadding = "pb-5 sm:pb-6",
}: NewsletterSectionProps) {
  const border = (
    <div
      className={`relative z-10 w-full bg-[#40d000] ${embedded ? "h-[1.5px] sm:h-[2px]" : "h-[2px]"}`}
    />
  );

  const grid = embeddedDecorativeImage ? (
    <div className="relative mx-auto mt-5 w-full overflow-visible sm:mt-6">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <Image
          src={embeddedDecorativeImage}
          alt=""
          fill
          sizes="100vw"
          className="object-contain object-right opacity-[0.35]"
        />
      </div>
      <NewsletterGrid
        titleClassName={titleClassName}
        bodyClassName={bodyClassName}
        compact
        embedded
        embeddedBottomPadding={embeddedBottomPadding}
      />
    </div>
  ) : (
    <NewsletterGrid
      titleClassName={titleClassName}
      bodyClassName={bodyClassName}
      compact={embedded}
      embedded={embedded}
      embeddedBottomPadding={embeddedBottomPadding}
    />
  );

  if (embedded) {
    return (
      <div className={className}>
        {border}
        {grid}
      </div>
    );
  }

  return (
    <section
      className={`relative overflow-hidden ${NEWSLETTER_HORIZONTAL_CLASS} ${className}`}
    >
      {decorativeBackgroundImage ? (
        <div
          className="pointer-events-none absolute right-[-240px] top-[-220px] hidden h-[900px] w-[900px] lg:block"
          style={{
            backgroundImage: `url(${decorativeBackgroundImage})`,
            backgroundSize: "120% auto",
            backgroundRepeat: "no-repeat",
            backgroundBlendMode: "multiply",
          }}
        />
      ) : null}
      {border}
      {grid}
    </section>
  );
}
