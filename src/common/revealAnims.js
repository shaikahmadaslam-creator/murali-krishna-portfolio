import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const noop = () => {};

const splitHeading = (heading) => {
  if (heading.dataset.split === "true") return heading.querySelectorAll(".mil-split-char");
  const text = heading.textContent ?? "";
  heading.setAttribute("aria-label", text.trim());
  heading.textContent = "";
  text.split(" ").forEach((word, wordIndex, words) => {
    const mask = document.createElement("span");
    mask.className = "mil-split-mask";
    mask.setAttribute("aria-hidden", "true");
    Array.from(word).forEach((char) => {
      const span = document.createElement("span");
      span.className = "mil-split-char";
      span.textContent = char;
      mask.appendChild(span);
    });
    heading.appendChild(mask);
    if (wordIndex < words.length - 1) heading.appendChild(document.createTextNode(" "));
  });
  heading.dataset.split = "true";
  return heading.querySelectorAll(".mil-split-char");
};

export const RevealAnimation = (root) => {
  if (!root || typeof window === "undefined") return noop;

  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const frames = root.querySelectorAll(".mil-reveal");
  const groups = root.querySelectorAll(".mil-reveal-group");
  const headings = root.querySelectorAll(".mil-split");
  const tilts = root.querySelectorAll(".mil-tilt");

  if (reduceMotion) {
    gsap.set(frames, { clipPath: "inset(0% 0% 0% 0%)" });
    frames.forEach((frame) => gsap.set(frame.querySelector("img"), { scale: 1 }));
    groups.forEach((group) => gsap.set(group.children, { opacity: 1, y: 0 }));
    headings.forEach((heading) => gsap.set(splitHeading(heading), { y: 0 }));
    return noop;
  }

  const tweens = [];
  const cleanups = [];

  headings.forEach((heading) => {
    const chars = splitHeading(heading);
    tweens.push(
      gsap.fromTo(
        chars,
        { y: "110%" },
        {
          y: "0%",
          duration: 0.9,
          stagger: 0.025,
          ease: "power4.out",
          scrollTrigger: { trigger: heading, start: "top 88%", once: true },
        }
      )
    );
  });

  frames.forEach((frame) => {
    const image = frame.querySelector("img");
    const fromLeft = frame.dataset.reveal !== "right";
    const parallax = frame.dataset.parallax === "true";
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
          { scale: parallax ? 1.32 : 1.18 },
          {
            scale: parallax ? 1.16 : 1,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: { trigger: frame, start: "top 82%", once: true },
          }
        )
      );
      if (parallax) {
        tweens.push(
          gsap.fromTo(
            image,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
            }
          )
        );
      }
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

  if (finePointer) {
    tilts.forEach((tilt) => {
      const rotateX = gsap.quickTo(tilt, "rotationX", { duration: 0.6, ease: "power2.out" });
      const rotateY = gsap.quickTo(tilt, "rotationY", { duration: 0.6, ease: "power2.out" });
      gsap.set(tilt, { transformPerspective: 900 });
      const onMove = (event) => {
        const rect = tilt.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        rotateX(-ny * 7);
        rotateY(nx * 7);
      };
      const onLeave = () => {
        rotateX(0);
        rotateY(0);
      };
      tilt.addEventListener("pointermove", onMove);
      tilt.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        tilt.removeEventListener("pointermove", onMove);
        tilt.removeEventListener("pointerleave", onLeave);
      });
    });
  }

  return () => {
    tweens.forEach((tween) => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
    cleanups.forEach((cleanup) => cleanup());
  };
};
