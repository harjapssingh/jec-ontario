import { Link } from "react-router-dom";
import ActionLink from "../components/ActionLink";
import { events, initiatives } from "../content/site";

export default function Home() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__image" role="img" aria-label="Toronto skyline with the CN Tower" />
        <div className="home-hero__content page-wrap">
          <div className="home-hero__copy">
            <h1 id="home-title"><span className="home-hero__title-jec">JEC</span> <span className="home-hero__ontario">Ontario</span></h1>
            <p className="home-hero__tagline">Equal opportunity through financial literacy. 💙</p>
            <div className="home-hero__actions">
              <Link to="/about#initiatives" className="button button--blue">Explore initiatives</Link>
              <Link to="/events" className="text-link text-link--light">See our events</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="opportunity-section" id="opportunities">
        <div className="page-wrap opportunity-section__head">
          <h2>Business beyond the classroom</h2>
          <p>JEC Ontario connects students with practical ways to learn, take on challenges, and meet a community of emerging leaders.</p>
        </div>
        <div className="page-wrap opportunity-list">
          {initiatives.map((item) => (
            <article className="opportunity-row" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <ActionLink to={item.to}>{item.action}</ActionLink>
            </article>
          ))}
        </div>
      </section>

      <section className="home-impact-section">
        <div className="page-wrap home-impact-section__inner">
          <p>JEC Ontario is expanding access to business, finance, and economic education across the province.</p>
          <ActionLink to="/about">Learn about our work</ActionLink>
        </div>
      </section>

      <section className="home-events-section page-wrap">
        <div className="section-heading-row">
          <h2>Learn by doing</h2>
          <ActionLink to="/events">View all events</ActionLink>
        </div>
        <div className="home-event-feature">
          <div className="home-event-feature__lead">
            <p className="home-event-feature__descriptor">{events[0].descriptor}</p>
            <h3>{events[0].name}</h3>
            <p>{events[0].description}</p>
            <ActionLink to="/events#casecon">About CaseCon</ActionLink>
          </div>
          <div className="home-event-feature__aside">
            <span className="home-event-feature__rule" aria-hidden="true" />
            <div>
              <p className="home-event-feature__descriptor">A JEC Ontario gathering</p>
              <h3>{events[1].name}</h3>
              <p>{events[1].description}</p>
              <ActionLink to="/events#exec-social">About Exec Social</ActionLink>
            </div>
          </div>
        </div>
      </section>

      <section className="home-press-section">
        <div className="page-wrap home-press-section__inner">
          <div className="home-press-section__title">
            <h2>JEC <span>Press</span></h2>
          </div>
          <div className="home-press-section__copy">
            <p>Student-led research and writing on current events, economic developments, financial trends, and global issues.</p>
            <ActionLink to="/press">Discover JEC Press</ActionLink>
          </div>
        </div>
      </section>

      <section className="home-closing page-wrap">
        <h2>Find your place in the conversation.</h2>
        <p>Explore an initiative, attend an event, or meet the students building JEC Ontario.</p>
        <div className="home-closing__actions">
          <Link to="/contact" className="button button--blue">Get involved</Link>
          <Link to="/team" className="text-link">Meet the team</Link>
        </div>
      </section>
    </>
  );
}
