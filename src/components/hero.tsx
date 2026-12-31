import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#f7f3f2] px-4 py-10 text-[#1c1b1b] sm:px-8 sm:py-12 lg:px-12 lg:py-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-9 sm:gap-9 lg:gap-13 2xl:gap-16">
        <div className="flex flex-col items-center gap-4 text-center sm:hidden">
          <h1 className="text-[42px] leading-[0.98] font-bold tracking-[-2.5px]">
            Dress with
            <br />
            Local Intention
          </h1>

          <p className="max-w-[340px] text-sm leading-7 text-[#494740]">
            Sneakers, raw denim, winter puffers, jerseys,
            and wool blazers — reserve up to 10 pieces
            online and pay on the spot.
          </p>
        </div>

        <div className="hidden items-center justify-between gap-5 sm:flex">
         {/* <a
            href="#collection"
            className="flex size-[72px] shrink-0 flex-col items-center justify-center rounded-full border border-[#cbc6bd] bg-white font-mono text-[10px] uppercase"
          >
            <span>collect</span>
            <span className="mt-1 text-lg">↗</span>
          </a>*/}

          <h1 className="text-center text-[42px] leading-[1.02] font-bold tracking-[-2.5px] lg:text-[58px] 2xl:text-[68px]">
            Dress with
            <br />
            Local Intention
          </h1>

          <div className="flex shrink-0 items-center">
            <img
              src="/images/sneaker.jpg"
              className="size-10 rounded-full border-2 border-[#f7f3f2] object-cover"
              alt="Sneakers"
            />

            <img
              src="/images/sports-runner.jpg"
              className="-ml-3 size-10 rounded-full border-2 border-[#f7f3f2] object-cover"
              alt="Sportswear"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 sm:items-center sm:gap-3 lg:gap-[18px] 2xl:gap-5">
          <span
            className="aspect-square overflow-hidden rounded-md border border-[#cbc6bd] sm:hidden"
          >
            <img
              src="/images/sneaker.jpg"
              alt="Court Low Sneakers"
              className="size-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </span>

          <span
            className="aspect-square overflow-hidden rounded-md border border-[#cbc6bd] sm:hidden"
          >
            <img
              src="/images/streetwear.jpg"
              alt="Streetwear Lookbook"
              className="size-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </span>

          <span
            className="aspect-square overflow-hidden rounded-md border border-[#cbc6bd] sm:hidden"
          >
            <img
              src="/images/denim.jpg"
              alt="Raw Indigo Denim"
              className="size-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </span>

          <span
            className="aspect-square overflow-hidden rounded-md border border-[#cbc6bd] sm:hidden"
          >
            <img
              src="/images/blazer.jpg"
              alt="Wool Blazer"
              className="size-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </span>

          <div className="hidden flex-col gap-3 sm:flex lg:gap-[18px] 2xl:gap-5">
            <span
              className="aspect-[4/5] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="/images/denim-jacket.jpg"
                alt="Winter Puffer Jacket"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </span>

            <span
              className="aspect-[16/10] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="/images/boxy.jpg"
                alt="Boxy T-shirt"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </span>
          </div>

          <div className="hidden flex-col justify-center sm:flex">
            <span
              className="aspect-[3/5] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="/images/streetwear.jpg"
                alt="Streetwear Editorial"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </span>
          </div>

          <div className="hidden flex-col items-center justify-center gap-5 sm:flex">
            <span className="text-2xl text-[#494740]">✦</span>

            <span
              className="aspect-[4/5] w-full overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="/images/sneaker.jpg"
                alt="Court Low Sneakers"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </span>

            <Link
            href="/catalog"
              className="flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#494740]"
            >
              Discover <span>→</span>
            </Link>
          </div>

          <div className="hidden flex-col justify-center sm:flex">
            
              <img
                src="/images/denim.jpg"
                alt="Raw Denim"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            
          </div>

          <div className="hidden flex-col gap-3 sm:flex lg:gap-[18px] 2xl:gap-5">
            <span
              className="aspect-[4/5] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="/images/blazer.jpg"
                alt="Charcoal Wool Blazer"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </span>

            <span
              className="aspect-[16/10] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="/images/sports-runner.jpg"
                alt="Sports Runners"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 sm:hidden">
          <Link
            href="/catalog"
            className="flex items-center gap-3 rounded-full bg-black px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#494740]"
          >
            Discover Collections <span>→</span>
          </Link>

          <span className="font-mono text-[10px] text-[#494740]">
            01 · PICKUP
          </span>
        </div>

        <div className="hidden grid-cols-2 items-end gap-12 sm:grid lg:gap-20">
          <div className="flex flex-col gap-3">
            <span className="text-3xl text-[#cbc6bd]">❝</span>

            <p className="max-w-[450px] text-sm leading-7 text-[#494740] lg:text-base">
              Sneakers, raw denim, winter puffers, jerseys,
              and wool blazers — reserve up to 10 pieces
              online and pay on the spot.
            </p>

            <span className="text-2xl font-bold lowercase">
              northward
            </span>
          </div>

          <span className="flex flex-col gap-3">
            <div className="flex items-center justify-between font-mono text-xs tracking-wider">
              <div>
                <span className="text-3xl font-bold tracking-tight">
                  01
                </span>
                <span className="ml-2">LOCAL PICKUP</span>
              </div>

              <span>↗</span>
            </div>

            <p className="max-w-[400px] text-xl leading-snug font-semibold lg:text-2xl">
              Curated Wardrobe Essentials Ready for Same-Day Collection
            </p>
          </span>
        </div>
      </div>
    </section>
  );
}
