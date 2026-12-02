/** Pure hero-slider rules, independent from the DOM and React components. */
export function getWrappedSlideIndex(nextIndex: number, slideCount: number): number {
  if (slideCount <= 0) return 0;
  return ((nextIndex % slideCount) + slideCount) % slideCount;
}
