import WorkData from "../data/works.json";
import Card from "../components/Card";

export default function Works() {
  const year = [...new Set(WorkData.map((work) => work.year))].sort(
    (a, b) => b - a,
  );
  return (
    <>
      <h1 className="pt-3 px-3 pb-1 text-secondary">Works</h1>
      {year.map((yr) => (
        <div key={yr} className="mb-3 px-4">
          <h2 className="mb-1">{yr}</h2>
          <div className="row">
            {WorkData.filter((work) => work.year === yr).map((work, index) => (
              <div
                key={index}
                className="col-12 col-sm-6 col-md-4 d-flex px-2 mb-2 flex-column"
              >
                <Card
                  title={work.title}
                  description={work.description}
                  offID={work.id}
                  year={work.year}
                  imgSrc={`https://picsum.photos/300/200?random=${work.id}`}
                  imgAlt={work.imgAlt}
                  stack={work.stack}
                  link={work.link}
                  repo={work.repo}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

