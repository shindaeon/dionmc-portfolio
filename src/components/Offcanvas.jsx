import Pills from "./Pills";

export default function Offcanvas({
  stack,
  link,
  repo,
  offID,
  ariaLabelID,
  title,
  year,
  description,
  imgSrc,
  imgAlt,
}) {
  const techStack = stack ? (
    <div className="d-block mt-3">
      <h5 className="text-secondary">Tech Stack:</h5>
      {stack.map((tech, index) => (
        <Pills key={index} data={tech.name} iconPng={tech.icon} />
      ))}
    </div>
  ) : null;

  const renderLink = link ? (
    <a href={link} className="btn btn-secondary" target="_blank">
      <i className="hn hn-external-link-solid me-2"></i>Go to App
    </a>
  ) : null;

  const renderRepo = repo ? (
    <a href={repo} className="btn btn-light" target="_blank">
      <i className="hn hn-github me-2"></i>Repository
    </a>
  ) : null;

  return (
    <>
      <div
        className="offcanvas offcanvas-start bg-dark"
        tabIndex="-1"
        id={offID}
        aria-labelledby={ariaLabelID}
      >
        <div className="offcanvas-header text-secondary">
          <h2 className="offcanvas-title" id={ariaLabelID}>
            {title}
          </h2>
          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body text-light d-flex  flex-column justify-content-between">
          <section className="d-block mb-2">
            <span>
              <i className="hn hn-clock-solid me-2 fs-6"></i>
              {year}
            </span>
            <br />
            <span>
              <i className="hn hn-align-left-solid me-2 fs-6"></i>
              {description}
            </span>
            <br />
            <img src={imgSrc} alt={imgAlt} className="img-fluid my-2" />
            {techStack}
          </section>
          <section className="d-block">
            <div className="d-grid gap-2 mt-3">
              {renderLink}
              {renderRepo}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
