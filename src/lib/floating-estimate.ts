export function shouldShowFloatingEstimate(
  hasUserSelection: boolean,
  scrollY: number,
  viewportHeight: number,
  protectedContentInView = false,
): boolean {
  return hasUserSelection && scrollY > viewportHeight && !protectedContentInView;
}

export function shouldShowMobileContactCta(
  scrollY: number,
  contactInView: boolean,
  protectedContentInView = false,
): boolean {
  return scrollY > 400 && !contactInView && !protectedContentInView;
}

export function isViewportRangeVisible(
  top: number,
  bottom: number,
  viewportHeight: number,
): boolean {
  return top < viewportHeight && bottom > 0;
}
