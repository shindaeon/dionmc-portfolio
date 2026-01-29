import Offcanvas from "./Offcanvas";
export default function Card({
  title,
  description,
  offID,
  year,
  imgSrc,
  imgAlt,
  stack,
  link,
  repo,
}) {
  // imgSrc = null;
  const ImgAsset =
    imgSrc ? (
      <img
        src={imgSrc}
        alt={imgAlt}
        className="img-fluid mb-3"
        height={300}
      />
    ) : (
      <div className="text-bg-secondary d-flex align-items-center justify-content-center img-fluid" style={{ height: 300 }}>
        No Image Available
      </div>
    );
  return (
    <>
      <div className="card border border-primary bg-dark p-2 my-1">
        {ImgAsset}
        <h2 className="text-secondary text-truncate" style={{ width: "99%" }}>
          {title}
        </h2>
        <p className="text-light text-truncate" style={{ width: "98%" }}>
          {description}
        </p>
        <button
          className="btn btn-secondary"
          data-bs-toggle="offcanvas"
          data-bs-target={`#${offID}`}
          aria-controls={offID}
        >
          <i className="hn hn-eye-solid me-2"></i>View
        </button>
      </div>
      <Offcanvas
        offID={offID}
        ariaLabelID={`${offID}Label`}
        title={title}
        imgAlt={imgAlt}
        imgSrc={imgSrc}
        year={year}
        description={description}
        stack={stack}
        link={link}
        repo={repo}
      ></Offcanvas>
    </>
  );
}
