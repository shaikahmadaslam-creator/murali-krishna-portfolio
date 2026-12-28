import { useEffect, useRef } from "react";

import Data from "@data/sliders/testimonial";

import { RevealAnimation } from "../../common/revealAnims";

const QuoteMark = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className="mil-quote-mark">
    <path d="M 13.5 10 A 8.5 8.5 0 0 0 13.5 27 A 8.5 8.5 0 0 0 18.291016 25.519531 C 17.422273 29.222843 15.877848 31.803343 14.357422 33.589844 C 12.068414 36.279429 9.9433594 37.107422 9.9433594 37.107422 A 1.50015 1.50015 0 1 0 11.056641 39.892578 C 11.056641 39.892578 13.931586 38.720571 16.642578 35.535156 C 19.35357 32.349741 22 27.072581 22 19 A 1.50015 1.50015 0 0 0 21.984375 18.78125 A 8.5 8.5 0 0 0 13.5 10 z M 34.5 10 A 8.5 8.5 0 0 0 34.5 27 A 8.5 8.5 0 0 0 39.291016 25.519531 C 38.422273 29.222843 36.877848 31.803343 35.357422 33.589844 C 33.068414 36.279429 30.943359 37.107422 30.943359 37.107422 A 1.50015 1.50015 0 1 0 32.056641 39.892578 C 32.056641 39.892578 34.931586 38.720571 37.642578 35.535156 C 40.35357 32.349741 43 27.072581 43 19 A 1.50015 1.50015 0 0 0 42.984375 18.78125 A 8.5 8.5 0 0 0 34.5 10 z" />
  </svg>
);

const TestimonialSlider = () => {
  const rootRef = useRef(null);
  const items = Array.isArray(Data?.items) ? Data.items.filter((item) => item?.text) : [];

  useEffect(function playQuoteReveals() {
    const stop = RevealAnimation(rootRef.current);
    return function cleanupQuoteReveals() {
      stop();
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="mil-soft-bg mil-voices" ref={rootRef} aria-label="What people say">
      <div className="container">
        <div className="mil-cases-head">
          <h3 className="mil-split">Kind words</h3>
          <p className="mil-cases-lead mil-up">From the people I have shipped products with.</p>
        </div>
        <div className="mil-voices-grid mil-reveal-group">
          {items.map((item) => (
            <figure className="mil-voice" key={item.name}>
              <QuoteMark />
              <blockquote>
                <p>{item.text}</p>
              </blockquote>
              <figcaption>
                {item?.image ? <img src={item.image} alt="" loading="lazy" /> : null}
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
