import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const noop = () => {};

export const RevealAnimation = (root) => {
  if (!root || typeof window === "undefined") return noop;

  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frames = root.querySelectorAll(".mil-reveal");
  const groups = root.querySelectorAll(".mil-reveal-group");

  if (reduceMotion) {
    gsap.set(frames, { clipPath: "inset(0% 0% 0% 0%)" });
    frames.forEach((frame) => gsap.set(frame.querySelector("img"), { scale: 1 }));
    groups.forEach((group) => gsap.set(group.children, { opacity: 1, y: 0 }));
    return noop;
  }

  const tweens = [];

  frames.forEach((frame) => {
    const image = frame.querySelector("img");
    const fromLeft = frame.dataset.reveal !== "right";
    tweens.push(
      gsap.fromTo(
        frame,
        { clipPath: fromLeft ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: { trigger: frame, start: "top 82%", once: true },
        }
      )
    );
    if (image) {
      tweens.push(
        gsap.fromTo(
          image,
          { scale: 1.18 },
          {
            scale: 1,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: { trigger: frame, start: "top 82%", once: true },
          }
        )
      );
    }
  });

  groups.forEach((group) => {
    tweens.push(
      gsap.fromTo(
        group.children,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        }
      )
    );
  });

  return () => {
    tweens.forEach((tween) => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
  };
};
