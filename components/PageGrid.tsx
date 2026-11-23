export function PageGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Centered column wrapper of width var(--col-w) with continuous 1px dashed vertical edge lines (hidden below sm) */}
      <div className="relative mx-auto h-full w-full max-w-[var(--col-w)] sm:border-x sm:border-dashed sm:border-line">
        {/* 12 vertical column lines across the column */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, color-mix(in srgb, var(--hd) 14%, transparent) 0 1px, transparent 1px calc(100% / 12))",
          }}
        />

        {/* Hatch strips sitting directly against the two dashed edge lines with no gap */}
        <div className="hatch absolute inset-y-0 right-full hidden w-[var(--hatch-w)] lg:block" />
        <div className="hatch absolute inset-y-0 left-full hidden w-[var(--hatch-w)] lg:block" />
      </div>
    </div>
  );
}
