import { gsap } from "gsap";

const noop = () => {};

export const HeroAnimation = (root) => {
  if (!root || typeof window === "undefined") return noop;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const chars = root.querySelectorAll(".mil-hero-char");
  const fades = root.querySelectorAll(".mil-hero-fade");
  const layers = root.querySelectorAll("[data-depth]");
  const glow = root.querySelector(".mil-hero-glow");
  const grid = root.querySelector(".mil-hero-grid");
  const magnetic = root.querySelector(".mil-hero-magnetic");
  const title = root.querySelector(".mil-hero-title");

  if (reduceMotion) {
    gsap.set(chars, { y: 0 });
    gsap.set(fades, { opacity: 1, y: 0 });
    if (grid) gsap.set(grid, { opacity: 1 });
    return noop;
  }

  const timeline = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.1 });
  if (grid) timeline.to(grid, { opacity: 1, duration: 1.8, ease: "sine.out" }, 0);
  timeline.to(chars, { y: 0, duration: 1.1, stagger: { each: 0.035, from: "start" }, ease: "power4.out" }, 0.15);
  timeline.to(fades, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.65);

  const cleanups = [() => timeline.kill()];

  if (finePointer) {
    const setters = Array.from(layers).map((layer) => ({
      depth: Number(layer.dataset.depth) || 0,
      x: gsap.quickTo(layer, "x", { duration: 1, ease: "power2.out" }),
      y: gsap.quickTo(layer, "y", { duration: 1, ease: "power2.out" }),
    }));
    const glowX = glow ? gsap.quickTo(glow, "x", { duration: 0.7, ease: "power2.out" }) : noop;
    const glowY = glow ? gsap.quickTo(glow, "y", { duration: 0.7, ease: "power2.out" }) : noop;
    if (glow) gsap.set(glow, { xPercent: -50, yPercent: -50 });

    const charSetters = Array.from(chars).map((char) => ({
      el: char,
      y: gsap.quickTo(char, "y", { duration: 0.5, ease: "power2.out" }),
      weight: gsap.quickTo(char, "--mil-weight", { duration: 0.5, ease: "power2.out" }),
    }));

    const onMove = (event) => {
      const rect = root.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      setters.forEach((setter) => {
        setter.x(nx * setter.depth * 60);
        setter.y(ny * setter.depth * 60);
      });
      glowX(event.clientX - rect.left);
      glowY(event.clientY - rect.top);

      if (title && timeline.progress() === 1) {
        charSetters.forEach((setter) => {
          const box = setter.el.getBoundingClientRect();
          const cx = box.left + box.width / 2;
          const cy = box.top + box.height / 2;
          const distance = Math.hypot(event.clientX - cx, event.clientY - cy);
          const influence = Math.max(0, 1 - distance / 260);
          setter.y(-influence * 14);
          setter.weight(700 - influence * 300);
        });
      }
    };
    const onEnter = () => glow && gsap.to(glow, { opacity: 1, duration: 0.6 });
    const onLeave = () => {
      if (glow) gsap.to(glow, { opacity: 0, duration: 0.6 });
      setters.forEach((setter) => {
        setter.x(0);
        setter.y(0);
      });
      charSetters.forEach((setter) => {
        setter.y(0);
        setter.weight(700);
      });
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
    });
  }

  if (finePointer && magnetic) {
    const moveX = gsap.quickTo(magnetic, "x", { duration: 0.4, ease: "power2.out" });
    const moveY = gsap.quickTo(magnetic, "y", { duration: 0.4, ease: "power2.out" });
    const onMagnetMove = (event) => {
      const rect = magnetic.getBoundingClientRect();
      moveX((event.clientX - rect.left - rect.width / 2) * 0.3);
      moveY((event.clientY - rect.top - rect.height / 2) * 0.3);
    };
    const onMagnetLeave = () => {
      moveX(0);
      moveY(0);
    };
    magnetic.addEventListener("pointermove", onMagnetMove);
    magnetic.addEventListener("pointerleave", onMagnetLeave);
    cleanups.push(() => {
      magnetic.removeEventListener("pointermove", onMagnetMove);
      magnetic.removeEventListener("pointerleave", onMagnetLeave);
    });
  }

  return () => cleanups.forEach((cleanup) => cleanup());
};
