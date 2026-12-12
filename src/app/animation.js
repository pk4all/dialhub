/**
 * Places the service markers on their ellipse paths and animates them around
 * the Dialhub hub. Kept separate from the React component so the motion can be
 * tuned independently from the illustration.
 */
export function mountSolarSystem(root) {
  const tracks = {
    one: root.querySelector(".orbit-one"),
    two: root.querySelector(".orbit-two"),
  };
  const nodes = [...root.querySelectorAll("[data-orbit]")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let previousTime = 0;
  let elapsed = 0;
  let isVisible = true;

  const positionNodes = () => {
    nodes.forEach((node) => {
      const track = tracks[node.dataset.orbit];
      if (!track) return;

      const styles = window.getComputedStyle(track);
      const radiusX = Number.parseFloat(styles.width) / 2;
      const radiusY = Number.parseFloat(styles.height) / 2;
      const rotation = (Number(track.dataset.rotation) * Math.PI) / 180;
      const startAngle = Number(node.dataset.angle);
      const speed = Number(node.dataset.speed);
      const angle = startAngle + elapsed * speed;
      const ellipseX = radiusX * Math.cos(angle);
      const ellipseY = radiusY * Math.sin(angle);
      const x = ellipseX * Math.cos(rotation) - ellipseY * Math.sin(rotation);
      const y = ellipseX * Math.sin(rotation) + ellipseY * Math.cos(rotation);

      // Nodes already start at the artboard's center (50% / 50% in CSS),
      // so only apply the ellipse offset here.
      node.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    });
  };

  const animate = (time) => {
    if (previousTime) elapsed += Math.min((time - previousTime) / 1000, 0.05);
    previousTime = time;
    positionNodes();
    if (!reducedMotion.matches && isVisible && document.visibilityState === "visible") {
      frame = window.requestAnimationFrame(animate);
    }
  };

  const start = () => {
    window.cancelAnimationFrame(frame);
    previousTime = 0;
    frame = window.requestAnimationFrame(animate);
  };

  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isVisible && !reducedMotion.matches) start();
    else window.cancelAnimationFrame(frame);
  }, { threshold: 0.05 });

  const onMotionPreferenceChange = () => {
    if (reducedMotion.matches) {
      window.cancelAnimationFrame(frame);
      positionNodes();
    } else if (isVisible) {
      start();
    }
  };
  const onVisibilityChange = () => {
    if (document.visibilityState === "visible" && isVisible && !reducedMotion.matches) start();
    else window.cancelAnimationFrame(frame);
  };
  const resizeObserver = new ResizeObserver(positionNodes);

  observer.observe(root);
  resizeObserver.observe(root);
  reducedMotion.addEventListener("change", onMotionPreferenceChange);
  document.addEventListener("visibilitychange", onVisibilityChange);
  positionNodes();
  if (!reducedMotion.matches) start();

  return () => {
    observer.disconnect();
    resizeObserver.disconnect();
    reducedMotion.removeEventListener("change", onMotionPreferenceChange);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.cancelAnimationFrame(frame);
  };
}
