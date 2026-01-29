import WorkData from "../data/works.json";
import Card from "../components/Card";
import A_BlockyDown from "../animations/A_BlockyDown.jsx";
import A_BlockyPop from "../animations/A_BlockyPop.jsx";

export default function Works() {
  const year = [...new Set(WorkData.map((work) => work.year))].sort(
    (a, b) => b - a,
  );
  return (
    <>
      <A_BlockyDown margin="-10px">
        <h1 className="pt-3 px-3 pb-1 text-secondary">Works</h1>
      </A_BlockyDown>
      {year.map((yr, index) => (
        <div key={yr} className="mb-3 px-4">
          <A_BlockyDown delay={index * 0.1}>
            <h2 className="mb-1">{yr}</h2>
          </A_BlockyDown>
          <div className="row">
            {WorkData.filter((work) => work.year === yr).map((work, index) => (
              <div
                key={index}
                className="col-12 col-sm-6 col-md-4 d-flex px-2 mb-2 flex-column"
              >
                <A_BlockyPop delay={index * 0.3}>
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
                </A_BlockyPop>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
