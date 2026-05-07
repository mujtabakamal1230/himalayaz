export function VisionIntro() {
  const messageWords = [
    "Where",
    "starting",
    "up",
    "a",
    "real",
    "world",
    "company",
    "is",
    "as",
    "easy",
    "as",
    "playing",
    "a",
    "video",
    "game.",
  ];

  return (
    <section
      className="mx-auto w-full bg-[#eceeed] px-5 pb-[120px] pt-[120px] md:px-8 md:pb-[160px] md:pt-[160px] xl:px-12 xl:pb-[200px] xl:pt-[200px] 2xl:px-[120px] 2xl:pb-[220px] 2xl:pt-[220px]"
      data-navbar-theme="light"
      id="platform"
    >
      <div className="mx-auto grid w-full max-w-[1080px] items-center gap-8 md:grid-cols-2 lg:gap-16">
        <div className="flex justify-center">
          <PixelFlower />
        </div>
        <div className="flex max-w-[340px] flex-col items-start gap-16 md:max-w-full">
          <p className="max-w-[360px] font-af text-[15px] font-medium leading-[140%] tracking-[-0.15px] text-neutral-700">
            We envision a world where anyone with an idea and some unique insight can start a business.
            <br />
            <br />A world where someone can wake up with an idea for a company, open their laptop, and create it in real time.
          </p>
          <h2 className="overflow-hidden font-ppmondwest text-[22px] font-medium leading-[120%] tracking-[-0.44px] text-neutral-900 sm:text-[28px] md:text-[32px] md:leading-[110%] md:tracking-[-0.8px] lg:text-[40px] lg:tracking-[-0.96px] xl:text-[48px]">
            {messageWords.map((word, index) => (
              <span key={word + index} style={{ display: "inline-block" }}>
                {word}
                {index === messageWords.length - 1 ? "" : "\u00A0"}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}

function PixelFlower() {
  const pixelSize = 8;

  const petals = [
    [11, 1],
    [12, 1],
    [13, 1],
    [9, 2],
    [10, 2],
    [11, 2],
    [12, 2],
    [13, 2],
    [14, 2],
    [15, 2],
    [8, 3],
    [9, 3],
    [10, 3],
    [11, 3],
    [12, 3],
    [13, 3],
    [14, 3],
    [15, 3],
    [16, 3],
    [8, 4],
    [9, 4],
    [10, 4],
    [11, 4],
    [12, 4],
    [13, 4],
    [14, 4],
    [15, 4],
    [16, 4],
    [9, 5],
    [10, 5],
    [11, 5],
    [12, 5],
    [13, 5],
    [14, 5],
    [15, 5],
    [10, 6],
    [11, 6],
    [12, 6],
    [13, 6],
    [14, 6],
  ];

  const stem = [
    [12, 7],
    [12, 8],
    [12, 9],
    [12, 10],
    [12, 11],
    [12, 12],
    [12, 13],
    [12, 14],
    [12, 15],
    [12, 16],
  ];

  const leaves = [
    [10, 11],
    [11, 11],
    [9, 12],
    [10, 12],
    [11, 12],
    [8, 13],
    [9, 13],
    [10, 13],
    [13, 12],
    [14, 12],
    [15, 12],
    [13, 13],
    [14, 13],
    [15, 13],
    [16, 13],
  ];

  const allPixels = [
    ...stem.map(([x, y]) => ({ x, y, type: "stem" as const })),
    ...leaves.map(([x, y]) => ({ x, y, type: "leaf" as const })),
    ...petals.map(([x, y]) => ({ x, y, type: "petal" as const })),
  ];

  // Sort by Y descending (bottom to top) to simulate growth
  const sortedPixels = [...allPixels].sort((a, b) => b.y - a.y);

  return (
    <svg
      className="h-[250px] w-[200px] md:h-[450px] md:w-[300px]"
      fill="none"
      viewBox="0 0 220 340"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect fill="#eceeed" height="340" width="220" />
      {sortedPixels.map((pixel, idx) => {
        let color = "";
        if (pixel.type === "stem") color = "#6f7e1a";
        else if (pixel.type === "leaf") color = idx % 2 === 0 ? "#9dbb43" : "#89a435";
        else {
          color = idx % 4 === 0 ? "#fce45c" : idx % 3 === 0 ? "#f9c64a" : "#f6df6f";
        }

        return (
          <rect
            className="pixel-animate"
            fill={color}
            height={pixelSize}
            key={`${pixel.type}-${pixel.x}-${pixel.y}`}
            style={{
              animationDelay: `${idx * 0.02}s`,
              transformOrigin: `${pixel.x * pixelSize + pixelSize / 2}px ${
                pixel.y * pixelSize + pixelSize / 2
              }px`,
            }}
            width={pixelSize}
            x={pixel.x * pixelSize}
            y={pixel.y * pixelSize}
          />
        );
      })}
    </svg>
  );
}
