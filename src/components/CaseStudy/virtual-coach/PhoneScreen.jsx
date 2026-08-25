import ImagePlaceholder from '../../ImagePlaceholder'

// Simple rounded screen framing (the site's existing rounded-panel/
// border-line/shadow-soft image-frame recipe — same one CaseHero and
// ImageGallery already use) rather than a photorealistic device mockup,
// per the portfolio's existing visual language.
//
// No src yet → a fixed aspect-[9/19.5] box holding ImagePlaceholder (a
// reasonable phone proportion for the empty state). Once a src is set,
// the image renders at its own natural height instead of being forced
// into that ratio — real screenshots are never stretched or cropped to
// fit an assumed aspect ratio.
//
// Size tiers, smallest to largest: `sm` (currently unused directly, kept
// for any future small-evidence screen paired with its own explanatory
// text); `smLg` (Meet Coach V's Welcome/Guide pair, and Supporting the
// core loop's Habit Tracker/Leaderboard pair — a screen shown right next
// to its own text, so it stays secondary to that text rather than
// dominating it); `md` (Motivation mechanics' four-screen showcase row —
// no adjacent text competing for attention there, so these read as a
// standalone product showcase and can run larger than `smLg` while
// staying well short of `lg`); `lg` (Levels, Level 2 — each section's own
// dominant screen); `xl` (currently unused directly, kept for any future
// single breakout-scale anchor — Home in "The redesigned interface" uses
// `smLg` + `frameAspect` instead, see that prop's own comment below).
const SIZES = {
  sm: 'w-32 sm:w-36',
  smLg: 'w-36 sm:w-[10.5rem]',
  md: 'w-36 sm:w-48 lg:w-52',
  lg: 'w-56 sm:w-64',
  xl: 'w-80 sm:w-96 lg:w-[28rem]',
}

// `crop` — several of the real screens are one long scroll capture (Home,
// Levels, Level 2, Achievements), tall enough that showing the whole
// thing at hero/detail scale isn't practical everywhere. `crop` shows a
// windowed portion of the same source image instead of a separate
// cropped asset: `{ aspect, focus }`, where `aspect` is the window's CSS
// aspect-ratio and `focus` (0–100, default 0) is how far down the SOURCE
// image that window starts, as a percentage of the image's own height.
// That's applied via `translateY`, not `top`/`object-position` — a
// transform percentage is relative to the element's OWN size, so it
// scales correctly however wide the crop is rendered; `top`/
// `object-position` percentages are relative to the *container*, which
// has a different aspect ratio here on purpose, so they'd drift.
//
// `frameAspect` — opt-in, only meaningful together with `crop`. Normally
// the crop's OWN aspect ratio also sets the rendered frame's outer size,
// so screens with different crop aspects render at different heights at
// the same width (correct for most sections, where each screen is its
// own explanation). The Redesigned Interface showcase needs the opposite:
// four screens presented as equal examples, where each one's `crop` still
// picks its own real-content window (so a short screen doesn't grow empty
// space to match a tall one) but the OUTER container must be identical
// for all four. `frameAspect` sets that outer box instead, and the crop
// renders inside it at its own true aspect ratio, letterboxed with the
// frame's own existing `bg-paper-muted` (no new color) — the equivalent
// of `object-fit: contain` for a virtually-cropped (not really-cropped)
// image: never stretched, never distorted, never further cropped.
//
// The contain math is computed here, in JS, rather than left to a
// flex + `aspect-ratio` + `max-width/height: 100%` combination — that
// pure-CSS version was tried first and verified live to collapse to 0×0:
// the inner box's only child is `position: absolute` (needed for the
// `translateY` crop), which contributes no in-flow content size, so the
// flex algorithm has nothing to size `flex-basis: auto` from and
// `aspect-ratio` alone doesn't rescue it. Comparing `crop`'s ratio to
// `frameAspect`'s directly and setting an explicit width/height
// percentage is deterministic instead of depending on that layout edge
// case. Every other caller omits `frameAspect` and is unaffected — the
// plain `crop` branch below is unchanged.
function PhoneScreen({ screen, size = 'sm', priority = false, crop, frameAspect, className = '' }) {
  const { src, alt, width, height } = screen ?? {}
  const frame = `overflow-hidden rounded-panel border border-line bg-paper-muted shadow-soft ${SIZES[size]} ${className}`

  if (!src) {
    return (
      <div className={frame}>
        <div className={crop ? undefined : 'aspect-[9/19.5]'} style={crop ? { aspectRatio: crop.aspect } : undefined}>
          <ImagePlaceholder label="Screen coming soon" />
        </div>
      </div>
    )
  }

  if (crop) {
    // The img also gets its OWN aspect-ratio (from the source file's real
    // dimensions, not the crop window's), so its box is correct
    // immediately rather than depending on load state.
    // Always eager, never `loading="lazy"`, regardless of `priority`:
    // verified live (see implementation report) that at least one of
    // these real screens never triggers native lazy-loading at all in
    // this exact setup — absolutely positioned, cropped via transform,
    // inside a rotated/overflow-hidden ancestor — while visually
    // identical siblings load fine, with no discernible per-image cause.
    // Every crop instance on this page is a relatively small, compact
    // composition (not the large full-length galleries, which do stay
    // lazy below), so eager loading everywhere here trades a small amount
    // of unneeded prefetch for the certainty that nothing silently fails
    // to render.
    const croppedImage = (
      <img
        src={src}
        alt={alt ?? ''}
        className="absolute left-0 top-0 w-full"
        style={{
          aspectRatio: width && height ? `${width} / ${height}` : undefined,
          transform: `translateY(-${crop.focus ?? 0}%)`,
        }}
      />
    )

    if (frameAspect) {
      const ratioOf = (aspect) => {
        const [w, h] = aspect.split('/').map(Number)
        return w / h
      }
      const cropRatio = ratioOf(crop.aspect)
      const outerRatio = ratioOf(frameAspect)
      // Wider-than-outer (or equal) → constrained by width, letterboxed
      // top/bottom. Narrower/taller than outer → constrained by height,
      // pillarboxed left/right.
      const containStyle =
        cropRatio >= outerRatio
          ? { width: '100%', height: `${(outerRatio / cropRatio) * 100}%` }
          : { width: `${(cropRatio / outerRatio) * 100}%`, height: '100%' }

      return (
        <div className={frame} style={{ aspectRatio: frameAspect }}>
          <div className="flex h-full w-full items-center justify-center">
            <div className="relative overflow-hidden" style={containStyle}>
              {croppedImage}
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className={`relative ${frame}`} style={{ aspectRatio: crop.aspect }}>
        {croppedImage}
      </div>
    )
  }

  return (
    <div className={frame}>
      <img
        src={src}
        alt={alt ?? ''}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        className="h-auto w-full"
      />
    </div>
  )
}

export default PhoneScreen
