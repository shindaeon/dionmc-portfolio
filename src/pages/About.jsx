import ContactData from "../data/contactinfo.json";
function About() {
  const computeAge = () => {
    const birthDate = new Date(ContactData.bday);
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
            {ContactData.name} ({computeAge()})
          </span>
          , from <span className="text-secondary">{ContactData.basedin}</span>.
          An Aspiring <span className="text-secondary">Web Developer</span> and{" "}
          <span className="text-secondary">Web Designer</span> with a fiery
          passion of creating aesthetic, user-friendly, and functional web
          applications.
        </h2>
      </section>

      <section className="pt-3 px-3 pb-1 text-secondary">
        <h3 className="fs-2 mb-3">Educational Background</h3>


      </section>
    </>
  );
}

export default About;
