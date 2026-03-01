import { personalData } from "../data/personalData";

export default function Home() {
  return (
    <div className="card">
      <img
        src={personalData.avatar}
        alt="GitHub Profile"
        className="profileImage"
      />

      <h1>{personalData.name}</h1>
      <p>
        <strong>{personalData.title}</strong>
      </p>
      <p>{personalData.summary}</p>

      <h3>Skills</h3>

      <h4>Frontend</h4>
      <ul>
        {personalData.skills.frontend.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <h4>Backend</h4>
      <ul>
        {personalData.skills.backend.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <h4>Tools</h4>
      <ul>
        {personalData.skills.tools.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <h4>IT Experience</h4>
      <ul>
        {personalData.skills.it.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
