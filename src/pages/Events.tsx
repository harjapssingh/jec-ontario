import PageIntro from "../components/PageIntro";
import { events } from "../content/site";

export default function Events() {
  return (
    <>
      <PageIntro
        title="Learn by doing"
        summary="JEC Ontario events bring business and finance beyond the classroom, with opportunities to learn, compete, and connect."
        className="page-intro--events"
      />

      <section className="events-page-list page-wrap" aria-label="JEC Ontario events">
        <article className="event-story event-story--featured" id={events[0].id}>
          <div className="event-story__title"><p>{events[0].descriptor}</p><h2>{events[0].name}</h2></div>
          <div className="event-story__copy">
            <p>{events[0].description}</p>
          </div>
        </article>
        <article className="event-story event-story--social" id={events[1].id}>
          <div className="event-story__title"><p>{events[1].descriptor}</p><h2>{events[1].name}</h2></div>
          <div className="event-story__copy">
            <p>{events[1].description}</p>
          </div>
        </article>
      </section>
    </>
  );
}
