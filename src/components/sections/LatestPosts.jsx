import { useEffect, useRef } from "react";
import Link from "next/link";

import Data from "@data/sections/latest-posts.json";
import ArrowIcon from "@layouts/svg-icons/Arrow";

import { RevealAnimation } from "../../common/revealAnims";

const LatestPostsSection = () => {
  const rootRef = useRef(null);
  const items = Array.isArray(Data) ? Data.filter((item) => item?.image && item?.link) : [];

  useEffect(function playPassionReveals() {
    const stop = RevealAnimation(rootRef.current);
    return function cleanupPassionReveals() {
      stop();
    };
  }, []);

  return (
    <section id="my-passion" className="mil-passion" ref={rootRef}>
      <div className="container">
        <div className="mil-cases-head">
          <h3 className="mil-split">My Passion</h3>
          <p className="mil-cases-lead mil-up">What I make when nobody is asking: drawings and photographs.</p>
        </div>
        <div className="row">
          {items.map((item, index) => (
            <div className="col-lg-6" key={item.link}>
              <Link href={item.link} className="mil-passion-card mil-more mil-tilt">
                <span className="mil-passion-cover mil-reveal" data-reveal={index % 2 ? "right" : "left"} data-parallax="true">
                  <img src={item.image} alt={item.kicker ?? item.title ?? ""} loading="lazy" />
                </span>
                <span className="mil-passion-meta">
                  <span className="mil-passion-kicker">{item.kicker ?? ""}</span>
                  <span className="mil-passion-title">
                    {item.title ?? "Explore"}
                    <ArrowIcon />
                  </span>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestPostsSection;
