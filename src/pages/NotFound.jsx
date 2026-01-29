import A_BlockyDown from "../animations/A_BlockyDown";
export default function NotFound() {
  return (
    <div className="p-5">
      <A_BlockyDown>
        <h1 className="display-1 text-secondary">{":("}</h1>
        <h1 className="display-1 text-secondary">404</h1>

        <h3 className="display-6 text-secondary">Page Not Found</h3>
        <p className="text-light">
          Oops! Seems like you're off the track. Sadly the page you're
          requesting does not exist or is not available.
        </p>
        <a href="/" className="btn btn-secondary mt-3">
          <i className="hn hn-home-solid me-2"></i>Guide Me Home
        </a>
      </A_BlockyDown>
    </div>
  );
}
