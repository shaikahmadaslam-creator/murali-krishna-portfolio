import Link from "next/link";
import { useRouter } from "next/router";

import AppData from "@data/app.json";
import ArrowIcon from "@layouts/svg-icons/Arrow";
import SocialIcon from "@layouts/svg-icons/Social";

const EMAIL = "muraliadapauxui@gmail.com";

const DefaultFooter = () => {
  const { asPath } = useRouter();
  const menu = Array.isArray(AppData?.footer?.menu) ? AppData.footer.menu : [];
  const social = Array.isArray(AppData?.social) ? AppData.social : [];
  const year = new Date().getFullYear();

  const isActive = (link) => (asPath.indexOf(link) !== -1 && link !== "/") || asPath === link;

  return (
    <footer className="mil-dark-bg mil-footer" id="contact-footer">
      <div className="mi-invert-fix">
        <div className="container">
          <div className="mil-footer-top">
            <p className="mil-footer-status mil-up">
              <span className="mil-footer-status-dot" aria-hidden="true" />
              Looking for full time job opportunities..
            </p>
            <h2 className="mil-footer-title mil-up">{AppData?.footer?.logo?.text ?? ""}</h2>
            <a href={`mailto:${EMAIL}`} className="mil-footer-mail mil-up">
              <span>{EMAIL}</span>
              <ArrowIcon />
            </a>
          </div>

          <div className="mil-footer-grid">
            <nav className="mil-footer-nav mil-up" aria-label="Footer">
              <ul>
                {menu.map((item) => (
                  <li key={`footer-menu-${item.link}`} className={isActive(item.link) ? "mil-active" : ""}>
                    <Link href={item.link}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mil-footer-social-block mil-up">
              <p className="mil-footer-follow">{AppData?.footer?.copy ?? ""}</p>
              <ul className="mil-footer-social">
                {social.map((item) => (
                  <li key={`footer-social-${item.title}`}>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.title}
                      data-label={item.title}
                    >
                      <SocialIcon name={item.title} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mil-footer-bottom mil-up">
            <p>© {year} Murali Krishna. Senior Product Designer.</p>
            <a href="#top" className="mil-footer-top-link">
              <span>Back to top</span>
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default DefaultFooter;
