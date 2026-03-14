import { Link } from "react-router-dom";

export default function RepoCard({ repo }) {
  return (
    <div className="card shadow-lg">
      <h3>
        <Link to={`/projects/${repo.name}`}>{repo.name}</Link>
      </h3>

      <p>{repo.description || "No description provided."}</p>

      <p className="small">
        Stars: {repo.stargazers_count} | Language: {repo.language || "N/A"}
      </p>

      <a href={repo.html_url} target="_blank" rel="noreferrer">
        View on GitHub
      </a>
    </div>
  );
}
