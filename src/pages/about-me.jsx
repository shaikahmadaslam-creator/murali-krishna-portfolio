import { useEffect, useRef } from "react";
import Link from "next/link";

import Data from "@data/sections/journey.json";
import AboutData from "@data/sections/about.json";
import PageBanner from "@components/PageBanner";
import ArrowIcon from "@layouts/svg-icons/Arrow";

import Header from "../layouts/headers/Index";
import { RevealAnimation } from "../common/revealAnims";

const AboutMe = () => {
  const rootRef = useRef(null);
  const steps = Array.isArray(Data?.steps) ? Data.steps.filter((step) => step?.text) : [];

  useEffect(function playJourneyReveals() {
    const stop = RevealAnimation(rootRef.current);
    return function cleanupJourneyReveals() {
      stop();
    };
  }, []);

  return (
    <section id="about" className="mil-journey" ref={rootRef}>
      <Header />
      <div className="container">
        <PageBanner breadTitle={"About"} pageTitle={"About"} headingSize={0} />

        <div className="mil-journey-intro">
          <div className="mil-journey-intro-text">
            <h1 className="mil-journey-title mil-up">{Data.intro}</h1>
            <p className="mil-journey-lead mil-up" dangerouslySetInnerHTML={{ __html: Data.lead }} />
          </div>
          <div className="mil-journey-portrait mil-reveal" data-reveal="right">
            <img src={AboutData?.image?.url ?? ""} alt="Murali Krishna" />
          </div>
        </div>

        <ol className="mil-journey-steps" aria-label="Career journey">
          {steps.map((step, index) => (
            <li className="mil-journey-step mil-reveal-group" key={step.title}>
              <span className="mil-journey-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="mil-journey-period">{step.period}</span>
              <h3 className="mil-journey-step-title">{step.title}</h3>
              <p className="mil-journey-step-text" dangerouslySetInnerHTML={{ __html: step.text }} />
            </li>
          ))}
        </ol>

        <div className="mil-journey-outro mil-reveal-group">
          <p className="mil-journey-outro-text" dangerouslySetInnerHTML={{ __html: Data.outro }} />
          <div className="mil-journey-outro-actions">
            <Link href="/#case-study" className="mil-button mil-arrow-place">
              <span>See my work</span>
              <ArrowIcon />
            </Link>
            <Link href="/contact" className="mil-link mil-dark mil-arrow-place mil-case-link">
              <span>Get in touch</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
