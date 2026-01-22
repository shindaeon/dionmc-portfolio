import Offcanvas from "./Offcanvas";
function Card(props) {
  return (
    <>
      <div className="card border border-primary bg-dark p-2 my-1">
        <img
          src="https://picsum.photos/300/150"
          alt="Card Image"
          className="img-fluid mb-3"
        />
        <h2 className="text-secondary text-truncate" style={{ width: "99%" }}>
          {props.title}
        </h2>
        <p className="text-light text-truncate" style={{ width: "98%" }}>
          {props.description}
        </p>
        <button
          className="btn btn-primary"
          data-bs-toggle="offcanvas"
          data-bs-target={`#${props.offID}`}
          aria-controls={props.offID}
        >
          <i className="hn hn-eye-solid me-2"></i>View
        </button>
      </div>
      <Offcanvas
        offID={props.offID}
        ariaLabelID={`${props.offID}Label`}
        title={props.title}
        imgAlt="Offcanvas Image"
        imgSrc="https://picsum.photos/600/300"
        year="2024"
        description={props.description}
        stack={["HTML", "CSS", "JavaScript"]}
        link="https://example.com/app"
        repo="https://github.com/example/repo"
      >
      </Offcanvas>
    </>
  );
}
export default Card;
