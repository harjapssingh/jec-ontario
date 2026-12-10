import ActionLink from "../components/ActionLink";
import PageIntro from "../components/PageIntro";
import { pressTopics } from "../content/site";

export default function Press() {
  return (
    <>
      <PageIntro
        title={<><span className="page-intro__initial">J</span>EC <em>Press</em></>}
        summary="A student-led research and writing publication exploring the forces shaping today’s economy."
        className="page-intro--press"
      />

      <section className="press-story page-wrap">
        <div className="press-story__title"><h2>Making complex topics clear</h2></div>
        <div className="press-story__copy">
          <p>JEC Press explores current events, economic developments, financial trends, and global issues. Through independent research, analysis, and opinion pieces, its writers make complex topics accessible to a wider audience.</p>
          <p>The reference materials introduce JEC Press but do not include an article archive or article links.</p>
        </div>
      </section>

      <section className="press-topics-section">
        <div className="page-wrap">
          <h2>Topics we explore</h2>
          <ul className="press-topics">
            {pressTopics.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </div>
      </section>

      <section className="press-team page-wrap">
        <h2>Written by students</h2>
        <p>JEC Press is part of JEC Ontario’s student-led work in business, finance, and economics.</p>
        <ActionLink to="/team">Meet the writing team</ActionLink>
      </section>
    </>
  );
}
