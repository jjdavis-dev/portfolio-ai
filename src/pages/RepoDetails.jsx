import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function RepoDetails() {
  const { repoName } = useParams();
  const username = import.meta.env.VITE_GITHUB_USERNAME;

  const [repo, setRepo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRepo() {
      setError("");

      try {
        const res = await fetch(`https://api.github.com/repos/${username}/${repoName}`);
        if (!res.ok) throw new Error("Repo not found or GitHub API error");

        const data = await res.json();
        setRepo(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadRepo();
  }, [username, repoName]);

  if (error) return <p className="error">Error: {error}</p>;
  if (!repo) return <p>Loading repo details...</p>;

  return (
    <div className="card shadow-lg">
      <h1>{repo.name}</h1>
      <p>{repo.description || "No description."}</p>

      <ul>
        <li>Stars: {repo.stargazers_count}</li>
        <li>Forks: {repo.forks_count}</li>
        <li>Language: {repo.language || "N/A"}</li>
        <li>Updated: {new Date(repo.updated_at).toLocaleString()}</li>
      </ul>

      <a href={repo.html_url} target="_blank" rel="noreferrer">
        Open on GitHub
      </a>
    </div>
  );
}