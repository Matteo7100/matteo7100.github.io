function initializeProjectCarousel(track) {
  const previous = document.getElementById("previous-project");
  const next = document.getElementById("next-project");
  const range = document.getElementById("project-range");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const tolerance = 1.5;
  let cardWidth = 0;
  let stride = 0;
  let maximum = 0;
  let count = 0;
  let pendingFrame = 0;

  function updateControls() {
    pendingFrame = 0;
    // Rubber-band scrolling can temporarily report a position beyond the track.
    const left = Math.max(0, Math.min(maximum, track.scrollLeft));
    previous.disabled = left <= tolerance;
    next.disabled = maximum - left <= tolerance;
    let label = "0 / 0";
    if (count && stride > 0) {
      const nearest = Math.min(count - 1, Math.max(0, Math.round(left / stride)));
      let first = Math.max(0, Math.ceil((left - tolerance) / stride));
      let last = Math.min(count - 1, Math.floor((left + track.clientWidth - cardWidth + tolerance) / stride));
      if (last < first) first = last = nearest;
      const visible = first === last ? String(first + 1) : (first + 1) + "–" + (last + 1);
      label = visible + " / " + count;
    }
    if (range.textContent !== label) range.textContent = label;
  }

  function measure(resetPosition) {
    count = track.childElementCount;
    const perView = Number(getComputedStyle(track).getPropertyValue("--per-view"));
    track.dataset.overflow = String(count > perView);
    const first = track.firstElementChild;
    const second = first?.nextElementSibling;
    const firstBox = first?.getBoundingClientRect();
    cardWidth = firstBox?.width || 0;
    stride = second ? second.getBoundingClientRect().left - firstBox.left : cardWidth;
    maximum = Math.max(0, track.scrollWidth - track.clientWidth);
    if (resetPosition) track.scrollTo({ left: 0, behavior: "instant" });
    updateControls();
  }

  function turn(direction) {
    if (!stride || (direction < 0 ? previous.disabled : next.disabled)) return;
    const left = track.scrollLeft;
    const index = direction > 0
      ? Math.floor((left + tolerance) / stride) + 1
      : Math.ceil((left - tolerance) / stride) - 1;
    track.scrollTo({
      left: Math.max(0, Math.min(maximum, index * stride)),
      behavior: reducedMotion.matches ? "instant" : "smooth"
    });
  }

  previous.addEventListener("click", () => turn(-1));
  next.addEventListener("click", () => turn(1));
  track.addEventListener("keydown", event => {
    if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    turn(event.key === "ArrowLeft" ? -1 : 1);
  });
  track.addEventListener("scroll", () => {
    if (!pendingFrame) pendingFrame = requestAnimationFrame(updateControls);
  }, { passive: true });
  new ResizeObserver(() => measure(false)).observe(track);
  return { reset() { measure(true); } };
}
