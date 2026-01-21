import { NavLink } from "react-router-dom";
import Card from "../components/Card.jsx";
function Home() {
  const count = 3;
  return (
    <>
      <header className="mb-4 justify-content-center text-center d-flex flex-column align-items-center pt-4">
        <img
          src="https://picsum.photos/200"
          alt="Dion Portrait"
          className="img-fluid mb-4"
          width={200}
        />
        <h1 className="mb-3 text-secondary">Dion Mark N. Corales</h1>
        <p className="lead mb-4">Web Developer & Web Designer<br/>based in Nueva Vizcaya, Philippines</p>
        <NavLink to="/about">
          <button className="btn btn-secondary btn-lg">
            <i className="hn hn-info-circle-solid me-2"></i>More Info
          </button>
        </NavLink>
      </header>

      {/* Featured Works */}
      <section className="row p-1 mb-4">
        <h3 className="text-secondary"><i className="hn hn-grid-solid me-2"></i>Featured Works</h3>
        <Card title="Hello" description="This is a description" offID="offcanvasExample" ariaLabelID="offcanvasExampleLabel" />
      </section>

      {/*  Works */}
      <section className="row p-1 mb-4 pb-4">
        <h3 className="text-secondary"><i className="hn hn-grid-solid me-2"></i>Featured Works</h3>
        <Card title="Hello" description="This is a description" offID="offcanvasExample" ariaLabelID="offcanvasExampleLabel" />
      </section>
    </>
  );
}
export default Home;
