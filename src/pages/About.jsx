import {name, basedin, bday, contact_socials, education, hobbies } from "../data/contactinfo.json";
import HorizCard from "../components/horizCard.jsx";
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
      <h1 className="pt-3 px-3 pb-1 text-secondary">About</h1>
      <section className="px-4">
        <h2 className="fs-1">
          I'm{" "}
          <span className="text-secondary">
            {name} ({computeAge()})
          </span>
          , from <span className="text-secondary">{basedin}</span>.
          An Aspiring <span className="text-secondary">Web Developer</span> and{" "}
          <span className="text-secondary">Web Designer</span> with a fiery
          passion of creating aesthetic, user-friendly, and functional web
          applications.
        </h2>
      </section>

      <section className="pt-3 px-3 pb-1 text-secondary">
        <h3 className="fs-2 mb-2">Educational Background</h3>
        {education.map((edu, index) => (
          <HorizCard
            key={index}
            imgSrc={edu.imgSrc}
            title={edu.school}
            year={edu.yearGraduated}
            level={edu.level}
            track={edu.track}
            address={edu.address}
          />
        ))}
      </section>

      <section className="pt-3 px-3 pb-1 text-secondary">
        <h3 className="fs-2 mb-2">My Hobbies</h3>
        {
          <ul className="list-unstyled">
            {hobbies.map((hobby, index) => (
              <li key={index} className="fs-5 text-light">
                <i className={`hn ${hobby.iconClass} me-2`}></i>
                {hobby.name}
              </li>
            ))}
          </ul>
        }
      </section>

      <section className="pt-3 px-3 pb-1 text-secondary">
        <h3 className="fs-2 mb-2">Social Links and Contact Info</h3>
        <ul className="list-unstyled fs-5 text-light">
          <li className="mb-2">
            <i className="hn hn-envelope-solid me-2"></i>
            <a href={`mailto:${contact_socials.email}`} className="text-light">E-mail</a>
          </li>
          <li className="mb-2">
            <i className="hn hn-github me-2"></i>
            <a href={`${contact_socials.github}`} className="text-light">Github</a>
          </li>
          <li className="mb-2">
            <i className="hn hn-linkedin me-2"></i>
            <a href={`${contact_socials.linkedin}`} className="text-light">LinkedIn</a>
          </li>
          <li className="mb-2">
            <i className="hn hn-facebook-round me-2"></i>
            <a href={`${contact_socials.facebook}`} className="text-light">Facebook</a>
          </li>
          <li className="mb-2">
            <i className="hn hn-instagram me-2"></i>
            <a href={`${contact_socials.instagram}`} className="text-light">Instagram</a>
          </li>
          <li className="mb-2">
            <i className="hn hn-twitter me-2"></i>
            <a href={`${contact_socials.twitter}`} className="text-light">Twitter/X</a>
          </li>
        </ul>
      </section>
    </>
  );
}
