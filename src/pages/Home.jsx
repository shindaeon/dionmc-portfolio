import { NavLink } from "react-router-dom";
import Card from "../components/Card.jsx";
import worksData from "../data/works.json";
import { openToWork, contact_socials } from "../data/contactinfo.json";
import Pills from "../components/Pills.jsx";
import A_BlockyDown from "../animations/A_BlockyDown.jsx";
import A_BlockyPop from "../animations/A_BlockyPop.jsx";

function Home() {
  // collect all tech objects from works, flatten to single array
  const techSkills = worksData.flatMap((work) =>
    work.stack.map((tech) => ({ name: tech.name, icon: tech.icon })),
  );

  // deduplicate by tech name while preserving first-seen order
  const uniqueMap = new Map();
  techSkills.forEach((t) => {
    if (!uniqueMap.has(t.name)) uniqueMap.set(t.name, t);
  });

  // create a sorted array of unique skills
  const uniqueSkills = Array.from(uniqueMap.values()).sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
  );

  const skillPills = uniqueSkills.map((skill, index) => (
    <A_BlockyPop key={skill.name} delay={index * 0.1}>
      <Pills data={skill.name} iconPng={skill.icon} />
    </A_BlockyPop>
  ));

  const featuredWorks = worksData
    .filter((work) => work.featured)
    .map((work, index) => (
      <div
        key={index}
        className="col-12 col-sm-6 col-md-4 px-2 d-flex flex-column"
      >
        <A_BlockyPop delay={index * 0.15}>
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
    ));

  const contactButton = ({ iconClass, text, href, btnColorClass }) => {
    return (
      <div className="col d-flex flex-column">
        <a
          href={href}
          target="_blank"
          className={`btn ${btnColorClass} mx-2 mb-1`}
          rel="noopener noreferrer"
        >
          <i className={`hn ${iconClass} me-2 mb-2`}></i>
          {text}
        </a>
      </div>
    );
  };

  return (
    <>
      <A_BlockyDown>
        <header className="mb-4 justify-content-center text-center d-flex flex-column align-items-center pt-4">
          <img
            src="https://picsum.photos/200"
            alt="Dion Portrait"
            className="img-fluid mb-4"
            width={200}
            height={200}
          />
          <h1 className="mb-3 text-secondary">Dion Mark N. Corales</h1>
          <p className="lead mb-4">
            Web Developer & Web Designer
            <br />
            based in Nueva Vizcaya, Philippines
          </p>
          <NavLink to="/about">
            <button className="btn btn-secondary btn-lg">
              <i className="hn hn-info-circle-solid me-2"></i>More Info
            </button>
          </NavLink>
        </header>
      </A_BlockyDown>

      {/* Skills */}
      <A_BlockyDown>
        <section className="row p-1 mb-4">
          <h3 className="text-secondary">
            <i className="hn hn-code-block-solid me-2"></i>Skills & Technologies
          </h3>
          <div className="col-12 d-flex flex-wrap gap-1">{skillPills}</div>
        </section>
      </A_BlockyDown>

      {/* Featured Works */}
      <A_BlockyDown>
        <section className="row p-1 mb-4">
          <h3 className="text-secondary">
            <i className="hn hn-grid-solid me-2"></i>Featured Works
          </h3>
          {featuredWorks}
        </section>
      </A_BlockyDown>

      {/* Contact Me */}
      <A_BlockyDown>
        <section className="row p-1 mb-4">
          <h3 className="text-secondary mb-3">
            <i className="hn hn-comments-solid me-2"></i>Get in Touch
          </h3>
          <p className="mb-3">
            I'm {openToWork ? "currently open" : "not currently open"} to new
            opportunities and collaborations. Feel free to reach out to me via
            email or through my social media channels.
          </p>
          <div className="d-flex justify-content-center">
            <A_BlockyPop delay={0.1}>
              {contactButton({
                iconClass: "hn-envelope-solid",
                text: "E-mail",
                href: `mailto:${contact_socials.email}`,
                btnColorClass: "btn-secondary",
              })}
            </A_BlockyPop>
            <A_BlockyPop delay={0.2}>
              {contactButton({
                iconClass: "hn-github",
                text: "GitHub",
                href: contact_socials.github,
                btnColorClass: "btn-primary",
              })}
            </A_BlockyPop>
            <A_BlockyPop delay={0.3}>
              {contactButton({
                iconClass: "hn-linkedin",
                text: "LinkedIn",
                href: contact_socials.linkedin,
                btnColorClass: "btn-light",
              })}
            </A_BlockyPop>
          </div>
        </section>
      </A_BlockyDown>
    </>
  );
}
export default Home;
