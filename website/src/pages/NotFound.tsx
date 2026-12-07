import { Link } from '../router';

export default function NotFound() {
  return (
    <section className="wrap notfound">
      <p className="chip">404</p>
      <h1 style={{ marginTop: 20 }}>This page doesn’t exist.</h1>
      <p className="lede" style={{ marginTop: 20 }}>
        The link may be old or mistyped.
      </p>
      <div className="btns" style={{ marginTop: 32 }}>
        <Link className="btn btn-primary" to="/">
          Go to the homepage
        </Link>
        <Link className="btn btn-soft" to="/contact/">
          Contact us
        </Link>
      </div>
    </section>
  );
}
