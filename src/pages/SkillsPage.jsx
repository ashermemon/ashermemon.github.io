import Media from "../components/Media";
import { skillGroups } from "../data/skills";

function SkillCard({ skill }) {
  const header = (
    <div className="skill-card-top">
      <span className="skill-name">{skill.name}</span>
    </div>
  );

  if (!skill.image) {
    return (
      <div className="skill-card">
        {header}
        <p className="skill-desc">{skill.description}</p>
      </div>
    );
  }

  return (
    <div className="skill-card skill-card--media">
      <Media src={skill.image} alt={skill.name} />
      <div className="skill-card-body">
        {header}
        <p className="skill-desc">{skill.description}</p>
      </div>
    </div>
  );
}

export default function SkillsPage() {
  return skillGroups.map((group) => (
    <div className="skill-group" id={group.id} key={group.id}>
      <div className="skill-group-head">
        <span
          className="nav-dot"
          style={{ background: `var(--accent-${group.color})` }}
        />
        <h3>{group.title}</h3>
      </div>
      <div className="skill-grid">
        {group.skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  ));
}
