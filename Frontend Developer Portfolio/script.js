// Change this to your actual GitHub username!
const username = "R-I-HARI-RAAJAN";

async function loadProjects() {
    const list = document.getElementById("project-list");

    // Exit if the element is not found to prevent errors
    if (!list) {
        console.error("Error: Element with id 'project-list' not found.");
        return;
    }

    // Display a loading message while we wait for the data
    list.innerHTML = `<li>Loading projects...</li>`;

    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=5`);

        // Check for a successful response from the GitHub API
        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.statusText}`);
        }

        const repos = await response.json();
        
        // Clear the loading message
        list.innerHTML = '';

        if (repos.length === 0) {
            list.innerHTML = `<li>No public repositories found.</li>`;
            return;
        }

        // Loop through the first 5 repositories and create HTML for each one
        repos.forEach(repo => {
            const item = document.createElement("li");
            item.innerHTML = `
                <a href="${repo.html_url}" target="_blank">
                    <span class="repo-name">${repo.name}</span>
                </a>
                <p>${repo.description || 'No description provided.'}</p>
                <div class="repo-meta">
                    <span class="stars">⭐ ${repo.stargazers_count}</span>
                    <span class="updated">🗓️ Last updated: ${new Date(repo.updated_at).toLocaleDateString()}</span>
                </div>
            `;
            list.appendChild(item);
        });

    } catch (error) {
        console.error("Failed to load projects:", error);
        list.innerHTML = `<li>Failed to load projects. Please check your username and network connection.</li>`;
    }
}

// Run the function once the entire page has loaded
document.addEventListener("DOMContentLoaded", loadProjects);