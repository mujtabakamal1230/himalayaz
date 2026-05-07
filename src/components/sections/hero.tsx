import Image from "next/image";
import Link from "next/link";

export function Hero() {
  const line1 = ["The", "General", "Intelligence"];
  const line2 = ["Company", "Of", "New", "York"];

  return (
    <div data-navbar-theme="dark" id="hero">
      <section
        className="relative w-full"
        style={{ marginLeft: "calc(50% - 50vw)", marginRight: "calc(50% - 50vw)", width: "100vw" }}
      >
        <div className="relative h-[200vh] w-full">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              alt=""
              className="object-cover object-[50%_45%]"
              fill
              priority
              sizes="100vw"
              src="/images/spring-hero-4.webp"
            />
            <div className="absolute inset-0 bg-black/5" />
          </div>

          {/* Sticky Viewport */}
          <div className="sticky top-0 flex h-dvh w-full flex-col items-center justify-between">

            {/* Navbar */}
            <div className="absolute inset-x-0 top-12 z-110 flex justify-center px-6">
              <nav className="flex items-center gap-8 rounded-3xl border border-white/30 bg-white/10 px-8 py-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.15)] backdrop-blur-[20px]">
                <div className="mr-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="#FEFFFC">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                {/* FIX 1: nav links use inline color because text-white doesn't resolve in this Tailwind v4 setup */}
                <Link href="/about" className="font-af text-[15px] font-semibold hover:opacity-80" style={{ color: "#FEFFFC" }}>About</Link>
                <Link href="/writing" className="font-af text-[15px] font-semibold hover:opacity-80" style={{ color: "#FEFFFC" }}>Writing</Link>
                <Link href="/careers" className="font-af text-[15px] font-semibold hover:opacity-80" style={{ color: "#FEFFFC" }}>Careers</Link>
                {/* FIX 2: button has dark background instead of white */}
                <Link href="#platform" className="ml-4 flex items-center gap-2 rounded-xl bg-night-sky px-5 py-2.5 font-af text-[14px] font-bold hover:opacity-90" style={{ color: "#FEFFFC" }}>
                  Get Himalayaz
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/10 text-[9px]">▶</span>
                </Link>
              </nav>
            </div>

            {/* Heading */}
            <div className="relative z-10 flex w-full flex-col items-center pt-56 lg:pt-64">
              <h1
                className="home-hero-title flex flex-col items-center text-center font-ppmondwest text-heading-lg font-normal leading-[105%] tracking-[-2px] sm:text-[68px] lg:text-[84px] 3xl:text-[96px]"
                style={{ color: "#FEFFFC", textShadow: "0 4px 16px rgba(0,0,0,0.2)" }}
              >
                <div className="flex">
                  {line1.map((word, index) => (
                    <span className="text-animate" key={word + index} style={{ display: "inline-block", animationDelay: `${index * 0.12}s` }}>
                      {word}&nbsp;
                    </span>
                  ))}
                </div>
                <div className="flex">
                  {line2.map((word, index) => (
                    <span className="text-animate" key={word + index} style={{ display: "inline-block", animationDelay: `${(index + line1.length) * 0.12}s` }}>
                      {word}&nbsp;
                    </span>
                  ))}
                </div>
              </h1>
            </div>

            {/* Bottom row */}
            <div className="relative z-50 flex w-full max-w-[1440px] items-end justify-between p-12">
              {/* FIX 3: glass card — rounded-2xl, slightly more opaque, less blur */}
              <div className="w-full max-w-[440px]">
                <div className="rounded-2xl border border-white/15 bg-night-sky/40 p-8 shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-md">
                  <div className="flex flex-col items-start gap-4">
                    <h2 className="max-w-[15ch] text-left font-ppmondwest text-[28px] font-medium leading-[110%] tracking-[-0.02em] lg:text-[36px]" style={{ color: "#FEFFFC" }}>
                      AI that runs businesses autonomously
                    </h2>
                    <p className="max-w-[36ch] font-af text-[15px] font-medium leading-[150%] tracking-[-0.01em]" style={{ color: "rgba(254,255,252,0.80)" }}>
                      The General Intelligence Company is an applied AI lab working towards automating businesses full-stack with AI.
                    </p>
                    <Link href="/about" className="group flex items-center gap-3 font-af text-[15px] font-bold hover:opacity-80" style={{ color: "#FEFFFC" }}>
                      Get to know us
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-white/10 text-[10px] transition-transform group-hover:translate-x-1">▶</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Cookie toast */}
              <div className="hidden lg:block">
                <div className="flex items-center gap-5 rounded-[20px] bg-white px-6 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.12)]">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100">
                    <svg className="h-4 w-4 text-neutral-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM9 13a1 1 0 112 0 1 1 0 01-2 0zm0-7a1 1 0 112 0v4a1 1 0 11-2 0V6z" />
                    </svg>
                  </div>
                  <p className="font-af text-[14px] font-semibold tracking-tight text-neutral-800">
                    A few cookies, so things grow and flow just right.
                  </p>
                  <div className="ml-4 flex items-center gap-4">
                    <button className="font-af text-[14px] font-bold text-neutral-400">Decline</button>
                    <button className="font-af text-[14px] font-bold text-neutral-900">Accept</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Clock */}
            <div className="absolute right-12 top-12 z-110 hidden items-center md:flex">
              <div className="flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2 backdrop-blur-md">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="rgba(254,255,252,0.90)">
                  <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
                  <path strokeLinecap="round" strokeWidth={1.5} d="M12 6v6l4 2" />
                </svg>
                <span className="font-af text-[14px] font-bold tabular-nums" style={{ color: "#FEFFFC" }}>6:58 AM</span>
                <span className="font-af text-[14px] font-bold" style={{ color: "rgba(254,255,252,0.50)" }}>NYC</span>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
