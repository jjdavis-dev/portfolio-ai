import { useEffect, useState } from "react";
import RepoCard from "../components/RepoCard";
import { personalData } from "../data/personalData";

export default function Projects() {
  const username = import.meta.env.VITE_GITHUB_USERNAME;

  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRepos() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
        );

        if (!res.ok) {
          throw new Error("GitHub API request failed");
        }

        const data = await res.json();
        const filtered = data.filter((r) => r.fork === false);

        setRepos(filtered);
      } catch (err) {
        setError(err.message);
      }

      setLoading(false);
    }

    loadRepos();
  }, [username]);

  if (loading) return <p>Loading repositories...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div>
      <img
        src={personalData.avatar}
        alt="GitHub Profile"
        className="profileImage"
      />

      <h1 className="mb-4 text-4xl font-bold">Projects</h1>
      <p>
        Live GitHub repos for <strong>{username}</strong>
      </p>

      <div className="grid gap-4">
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
}
