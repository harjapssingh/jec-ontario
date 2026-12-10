import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found page-wrap" aria-labelledby="not-found-title">
      <p className="not-found__code">404</p>
      <h1 id="not-found-title">We couldn’t find that page.</h1>
      <p>Try returning to the home page or browse the main sections from the navigation.</p>
      <Link className="button button--blue" to="/">Go to the home page</Link>
    </section>
  );
}
