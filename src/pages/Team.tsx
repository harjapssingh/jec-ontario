import PageIntro from "../components/PageIntro";
import { departments, presidents, teamPortraits } from "../content/site";

function MemberGroup({ names, role }: { names: string[]; role: string }) {
  return (
    <div className={`department-row__role ${role === "Director" ? "department-row__role--directors" : ""}`}>
      <h3>{names.length > 1 && role === "Director" ? "Directors" : `${role}${names.length > 1 ? "s" : ""}`}</h3>
      <ul className="team-people-list">
        {names.map((name) => (
          <li className="team-person" key={`${role}-${name}`}>
            <img src={teamPortraits[name]} alt="" width="224" height="224" loading="lazy" decoding="async" />
            <p className="team-person__name">{name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Team() {
  return (
    <>
      <PageIntro
        title="Meet the team"
        summary="Students across Ontario bring JEC’s programs, events, research, and community to life."
        className="page-intro--team"
      />

      <section className="leadership-section" aria-labelledby="leadership-heading">
        <div className="page-wrap">
          <div className="leadership-section__heading">
            <h2 id="leadership-heading">Presidents</h2>
            <p>JEC Ontario’s executive leadership</p>
          </div>
          <div className="leadership-grid">
            {presidents.map((person) => (
              <article className="leader" key={person.name}>
                <div className="leader__portrait">
                  <img src={person.image} alt={`${person.name}, ${person.role}`} width="256" height="256" loading="lazy" decoding="async" />
                </div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="department-section" aria-label="JEC Ontario departments">
        <div className="page-wrap department-list">
          <nav className="department-jump" aria-label="Jump to a department">
            {departments.map((department) => <a key={department.name} href={`#department-${department.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{department.name}</a>)}
          </nav>
          {departments.map((department) => (
            <article className="department-row" id={`department-${department.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} key={department.name}>
              <h2>{department.name}</h2>
              <div className="department-row__people">
                <MemberGroup names={department.directors} role="Director" />
                <MemberGroup names={department.associates} role="Associate" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
