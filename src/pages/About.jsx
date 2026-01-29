import {
  name,
  basedin,
  bday,
  contact_socials,
  education,
  hobbies,
} from "../data/contactinfo.json";
import HorizCard from "../components/HorizCard.jsx";
import A_BlockyDown from "../animations/A_BlockyDown.jsx";
import A_BlockyPop from "../animations/A_BlockyPop.jsx";

export default function About() {
  const computeAge = () => {
    const birthDate = new Date(bday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  return (
    <>
      <A_BlockyDown margin="0px">
        <h1 className="pt-3 px-3 pb-1 text-secondary">About</h1>
      </A_BlockyDown>

      <A_BlockyDown>
        <section className="px-4">
          <h2 className="fs-1">
            I'm{" "}
            <span className="text-secondary">
              {name} ({computeAge()})
            </span>
            , from <span className="text-secondary">{basedin}</span>. An
            Aspiring <span className="text-secondary">Web Developer</span> and{" "}
            <span className="text-secondary">Web Designer</span> with a fiery
            passion of creating aesthetic, user-friendly, and functional web
            applications.
          </h2>
        </section>
      </A_BlockyDown>

      <A_BlockyDown>
        <section className="pt-3 px-3 pb-1 text-secondary">
          <h3 className="fs-2 mb-2">
            <i className="hn hn-writing me-2"></i>Educational Background
          </h3>
          {education.map((edu, index) => (
            <A_BlockyPop key={index} delay={index * 0.1}>
              <HorizCard
                key={index}
                imgSrc={edu.imgSrc}
                title={edu.school}
                year={edu.yearGraduated}
                level={edu.level}
                track={edu.track}
                address={edu.address}
              />
            </A_BlockyPop>
          ))}
        </section>
      </A_BlockyDown>

      <A_BlockyDown>
        <section className="pt-3 px-3 pb-1 text-secondary">
          <h3 className="fs-2 mb-2">
            <i className="hn hn-heart-solid me-2"></i>My Hobbies
          </h3>
          {
            <ul className="list-unstyled">
              {hobbies.map((hobby, index) => (
                <A_BlockyPop key={index} delay={index * 0.1}>
                  <li key={index} className="fs-5 text-light">
                    <i className={`hn ${hobby.iconClass} me-2`}></i>
                    {hobby.name}
                  </li>
                </A_BlockyPop>
              ))}
            </ul>
          }
        </section>
      </A_BlockyDown>

      <A_BlockyDown>
        <section className="pt-3 px-3 pb-1 text-secondary">
          <h3 className="fs-2 mb-2">
            <i className="hn hn-at-solid me-2"></i>Social Links and Contact Info
          </h3>
          <div className="fs-5">
            <span className="text-light d-block mb-2">
              Feel free to reach out to me through any of the following
              platforms:
            </span>
            <ul className="list-unstyled d-flex gap-2 flex-md-row flex-column flex-wrap">
              {contact_socials.map((s, index) => (
                <A_BlockyPop key={s.name} delay={index * 0.1}>
                  <li className="mb-1">
                    <a
                      href={s.href}
                      className="btn btn-secondary"
                      target="_blank"
                    >
                      <i className={`hn ${s.iconClass} me-2`}></i>
                      {s.name}
                    </a>
                  </li>
                </A_BlockyPop>
              ))}
            </ul>
          </div>
        </section>
      </A_BlockyDown>
    </>
  );
}
