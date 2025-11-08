import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [username, setUsername] = useState("");
  const [token, setToken] = useState("");
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [repoName, setRepoName] = useState("");
  const [repoDescription, setRepoDescription] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [starsKey, setStarsKey] = useState(0); // Added to re-render stars occasionally

  // Refresh stars periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setStarsKey(key => key + 1);
    }, 30000); // Every 30 seconds
    return () => clearInterval(interval);
  }, []);

  // Dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!username) return setError("Please enter a GitHub username.");
    setLoading(true);
    setError(null);
    setProfile(null);
    setRepos([]);

    try {
      const headers = token ? { Authorization: `token ${token}` } : {};
      const userRes = await fetch(`https://api.github.com/users/${username}`, { headers });
      if (!userRes.ok) throw new Error("User not found");
      const userData = await userRes.json();
      setProfile(userData);

      const repoRes = await fetch(`https://api.github.com/users/${username}/repos`, { headers });
      const repoData = await repoRes.json();
      setRepos(repoData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

 
  const handleCreateRepo = async (e) => {
  e.preventDefault();

  if (!token) return setError("⚠️ Please enter your GitHub Personal Access Token.");
  if (!repoName) return setError("⚠️ Repository name cannot be empty.");

  try {
    setLoading(true);
    setError(null);

    console.log("Sending request to create repo:", repoName);

    const res = await fetch("https://api.github.com/user/repos", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token.trim()}`,
        "Accept": "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: repoName.trim(),
        description: repoDescription.trim(),
        private: false,
      }),
    });

    const data = await res.json();
    console.log("Response:", data);

    if (!res.ok) {
      throw new Error(data.message || "Failed to create repository.");
    }

    alert(`✅ Repository created successfully: ${data.html_url}`);
    setRepoName("");
    setRepoDescription("");
  } catch (err) {
    setError(`❌ ${err.message}`);
  } finally {
    setLoading(false);
  }
};



  // Function to create stars for the galaxy background
  const createStars = (count) => {
    return Array.from({ length: count }, (_, i) => {
      const size = Math.random() * 2 + 1;
      return {
        id: i,
        size: size,
        style: {
          width: `${size}px`,
          height: `${size}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 2}s`,
        },
      };
    });
  };

  return (
    <div className="relative">
      <div className="galaxy-background" key={starsKey}>
        <div className="star-layer star-layer-1">
          {createStars(50).map(star => (
            <div key={`star1-${star.id}`} className="star" style={star.style} />
          ))}
        </div>
        <div className="star-layer star-layer-2">
          {createStars(50).map(star => (
            <div key={`star2-${star.id}`} className="star" style={star.style} />
          ))}
        </div>
        <div className="star-layer star-layer-3">
          {createStars(50).map(star => (
            <div key={`star3-${star.id}`} className="star" style={star.style} />
          ))}
        </div>
      </div>
      
      <div className="content-wrapper">
        <div className="flex flex-col min-h-screen">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="fixed top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 dark:bg-gray-800/50 dark:hover:bg-gray-800/70 backdrop-blur-sm transition-all duration-300 z-50 text-xl"
          >
            {darkMode ? "🌞" : "🌙"}
          </button>

          <div className="flex-grow flex items-center justify-center py-8">
            <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 backdrop-blur-md bg-white/10 dark:bg-gray-900/30 rounded-lg shadow-xl border border-gray-200/20">
              <header className="text-center mb-8">
                <h1 className="text-4xl font-bold text-white mb-4 mt-8">
                  🐙 GitHub Analyzer
                </h1>
                <p className="text-lg text-gray-200">
                  Analyze profiles, explore repos, and create your own instantly.
                </p>
              </header>

              <form onSubmit={handleSearch} className="space-y-4 mb-8">
                <div>
                  <input
                    type="text"
                    placeholder="GitHub Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="GitHub Personal Access Token (optional)"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600/80 hover:bg-blue-700/80 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 backdrop-blur-sm"
                  disabled={loading}
                >
                  {loading ? "⏳ Searching..." : "🔍 Search"}
                </button>
              </form>

              {error && (
                <div className="bg-red-500/20 border-l-4 border-red-500 text-red-200 p-4 mb-8 rounded backdrop-blur-sm">
                  ❌ {error}
                </div>
              )}

              {profile && (
                <section className="backdrop-blur-sm bg-white/5 rounded-lg p-6 mb-8 border border-gray-200/10">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <img
                      src={profile.avatar_url}
                      alt="Profile"
                      className="w-32 h-32 rounded-full ring-2 ring-blue-500/50"
                    />
                    <div className="text-center sm:text-left">
                      <h2 className="text-2xl font-bold text-white">
                        {profile.name || profile.login}
                      </h2>
                      <p className="text-gray-300 mb-2">@{profile.login}</p>
                      {profile.bio && (
                        <p className="text-gray-200 mb-4">{profile.bio}</p>
                      )}
                      <a
                        href={profile.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        View on GitHub →
                      </a>
                    </div>
                  </div>
                </section>
              )}

              {repos.length > 0 && (
                <section className="backdrop-blur-sm bg-white/5 rounded-lg p-6 mb-8 border border-gray-200/10">
                  <h3 className="text-xl font-semibold text-white mb-4">
                    Repositories ({repos.length})
                  </h3>
                  <div className="grid gap-4">
                    {repos.slice(0, 10).map((repo) => (
                      <div
                        key={repo.id}
                        className="border border-gray-200/10 rounded-lg p-4 hover:bg-white/5 transition-all duration-300"
                      >
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-lg font-medium text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          {repo.name}
                        </a>
                        {repo.description && (
                          <p className="text-gray-300 mt-2">{repo.description}</p>
                        )}
                        <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">
                          <span>⭐ {repo.stargazers_count}</span>
                          <span>🍴 {repo.forks_count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section className="backdrop-blur-sm bg-white/5 rounded-lg p-6 mb-8 border border-gray-200/10">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Create a New Repository
                </h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Repository name"
                    value={repoName}
                    onChange={(e) => setRepoName(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                  />
                  <textarea
                    placeholder="Repository description"
                    value={repoDescription}
                    onChange={(e) => setRepoDescription(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300/20 bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300 min-h-[100px]"
                  ></textarea>
                  <button
                    onClick={handleCreateRepo}
                    disabled={loading}
                    className="w-full bg-green-600/80 hover:bg-green-700/80 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 backdrop-blur-sm"
                  >
                    {loading ? "⏳ Creating..." : "Create Repository"}
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
