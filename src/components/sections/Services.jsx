import Data from "@data/sections/services.json";

const tools = (Data.images ?? []).filter((item) => item?.url && item?.title);

const ToolRow = ({ hidden }) => (
  <ul className="mil-tools-track" aria-hidden={hidden ? "true" : undefined}>
    {tools.map((item) => (
      <li className="mil-tool-chip" key={`${hidden ? "clone" : "tool"}-${item.title}`}>
        <span className="mil-tool-chip-icon">
          <img src={item.url} alt="" loading="lazy" />
        </span>
        <span className="mil-tool-chip-label">{item.title}</span>
      </li>
    ))}
  </ul>
);

const ServicesSection = () => {
  if (tools.length === 0) return null;

  return (
    <section className="mil-dark-bg mil-tools" aria-label="Tools I work with">
      <div className="mi-invert-fix">
        <div className="container">
          <div className="mil-tools-head mil-up">
            <span className="mil-tools-kicker">Toolkit</span>
            <p className="mil-tools-lead">The tools behind the work, from first sketch to shipped product.</p>
          </div>
        </div>
        <div className="mil-tools-marquee mil-up">
          <ToolRow />
          <ToolRow hidden />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
