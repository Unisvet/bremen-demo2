import './style.css'

const GITHUB_USERNAME = 'Unisvet';
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`;

const projectsGrid = document.getElementById('projects-grid');

async function fetchProjects() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.status} ${response.statusText}`);
    }
    const repos = await response.json();
    renderProjects(repos);
  } catch (error) {
    console.error("Error fetching projects:", error);
    projectsGrid.innerHTML = `<div class="error-msg">Failed to load projects. Please try again later.</div>`;
  }
}

function getLanguageColor(language) {
  const colors = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Python: '#3572A5',
    Java: '#b07219',
    Vue: '#41b883',
    React: '#61dafb',
    'C++': '#f34b7d',
    C: '#555555',
    Shell: '#89e051',
    Go: '#00ADD8'
  };
  return colors[language] || '#818cf8'; // fallback to accent secondary
}

function createProjectCard(repo) {
  const languageStr = repo.language 
    ? `<div class="project-lang" style="--accent-secondary: ${getLanguageColor(repo.language)}">${repo.language}</div>` 
    : '<div></div>';

  const description = repo.description || 'No description provided.';
  
  // Star icon SVG
  const starIcon = `<svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" fill="currentColor"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"></path></svg>`;
  
  // Fork icon SVG
  const forkIcon = `<svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" fill="currentColor"><path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"></path></svg>`;

  return `
    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="project-card">
      <div class="project-header">
        <h3 class="project-title">${repo.name}</h3>
      </div>
      <p class="project-desc">${description}</p>
      <div class="project-footer">
        ${languageStr}
        <div class="project-stats">
          <div class="stat" title="Stars">${starIcon} ${repo.stargazers_count}</div>
          <div class="stat" title="Forks">${forkIcon} ${repo.forks_count}</div>
        </div>
      </div>
    </a>
  `;
}

function renderProjects(repos) {
  if (repos.length === 0) {
    projectsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center;">No public repositories found.</p>`;
    return;
  }

  // Filter out forks if you only want original projects (optional)
  // const originalRepos = repos.filter(repo => !repo.fork);
  
  const cardsHtml = repos.map(createProjectCard).join('');
  projectsGrid.innerHTML = cardsHtml;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  fetchProjects();
});
