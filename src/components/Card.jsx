import Offcanvas from "./Offcanvas";
function Card({ title, description, offID, year, imgSrc, imgAlt, stack, link, repo }) {
  return (
    <>
      <div className="card animate__delay-3s animate__bounceIn border border-primary bg-dark p-2 my-1">
        <img
          src={imgSrc}
          alt={imgAlt}
          className="img-fluid mb-3"
        />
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
        year={ year }
        description={ description }
        stack={ stack }
        link={ link }
        repo={ repo }
      >
      </Offcanvas>
    </>
  );
}
export default Card;
