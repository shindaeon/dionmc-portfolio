export default function HorizCard({
  imgSrc,
  title,
  year,
  level,
  track,
  address,
  children,
}) {
  const moreDescription = children ? children : null;
  return (
    <>
      <div className="card border border-primary bg-dark text-light p-2 mb-1">
        <div className="d-flex flex-sm-row flex-column align-items-center gap-2">
          {imgSrc ? (
            <div className="d-block">
              <img
                src={imgSrc}
                alt={title}
                className="me-0 me-sm-2 mb-2 mb-sm-0"
                width={128}
                height={128}
              />
            </div>
          ) : null}

          <div className="d-block">
            <h3 className="text-secondary mb-2">{title}</h3>
            <ul className="list-unstyled mb-2">
              {level ? <li><strong>{level}</strong></li> : null}
              {track ? <li>{track}</li> : null}
              {year ? <li>{year}</li> : null}
              {address ? <li>{address}</li> : null}
            </ul>
            {moreDescription}
          </div>
        </div>
      </div>
    </>
  );
}
