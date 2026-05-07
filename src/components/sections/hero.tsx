import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Hero() {
  const heroWords = [
    "The",
    "General",
    "Intelligence",
    "Company",
    "Of",
    "New",
    "York",
  ];

  return (
    <div data-navbar-theme="dark" id="hero">
      <section
        className="relative w-full"
        style={{ marginLeft: "calc(50% - 50vw)", marginRight: "calc(50% - 50vw)", width: "100vw" }}
      >
        <div
          className="relative min-h-[800px] w-full lg:min-h-auto"
          style={{ aspectRatio: "1553 / 1450" }}
        >
          <div className="absolute inset-0">
            <Image
              alt=""
              className="object-cover object-[50%_40%]"
              fill
              priority
              sizes="100vw"
              src="/images/spring-hero-4.webp"
            />
          </div>

          <div className="relative flex h-full w-full flex-col items-start justify-start pt-20">
            <div className="relative mx-auto flex h-full w-full max-w-[1440px] flex-1 flex-col">
              <h1
                className="home-hero-title relative z-10 mx-auto max-w-[24ch] pt-8 text-center font-ppmondwest text-[32px] font-normal leading-[110%] tracking-[-1.08px] text-white [font-feature-settings:'liga'_off] [font-kerning:none] sm:text-[48px] md:pt-16 lg:text-[54px] 3xl:text-[64px]"
                style={{ textShadow: "0 0 4.978px rgba(255,255,255,0.80)" }}
              >
                {heroWords.map((word, index) => (
                  <span key={word + index} style={{ display: "inline-block" }}>
                    {word}
                    {index === heroWords.length - 1 ? "" : "\u00A0"}
                  </span>
                ))}
              </h1>

              <div className="z-20 mx-auto mt-8 max-w-[340px] p-[18px] pb-10 pr-10 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:mx-0">
                <div className="flex flex-col items-end text-center lg:gap-3 lg:text-right">
                  <div
                    className="relative hidden h-[18px] w-[35px] transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)] lg:block"
                  >
                    <svg
                      className="absolute inset-0 opacity-100 transition-opacity duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
                      fill="none"
                      height="18"
                      viewBox="0 0 35 18"
                      width="35"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect fill="#CFD3CF" height="1.77441" width="33.7188" x="0.820312" y="15.6016" />
                      <rect fill="#CFD3CF" height="1.77441" width="9.45312" x="12.9531" y="5.9043" />
                      <rect fill="#CFD3CF" height="1.77441" width="3.54688" x="27.1172" y="10.209" />
                      <rect fill="#CFD3CF" height="1.77441" width="3.54688" x="4.85938" y="10.209" />
                      <rect fill="#CFD3CF" height="1.77441" transform="rotate(90 18.5469 0)" width="3.54688" x="18.5469" />
                    </svg>
                  </div>
                  <p
                    className="max-w-[26ch] font-af text-[15px] font-medium leading-[140%] tracking-[-0.15px]"
                    style={{ color: "#F3F5F2" }}
                  >
                    Agentic companies are on the horizon, and we&apos;re building them
                  </p>
                </div>
              </div>

              <div className="relative z-50 mt-auto ml-4 mr-4 mb-4 w-auto md:mr-auto lg:absolute lg:bottom-4 lg:left-4 lg:m-0">
                <div className="relative w-full max-w-[500px] rounded-2xl border border-white/20 bg-gradient-to-r from-black/12 via-black/7 to-black/7 bg-clip-padding p-5 shadow-[0_2px_6px_0_rgba(0,0,0,0.15)] backdrop-blur-[15px] lg:p-8 lg:pr-6">
                  <div className="relative z-10 flex flex-col items-start gap-4">
                    <h2 className="mb-2 max-w-[25ch] text-left font-ppmondwest text-[22px] font-medium leading-[120%] tracking-[-0.44px] text-white sm:text-[28px] sm:tracking-[-0.56px] md:leading-[110%] xl:text-[40px] xl:tracking-[-0.8px]">
                      AI that runs businesses autonomously
                    </h2>
                    <p className="max-w-[42ch] font-af text-[15px] font-medium leading-[140%] tracking-[-0.15px] text-white">
                      The General Intelligence Company is an applied AI lab working towards automating businesses full-stack with AI.
                    </p>
                    <Link href="/about">
                      <button
                        className="group inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-none px-0 py-2 font-af text-[15px] font-medium leading-[140%] tracking-[-0.15px] text-white transition-colors duration-200 hover:text-white"
                        type="button"
                      >
                        <span className="flex items-center border-b border-b-neutral-600 transition-all duration-200 hover:border-b-neutral-400">
                          Get to know us
                        </span>
                        <span
                          className="flex h-4 w-3 items-center justify-center rounded-[50.496px] border px-[1.5px] pl-[2.5px] py-0 leading-none"
                          style={{
                            borderColor: "rgba(255,255,255,0.24)",
                            background:
                              "linear-gradient(0deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.08) 100%)",
                            boxShadow: "0 1.01px 1.01px 0 rgba(0,0,0,0.04)",
                          }}
                        >
                          <ArrowUpRight size={10} strokeWidth={2} />
                        </span>
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute right-4 top-6 z-[103] hidden items-center md:flex">
              <svg
                className="mb-[2px] flex-shrink-0"
                fill="none"
                height="12"
                viewBox="0 0 12 12"
                width="12"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="5.87891" cy="5.87451" r="5.275" stroke="#FEFFFC" strokeWidth="1.2" />
                <path
                  d="M5.87891 4.84131L5.87891 0.659882"
                  stroke="#FEFFFC"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.2"
                />
              </svg>
              <span
                className="ml-[10px] font-af text-[13px] font-medium leading-[140%] tracking-[-0.15px] tabular-nums"
                style={{ color: "#FEFFFC" }}
              >
                5:36 AM
              </span>
              <span
                className="ml-[12px] font-af text-[13px] font-medium leading-[140%] tracking-[-0.15px]"
                style={{ color: "rgba(255,255,255,0.60)" }}
              >
                NYC
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
