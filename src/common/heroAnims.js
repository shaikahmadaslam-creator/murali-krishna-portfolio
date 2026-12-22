import { gsap } from "gsap";

const noop = () => {};

export const HeroAnimation = (root) => {
  if (!root || typeof window === "undefined") return noop;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const words = root.querySelectorAll(".mil-hero-word");
  const fades = root.querySelectorAll(".mil-hero-fade");
  const stroke = root.querySelector(".mil-hero-stroke path");
  const field = root.querySelector(".mil-hero-field");
  const layers = root.querySelectorAll("[data-depth]");
  const glow = root.querySelector(".mil-hero-glow");
  const magnetic = root.querySelector(".mil-hero-magnetic");

  const strokeLength = stroke ? stroke.getTotalLength() : 0;
  if (stroke) {
    gsap.set(stroke, { strokeDasharray: strokeLength, strokeDashoffset: strokeLength });
  }

  if (reduceMotion) {
    gsap.set(words, { y: 0 });
    gsap.set(fades, { opacity: 1, y: 0 });
    if (stroke) gsap.set(stroke, { strokeDashoffset: 0 });
    if (field) gsap.set(field, { opacity: 1 });
    return noop;
  }

  const timeline = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.15 });

  if (field) {
    timeline.to(field, { opacity: 1, duration: 1.6, ease: "sine.out" }, 0);
  }
  timeline.to(words, { y: 0, duration: 1, stagger: 0.07 }, 0.1);
  if (stroke) {
    timeline.to(stroke, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 0.7);
  }
  timeline.to(fades, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.75);

  const cleanups = [() => timeline.kill()];

  if (finePointer && layers.length) {
    const setters = Array.from(layers).map((layer) => ({
      depth: Number(layer.dataset.depth) || 0,
      x: gsap.quickTo(layer, "x", { duration: 0.9, ease: "power2.out" }),
      y: gsap.quickTo(layer, "y", { duration: 0.9, ease: "power2.out" }),
    }));
    const glowX = glow ? gsap.quickTo(glow, "x", { duration: 0.6, ease: "power2.out" }) : noop;
    const glowY = glow ? gsap.quickTo(glow, "y", { duration: 0.6, ease: "power2.out" }) : noop;
    if (glow) gsap.set(glow, { xPercent: -50, yPercent: -50 });

    const onMove = (event) => {
      const rect = root.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      setters.forEach((setter) => {
        setter.x(nx * setter.depth * 80);
        setter.y(ny * setter.depth * 80);
      });
      glowX(event.clientX - rect.left);
      glowY(event.clientY - rect.top);
    };
    const onEnter = () => glow && gsap.to(glow, { opacity: 1, duration: 0.6 });
    const onLeave = () => {
      if (glow) gsap.to(glow, { opacity: 0, duration: 0.6 });
      setters.forEach((setter) => {
        setter.x(0);
        setter.y(0);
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
