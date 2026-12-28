import { useEffect, useRef } from "react";
import Link from "next/link";

import Data from "@data/sections/hero-1.json";
import ArrowIcon from "@layouts/svg-icons/Arrow";
import { HeroAnimation } from "@common/heroAnims";

const stripTags = (value) => String(value ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

const titleText = stripTags(Data?.title);
const titleWords = titleText.split(" ").filter(Boolean);
const nameStart = titleWords.findIndex((word) => /^i['’]m$/i.test(word)) + 1;
const greeting = titleWords.slice(0, nameStart).join(" ");
const nameWords = titleWords.slice(nameStart);
const marquee = Array.isArray(Data?.marquee) ? Data.marquee.filter(Boolean) : [];

const MarqueeRow = ({ hidden }) => (
  <ul className="mil-hero-marquee-track" aria-hidden={hidden ? "true" : undefined}>
    {marquee.map((item) => (
      <li key={`${hidden ? "clone" : "item"}-${item}`}>
        <span>{item}</span>
        <i aria-hidden="true" />
      </li>
    ))}
  </ul>
);

const HeroOne = () => {
  const rootRef = useRef(null);

  useEffect(function playHeroIntro() {
    const stopHeroAnimation = HeroAnimation(rootRef.current);
    return function cleanupHeroAnimation() {
      stopHeroAnimation();
    };
  }, []);

  return (
    <section className="mil-dark-bg mil-hero" ref={rootRef}>
      <div className="mi-invert-fix">
        <div className="mil-hero-glow" aria-hidden="true" />
        <div className="mil-hero-grid" aria-hidden="true" />

        <div className="container">
          <div className="mil-hero-content">
            <div className="mil-hero-top mil-hero-fade">
              {Data?.status ? (
                <p className="mil-hero-status">
                  <span className="mil-hero-status-dot" aria-hidden="true" />
                  {Data.status}
                </p>
              ) : null}
              <span className="mil-hero-greeting">{greeting}</span>
            </div>

            <div className="mil-hero-stage">
              <h1 className="mil-hero-title">
                {nameWords.map((word, wordIndex) => (
                  <span className="mil-hero-line" key={`${word}-${wordIndex}`}>
                    {Array.from(word).map((char, charIndex) => (
                      <span className="mil-hero-mask" key={`${char}-${charIndex}`}>
                        <span className="mil-hero-char">{char}</span>
                      </span>
                    ))}
                  </span>
                ))}
              </h1>

              {Data?.portrait?.url ? (
                <div className="mil-hero-portrait mil-hero-fade" data-depth="0.3">
                  <img src={Data.portrait.url} alt={Data.portrait.alt ?? ""} />
                </div>
              ) : null}
            </div>

            <div className="mil-hero-bottom">
              <div className="mil-hero-copy">
                <p className="mil-hero-subtitle mil-hero-fade">{Data.subTitle}</p>
                <p className="mil-hero-text mil-hero-fade">{Data.description}</p>
              </div>
              <div className="mil-hero-actions mil-hero-fade">
                <Link href={Data.button1.link} target="_blank" className="mil-button mil-arrow-place mil-hero-magnetic">
                  <span>{Data.button1.label}</span>
                  <ArrowIcon />
                </Link>
                <a href="#case-study" className="mil-hero-link">
                  View case studies
                </a>
              </div>
            </div>
          </div>
        </div>

        {marquee.length > 0 ? (
          <div className="mil-hero-marquee mil-hero-fade" aria-label="Focus areas">
            <MarqueeRow />
            <MarqueeRow hidden />
          </div>
        ) : null}

        <a href="#about" className="mil-hero-scroll mil-hero-fade" aria-label="Scroll to about">
          <span className="mil-hero-scroll-line" aria-hidden="true" />
          <span>Scroll</span>
        </a>
      </div>
    </section>
  );
};

export default HeroOne;
