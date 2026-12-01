import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

import beforeImage from "../assets/smile-before.jpg";
import afterImage from "../assets/smile-after.jpg";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);

  return (
    <div>
      <div className="relative aspect-[25/19] overflow-hidden border border-accent bg-background shadow-[0_18px_50px_-30px_var(--color-primary)] focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-4 focus-within:ring-offset-background">
        <img
          src={afterImage}
          alt="Illustrative smile after professional teeth whitening"
          width={1200}
          height={912}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-cover"
        />
        <img
          src={beforeImage}
          alt="Illustrative smile before professional teeth whitening"
          width={1200}
          height={912}
          loading="lazy"
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0 h-full w-full select-none object-cover"
        />

        <span className="pointer-events-none absolute left-4 top-4 z-10 border border-border bg-background/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Before
        </span>
        <span className="pointer-events-none absolute right-4 top-4 z-10 border border-border bg-background/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          After
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-primary-foreground shadow-[0_0_0_1px_var(--color-primary)]"
          style={{ left: `${position}%` }}
          aria-hidden
        >
          <span className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-primary-foreground bg-primary text-primary-foreground shadow-lg">
            <ChevronsLeftRight className="size-6" />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Move to compare the smile before and after whitening"
          aria-valuetext={`${position}% before image and ${100 - position}% after image visible`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>Drag the handle or use your arrow keys to compare.</span>
        <span className="italic">Illustrative result; individual outcomes vary.</span>
      </div>
    </div>
  );
}
