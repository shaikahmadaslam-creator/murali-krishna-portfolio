import { useEffect, useRef } from "react";

import Data from "@data/sections/about.json";
import LinesIcon from "@layouts/svg-icons/Lines";
import Link from "next/link";
import ArrowIcon from "@layouts/svg-icons/Arrow";

import { RevealAnimation } from "../../common/revealAnims";

const AboutSection = () => {
  const rootRef = useRef(null);

  useEffect(function playAboutReveals() {
    const stop = RevealAnimation(rootRef.current);
    return function cleanupAboutReveals() {
      stop();
    };
  }, []);

  return (
    <>
      {/* about */}
      <section id="about" ref={rootRef}>
        <div className="container mil-p-120-30">
          <div className="row justify-content-between align-items-center">
            <div className="col-lg-6 col-xl-5">
              <div className="mil-mb-90">
                <h3 className="mil-split mil-mb-60">{Data.title}</h3>
                <div
                  className="mil-text mil-up mil-mb-30"
                  dangerouslySetInnerHTML={{ __html: Data.description }}
                />

                <ul className="mil-about-domains mil-up" aria-label="Domains">
                  {(Data.domains ?? []).map((domain) => (
                    <li key={domain}>{domain}</li>
                  ))}
                </ul>

                <Link href={Data.link} className="mil-link mil-dark mil-arrow-place mil-up mil-about-link">
                  <span dangerouslySetInnerHTML={{ __html: Data.subtitle }} />
                  <ArrowIcon />
                </Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="mil-about-photo mil-mb-90 mil-tilt">
                <div className="mil-lines-place">
                  <LinesIcon />
                </div>
                <div
                  className="mil-up mil-img-frame mil-about-frame"
                  style={{ paddingBottom: "160%" }}
                >
                  <img
                    src={Data.image.url}
                    alt={"about-image"}
                    className="mil-scale"
                    data-value-1="1"
                    data-value-2="1.2"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* about end */}
    </>
  );
};

export default AboutSection;
