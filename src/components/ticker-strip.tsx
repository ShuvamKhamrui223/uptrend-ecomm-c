export default function AnnouncementBar() {
  const items = [
    "reserve up to 10",
    "✦",
    "pickup code",
    "✦",
    "pay in store",
    "✦",
    "24h local hold",
    "✦",
  ];

  return (
    <div className="w-full overflow-hidden bg-light-primary py-3.5 text-light-on-primary">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center gap-8 px-4 font-display text-sm font-semibold tracking-tight sm:gap-12 sm:text-base"
            aria-hidden={group === 1}
          >
            {items.map((item, index) => (
              <span
                key={index}
                className={
                  item === "✦"
                    ? "text-light-on-primary-container"
                    : "whitespace-nowrap"
                }
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}