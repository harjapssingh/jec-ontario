import { Link } from "react-router-dom";
import ActionLink from "../components/ActionLink";
import ImpactBand from "../components/ImpactBand";
import PageIntro from "../components/PageIntro";

export default function About() {
  return (
    <>
      <PageIntro
        title="A wider path into business and finance"
        summary="JEC Ontario creates opportunities for students to build practical knowledge, explore new interests, and connect learning with life beyond the classroom."
        className="page-intro--about"
      />

      <section className="story-section page-wrap">
        <div className="story-section__title"><h2>Our story</h2></div>
        <div className="story-section__copy">
          <p>Founded in 2024 as JEC Mississauga, JEC Ontario is a student-led organization dedicated to expanding access to business, finance, and economic education. As part of JEC Canada’s national network, we connect students with opportunities to develop practical skills, explore new interests, and engage with the world beyond the classroom.</p>
          <p>We believe financial knowledge, professional networks, and meaningful opportunities should be available to everyone, regardless of background. Through educational programming and student-led initiatives, we work to prepare informed, capable, and forward-thinking leaders.</p>
        </div>
      </section>

      <section id="initiatives" className="initiative-detail-section">
        <div className="page-wrap initiative-detail-section__head">
          <h2>Learn, test ideas, and connect</h2>
          <p>From interactive workshops to case competitions, JEC Ontario brings real-world learning to students across the province.</p>
        </div>
        <div className="page-wrap initiative-detail-list">
          <article><h3>Financial literacy</h3><p>Workshops explore business, finance, and economics and help students apply ideas to everyday life.</p></article>
          <article><h3>Case competitions</h3><p>Students analyze business scenarios, collaborate, and present recommendations.</p></article>
          <article><h3>Industry and community</h3><p>Panels and networking create opportunities to hear from professionals and meet like-minded peers.</p></article>
          <article><h3>Student-led research</h3><p>JEC Press makes current economic topics and financial developments accessible to a wider audience.</p></article>
        </div>
      </section>

      <section className="about-impact-section">
        <div className="page-wrap about-impact-section__intro">
          <div><h2>Our impact</h2><p>JEC Ontario is part of a national network working to advance financial literacy and expand access to opportunity.</p></div>
          <p className="network-note">JEC Canada’s national network includes 1,000+ members and five nationwide initiatives.</p>
        </div>
        <ImpactBand compact />
      </section>

      <section className="about-join page-wrap">
        <h2>Be part of the movement</h2>
        <p>Whether you’re interested in finance, economics, entrepreneurship, or simply exploring something new, there is room to learn, connect, and grow.</p>
        <div className="about-join__links">
          <ActionLink to="/events">Find an event</ActionLink>
          <ActionLink to="/team">Meet the team</ActionLink>
          <Link className="inline-link" to="/contact">Ask about getting involved</Link>
        </div>
      </section>
    </>
  );
}
