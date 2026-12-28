import { useEffect, useRef } from "react";
import Link from "next/link";

import Data from "@data/sections/my-case-study.json";
import ArrowIcon from "@layouts/svg-icons/Arrow";

import { RevealAnimation } from "../../common/revealAnims";

const CONTACT_EMAIL = "muraliadapauxui@gmail.com";

const CaseLink = ({ href, label, external }) => (
  <a
    href={href}
    className="mil-link mil-dark mil-arrow-place mil-case-link"
    target={external ? "_blank" : undefined}
    rel={external ? "noreferrer" : undefined}
  >
    <span>{label}</span>
    <ArrowIcon />
  </a>
);

const CaseActions = ({ item }) => {
  const actions = [];
  if (item?.projectLink) {
    actions.push(
      <Link href={item.projectLink} className="mil-link mil-dark mil-arrow-place mil-case-link" key="project">
        <span>Read case study</span>
        <ArrowIcon />
      </Link>
    );
  }
  if (item?.caseStudyLink) {
    actions.push(<CaseLink href={item.caseStudyLink} label="Case study" external key="case" />);
  }
  if (item?.protoTypeLink) {
    actions.push(
      <CaseLink
        href={item.protoTypeLink}
        label={item.protoType?.toLowerCase().includes("file") ? "Open file" : "Prototype"}
        external
        key="proto"
      />
    );
  }
  if (actions.length === 0) return null;
  return <div className="mil-case-actions">{actions}</div>;
};

const CaseCard = ({ item, index }) => {
  const flipped = index % 2 === 1;
  const cover = (
    <div className={`mil-case-cover mil-reveal${flipped ? " mil-case-cover-right" : ""}`} data-reveal={flipped ? "right" : "left"} data-parallax="true">
      <img src={item.image} alt={item.title} loading="lazy" />
    </div>
  );

  return (
    <article className={`mil-case-card${flipped ? " mil-case-card-flipped" : ""}`}>
      <div className="mil-case-media">
        {item?.projectLink ? (
          <Link href={item.projectLink} className="mil-case-media-link mil-more" aria-label={`Read the ${item.title} case study`}>
            {cover}
          </Link>
        ) : (
          cover
        )}
      </div>
      <div className="mil-case-body mil-reveal-group">
        <ul className="mil-case-tags" aria-label="Disciplines">
          {(item?.points ?? []).map((point) => (
            <li key={`${item.title}-${point}`}>{point}</li>
          ))}
        </ul>
        <h4 className="mil-case-title">{item.title}</h4>
        <p className="mil-case-text">{item.description}</p>
        {item?.note ? (
          <p className="mil-case-note">
            Own product. <a href={`mailto:${CONTACT_EMAIL}`}>Ask me about it</a>
          </p>
        ) : null}
        <CaseActions item={item} />
      </div>
    </article>
  );
};

const MyCaseStudy = () => {
  const rootRef = useRef(null);
  const items = Array.isArray(Data) ? Data.filter((item) => item?.title && item?.image) : [];

  useEffect(function playCaseReveals() {
    const stop = RevealAnimation(rootRef.current);
    return function cleanupCaseReveals() {
      stop();
    };
  }, []);

  return (
    <section id="case-study" className="mil-cases" ref={rootRef}>
      <div className="container">
        <div className="mil-cases-head">
          <h3 className="mil-split">My Case Study</h3>
          <p className="mil-cases-lead mil-up">Selected product work across food delivery, retail, SaaS, fintech and design systems.</p>
        </div>
        <div className="mil-cases-list">
          {items.map((item, index) => (
            <CaseCard item={item} index={index} key={item.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyCaseStudy;
