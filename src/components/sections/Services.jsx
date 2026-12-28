import Data from "@data/sections/services.json";

const tools = (Data.images ?? []).filter((item) => item?.url && item?.title);
const half = Math.ceil(tools.length / 2);
const firstRow = tools.slice(0, half);
const secondRow = tools.slice(half).concat(tools.slice(0, half));

const ToolRow = ({ hidden, items, prefix }) => (
  <ul className="mil-tools-track" aria-hidden={hidden ? "true" : undefined}>
    {items.map((item) => (
      <li className="mil-tool-chip" key={`${prefix}-${hidden ? "clone" : "tool"}-${item.title}`}>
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
          <ToolRow items={firstRow} prefix="a" />
          <ToolRow items={firstRow} prefix="a" hidden />
        </div>
        <div className="mil-tools-marquee mil-tools-marquee-reverse mil-up">
          <ToolRow items={secondRow} prefix="b" />
          <ToolRow items={secondRow} prefix="b" hidden />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
