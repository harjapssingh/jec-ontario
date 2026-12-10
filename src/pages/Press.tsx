import ActionLink from "../components/ActionLink";
import PageIntro from "../components/PageIntro";
import SocialIcon from "../components/SocialIcon";
import { pressArticles, pressTopics } from "../content/site";

export default function Press() {
  return (
    <>
      <PageIntro
        title="JEC Press"
        summary="A student-led research and writing publication exploring the forces shaping today’s economy."
        className="page-intro--press"
      >
        <div className="press-platform-links" role="group" aria-label="Follow and read JEC Press">
          <a className="social-button" href="https://www.instagram.com/jec_press/" target="_blank" rel="noopener noreferrer"><SocialIcon name="instagram" />JEC Press on Instagram<span className="visually-hidden"> (opens in a new tab)</span></a>
          <a className="social-button" href="https://medium.com/@jecmississauga" target="_blank" rel="noopener noreferrer"><SocialIcon name="medium" />Read JEC Press on Medium<span className="visually-hidden"> (opens in a new tab)</span></a>
        </div>
      </PageIntro>

      <section className="press-story page-wrap">
        <div className="press-story__title"><h2>Making complex topics clear</h2></div>
        <div className="press-story__copy">
          <p>JEC Press explores current events, economic developments, financial trends, and global issues. Through independent research, analysis, and opinion pieces, its writers make complex topics accessible to a wider audience.</p>
          <ActionLink to="/team#department-writing">Meet the writing team</ActionLink>
        </div>
      </section>

      <section className="press-articles-section" aria-labelledby="press-articles-heading">
        <div className="page-wrap">
          <h2 id="press-articles-heading">Published articles</h2>
          <div className="press-articles">
            {pressArticles.map((article) => (
              <article className="press-article-card" key={article.url}>
                <a className="press-article-card__link" href={article.url} target="_blank" rel="noopener noreferrer">
                  <div className="press-article-card__surface">
                    <p className="press-article-card__date">{article.published}</p>
                    <h3>{article.title}</h3>
                    <p className="press-article-card__author">By {article.author}</p>
                    <span className="press-article-card__action">Read on Medium
                      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                    </span>
                  </div>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="press-topics-section">
        <div className="page-wrap">
          <h2>Topics we explore</h2>
          <ul className="press-topics">
            {pressTopics.map((topic) => (
              <li key={topic}>
                {topic.split(" ").map((word, index) => (
                  <span key={index}>
                    {index === 1
                      ? word.charAt(0).toUpperCase() + word.slice(1)
                      : word}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
}
