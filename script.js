// script.js - MovieHub Theme Toggle & Grid Population

const contentData = [
    { id: 1, title: "Dune: Messiah", year: 2026, rating: 9.3, img: "https://picsum.photos/id/1015/300/420", type: "movie" },
    { id: 2, title: "The Batman: Part II", year: 2026, rating: 8.9, img: "https://picsum.photos/id/201/300/420", type: "movie" },
    { id: 3, title: "House of the Dragon S3", year: 2026, rating: 9.2, img: "https://picsum.photos/id/237/300/420", type: "series" },
    { id: 4, title: "Avengers: Doomsday", year: 2026, rating: 9.4, img: "https://picsum.photos/id/133/300/420", type: "movie" },
    { id: 5, title: "The Last of Us Season 2", year: 2025, rating: 9.1, img: "https://picsum.photos/id/180/300/420", type: "series" },
    { id: 6, title: "Squid Game Season 2", year: 2025, rating: 8.7, img: "https://picsum.photos/id/251/300/420", type: "series" },
    { id: 7, title: "Oppenheimer 2", year: 2027, rating: 8.8, img: "https://picsum.photos/id/870/300/420", type: "movie" },
    { id: 8, title: "Stranger Things S5", year: 2025, rating: 9.0, img: "https://picsum.photos/id/866/300/420", type: "series" }
];

function populateGrid(containerId, filterType = null, limit = 8) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    let filtered = contentData;
    if (filterType) {
        filtered = contentData.filter(item => item.type === filterType);
    }

    filtered.slice(0, limit).forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.img}" alt="${item.title}">
            <div class="card-info">
                <div class="card-title">${item.title}</div>
                <div class="card-year">${item.year} • ${item.type.toUpperCase()} • ⭐ ${item.rating}</div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Theme Toggle Function
function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) {
        console.log("Theme button not found!");
        return;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }

    // Toggle on click
    toggleBtn.addEventListener('click', () => {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        
        if (isLight) {
            document.documentElement.removeAttribute('data-theme');
            toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    // Populate grids on home page
    if (document.getElementById('trending-grid')) populateGrid('trending-grid');
    if (document.getElementById('top-movies-grid')) populateGrid('top-movies-grid', 'movie');
    if (document.getElementById('top-series-grid')) populateGrid('top-series-grid', 'series');

    // Populate movies page
    if (document.getElementById('all-movies-grid')) populateGrid('all-movies-grid', 'movie', 12);

    initThemeToggle();

    // Make current page active in navbar
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    console.log("MovieHub initialized successfully!");
});