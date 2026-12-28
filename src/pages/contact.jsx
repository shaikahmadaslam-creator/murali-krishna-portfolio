import { useEffect, useRef, useState } from "react";

import PageBanner from "@/src/components/PageBanner";
import Layouts from "@/src/layouts/Layouts";
import AppData from "@data/app.json";
import ArrowIcon from "@layouts/svg-icons/Arrow";
import SocialIcon from "@layouts/svg-icons/Social";

import { RevealAnimation } from "../common/revealAnims";

const CONTACTS = [
  { key: "email", label: "Email", value: "muraliadapauxui@gmail.com", href: "mailto:muraliadapauxui@gmail.com" },
  { key: "phone", label: "Phone", value: "+91-9104103109", href: "tel:+919104103109" },
];

const useCopy = () => {
  const [copied, setCopied] = useState("");

  useEffect(
    function resetCopiedLabel() {
      if (!copied) return undefined;
      const timer = setTimeout(() => setCopied(""), 1800);
      return function clearCopiedTimer() {
        clearTimeout(timer);
      };
    },
    [copied]
  );

  const copy = async (key, value) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
    } catch {
      setCopied("");
    }
  };

  return { copied, copy };
};

const Contact = () => {
  const rootRef = useRef(null);
  const { copied, copy } = useCopy();
  const social = Array.isArray(AppData?.social) ? AppData.social : [];

  useEffect(function playContactReveals() {
    const stop = RevealAnimation(rootRef.current);
    return function cleanupContactReveals() {
      stop();
    };
  }, []);

  return (
    <Layouts>
      <div ref={rootRef}>
        <PageBanner pageTitle={"Get in touch!"} breadTitle={"Contact"} anchorLabel={"Send message"} anchorLink={"#contact"} paddingBottom={1} align={"center"} />

        <section className="mil-contact" id="contact">
          <div className="container">
            <div className="mil-contact-grid mil-reveal-group">
              {CONTACTS.map((item) => (
                <div className="mil-contact-card" key={item.key}>
                  <span className="mil-contact-card-label">{item.label}</span>
                  <a href={item.href} className="mil-contact-card-value">
                    {item.value}
                  </a>
                  <div className="mil-contact-card-actions">
                    <a href={item.href} className="mil-link mil-dark mil-arrow-place mil-case-link">
                      <span>{item.key === "email" ? "Write to me" : "Call me"}</span>
                      <ArrowIcon />
                    </a>
                    <button type="button" className="mil-copy-btn" onClick={() => copy(item.key, item.value)} aria-live="polite">
                      {copied === item.key ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mil-contact-social mil-reveal-group">
              <p>Or find me here</p>
              <ul>
                {social.map((item) => (
                  <li key={`contact-social-${item.title}`}>
                    <a href={item.link} target="_blank" rel="noreferrer">
                      <SocialIcon name={item.title} />
                      <span>{item.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </Layouts>
  );
};

export default Contact;
