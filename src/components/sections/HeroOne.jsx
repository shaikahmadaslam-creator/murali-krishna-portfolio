import { useEffect, useRef } from "react";
import Link from "next/link";

import Data from "@data/sections/hero-1.json";
import ArrowIcon from "@layouts/svg-icons/Arrow";
import Pentagon from "@layouts/pentagon/Index";
import { HeroAnimation } from "@common/heroAnims";

const stripTags = (value) => value.replace(/<[^>]*>/g, "").trim();

const titleLines = Data.title
  .split(/<br\s*\/?>/i)
  .map(stripTags)
  .filter(Boolean);

const HeroOne = () => {
  const rootRef = useRef(null);

  useEffect(function playHeroIntro() {
    const stopHeroAnimation = HeroAnimation(rootRef.current);
    return function cleanupHeroAnimation() {
      stopHeroAnimation();
    };
  }, []);

  return (
    <>
      {/* banner */}
      <section className="mil-banner mil-dark-bg mil-hero" ref={rootRef}>
        <div className="mi-invert-fix">
          <div className="mil-hero-glow" aria-hidden="true" />

          <div className="mil-animation-frame mil-hero-field">
            <div
              className="mil-animation mil-position-1 mil-scale"
              data-depth="1"
              data-value-1="7"
              data-value-2="1.6"
            >
              <Pentagon />
            </div>
            <div
              className="mil-animation mil-position-2 mil-scale"
              data-depth="0.45"
              data-value-1="4"
              data-value-2="1"
            >
              <Pentagon />
            </div>
            <div
              className="mil-animation mil-position-3 mil-scale"
              data-depth="0.25"
              data-value-1="1.2"
              data-value-2=".1"
            >
              <Pentagon />
            </div>
          </div>

          <div className="mil-gradient" />

          <div className="container">
            <div className="mil-banner-content mil-hero-content">
              <div className="row">
                <div className="col-lg-10 col-xl-9">
                  <h1 className="mil-muted mil-hero-title">
                    {titleLines.map((line, lineIndex) => (
                      <span className="mil-hero-line" key={line}>
                        {line.split(" ").map((word, wordIndex) => (
                          <span className="mil-hero-mask" key={`${word}-${wordIndex}`}>
                            <span className="mil-hero-word">{word}</span>
                          </span>
                        ))}
                        {lineIndex === titleLines.length - 1 && (
                          <svg
                            className="mil-hero-stroke"
                            viewBox="0 0 600 24"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <path d="M4 17 C 150 4, 330 24, 596 9" />
                          </svg>
                        )}
                      </span>
                    ))}
                  </h1>

                  <p className="mil-hero-subtitle mil-hero-fade">{Data.subTitle}</p>
                  <p className="mil-hero-text mil-hero-fade">{Data.description}</p>

                  <div className="mil-hero-actions mil-hero-fade">
                    <Link
                      href={Data.button1.link}
                      target="_blank"
                      className="mil-button mil-arrow-place mil-hero-magnetic"
                    >
                      <span>{Data.button1.label}</span>
                      <ArrowIcon />
                    </Link>
                    <a href="#case-study" className="mil-hero-link">
                      View case studies
                    </a>
                  </div>
                </div>
              </div>

              <div className="mil-circle-text mil-hero-fade">
                <svg
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  x="0px"
                  y="0px"
                  viewBox="0 0 300 300"
                  enableBackground="new 0 0 300 300"
                  xmlSpace="preserve"
                  className="mil-ct-svg mil-rotate"
                  data-value="360"
                >
                  <defs>
                    <path
                      id="circlePath"
                      d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0 "
                    />
                  </defs>
                  <circle cx="150" cy="100" r="75" fill="none" />
                  <g>
                    <use xlinkHref="#circlePath" fill="none" />
                    <text style={{ letterSpacing: "6.5px" }}>
                      <textPath xlinkHref="#circlePath">Scroll down - Scroll down - </textPath>
                    </text>
                  </g>
                </svg>
                <a
                  href="#about"
                  className="mil-button mil-arrow-place mil-icon-button mil-arrow-down"
                  aria-label="Scroll to about"
                >
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* banner end */}
    </>
  );
};
export default HeroOne;
