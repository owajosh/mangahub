// main.js: Enhanced manga reader front-end logic
const API_BASE = '/api'; // Replace with your actual API endpoints

// Enhanced mock data with proper manga/manhwa categorization
const MOCK_SERIES = [
  // 5 Manga
  { 
    id: 1, 
    title: "One Piece", 
    author: "Eiichiro Oda", 
    cover: "assets/image/one-piece.jpg", 
    latest: "Ch. 1159",
    genre: "Action",
    type: "manga",
    status: "ongoing",
    description: "Follow Monkey D. Luffy's epic journey to become the Pirate King"
  },
  { 
    id: 2, 
    title: "Demon Slayer", 
    author: "Koyoharu Gotouge", 
    cover: "assets/image/demon-slayer.jpg", 
    latest: "Ch. 205",
    genre: "Action",
    type: "manga",
    status: "completed",
    description: "Tanjiro's quest to save his demon sister Nezuko"
  },
  { 
    id: 3, 
    title: "My Hero Academia", 
    author: "Kohei Horikoshi", 
    cover: "assets/image/mha.jpg", 
    latest: "Ch. 430",
    genre: "Action",
    type: "manga", 
    status: "ongoing",
    description: "In a world of heroes, Deku strives to become the greatest"
  },
  { 
    id: 4, 
    title: "Attack on Titan", 
    author: "Hajime Isayama", 
    cover: "assets/image/aot.jpg", 
    latest: "Ch. 139",
    genre: "Action",
    type: "manga",
    status: "completed", 
    description: "Humanity's fight for survival against the Titans"
  },
  { 
    id: 5, 
    title: "Death Note", 
    author: "Tsugumi Ohba", 
    cover: "assets/image/death-note.jpg", 
    latest: "Ch. 108",
    genre: "Psychological",
    type: "manga",
    status: "completed",
    description: "Light Yagami's twisted game with a death god's notebook"
  },

  // 5 Manhwa
  { 
    id: 6, 
    title: "Solo Leveling", 
    author: "Jang Sung-Lak", 
    cover: "assets/image/solo-leveling.jpg", 
    latest: "Ch. 202",
    genre: "Action",
    type: "manhwa",
    status: "completed",
    description: "Sung Jin-Woo rises from the weakest hunter to the strongest"
  },
  { 
    id: 7, 
    title: "Tower of God", 
    author: "SIU", 
    cover: "assets/image/tower-of-god.jpg", 
    latest: "Ch. 649",
    genre: "Adventure",
    type: "manhwa",
    status: "ongoing",
    description: "Bam climbs the mysterious Tower to find his friend Rachel"
  },
  { 
    id: 8, 
    title: "The Beginning After The End", 
    author: "TurtleMe", 
    cover: "assets/image/tbate.jpg", 
    latest: "Ch. 225",
    genre: "Fantasy",
    type: "manhwa",
    status: "ongoing",
    description: "A king reborn in a magical world seeks to protect his new life"
  },
  { 
    id: 9, 
    title: "Omniscient Reader's Viewpoint", 
    author: "Sing Shong", 
    cover: "assets/image/orv.jpg", 
    latest: "Ch. 275",
    genre: "Fantasy",
    type: "manhwa", 
    status: "ongoing",
    description: "Kim Dokja finds himself inside his favorite web novel"
  },
  { 
    id: 10, 
    title: "The God of High School", 
    author: "Yongje Park", 
    cover: "assets/image/goh.jpg", 
    latest: "Ch. 569",
    genre: "Action",
    type: "manhwa",
    status: "completed",
    description: "High schoolers compete in a martial arts tournament with hidden powers"
  },

  // 2 Additional Action Series
  { 
    id: 11, 
    title: "Jujutsu Kaisen", 
    author: "Gege Akutami", 
    cover: "assets/image/jjk.jpg", 
    latest: "Ch. 271",
    genre: "Action",
    type: "manga",
    status: "ongoing", 
    description: "Yuji Itadori battles cursed spirits in modern Japan"
  },
  { 
    id: 12, 
    title: "Chainsaw Man", 
    author: "Tatsuki Fujimoto", 
    cover: "assets/image/chainsaw-man.jpg", 
    latest: "Ch. 182",
    genre: "Action",
    type: "manga",
    status: "ongoing",
    description: "Denji becomes a devil hunter with chainsaw powers"
  }
];

// Enhanced fetch function with better filtering and pagination
async function fetchSeries(page = 1, q = '', genre = '', type = '', status = '') {
  try {
    // In production, replace with actual API call:
    // const response = await fetch(`${API_BASE}/list_series.php?page=${page}&q=${q}&genre=${genre}&type=${type}&status=${status}`);
    // const data = await response.json();
    // return data;

    // Enhanced mock data filtering
    let filteredData = MOCK_SERIES;

    if (q) {
      const query = q.toLowerCase();
      filteredData = filteredData.filter(s => 
        s.title.toLowerCase().includes(query) || 
        s.author.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query)
      );
    }

    if (genre && genre !== 'all') {
      filteredData = filteredData.filter(s => s.genre.toLowerCase() === genre.toLowerCase());
    }

    if (type && type !== 'all') {
      filteredData = filteredData.filter(s => s.type.toLowerCase() === type.toLowerCase());
    }

    if (status && status !== 'all') {
      filteredData = filteredData.filter(s => s.status.toLowerCase() === status.toLowerCase());
    }

    // Pagination
    const perPage = 12;
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    return {
      total: filteredData.length,
      per_page: perPage,
      current_page: page,
      total_pages: Math.ceil(filteredData.length / perPage),
      data: paginatedData
    };

  } catch (error) {
    console.error('Error fetching series:', error);
    return { total: 0, per_page: 12, current_page: 1, total_pages: 0, data: [] };
  }
}

// Enhanced series rendering with better UI
function renderSeries(seriesList, containerId = 'seriesGrid') {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  grid.innerHTML = '';

  if (seriesList.length === 0) {
    grid.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">No series found matching your criteria.</p></div>';
    return;
  }

  seriesList.forEach(series => {
    const col = document.createElement('div');
    col.className = 'col-6 col-md-4 col-lg-3 mb-4';
    
    const statusBadge = series.status === 'completed' ? 
      '<span class="badge bg-success position-absolute top-0 end-0 m-2">Complete</span>' : 
      '<span class="badge bg-primary position-absolute top-0 end-0 m-2">Ongoing</span>';

    const typeBadge = series.type === 'manga' ? 
      '<span class="badge bg-info position-absolute top-0 start-0 m-2">Manga</span>' :
      '<span class="badge bg-warning position-absolute top-0 start-0 m-2">Manhwa</span>';

    col.innerHTML = `
      <div class="card shadow-sm h-100 hover-card">
        <div class="position-relative">
          <a href="series.html?id=${series.id}" class="text-decoration-none">
            <img loading="lazy" src="${series.cover}" class="card-img-top card-cover" alt="${series.title}" 
                 onerror="this.src='assets/covers/placeholder.jpg'">
            ${statusBadge}
            ${typeBadge}
          </a>
        </div>
        <div class="card-body p-3 d-flex flex-column">
          <a href="series.html?id=${series.id}" class="text-decoration-none text-dark">
            <h6 class="card-title mb-2 text-truncate" title="${series.title}">${series.title}</h6>
            <p class="small text-muted mb-1">By ${series.author}</p>
            <p class="small text-primary mb-2">${series.latest || 'New Release'}</p>
            <p class="small text-secondary mb-0 flex-grow-1" style="font-size: 0.8rem;">
              ${series.description.length > 100 ? series.description.substring(0, 100) + '...' : series.description}
            </p>
          </a>
          <div class="mt-2 d-flex justify-content-between align-items-center">
            <span class="badge bg-light text-dark">${series.genre}</span>
            <button class="btn btn-sm btn-outline-primary" onclick="addToFavorites(${series.id})">
              <i class="fas fa-heart"></i>
            </button>
          </div>
        </div>
      </div>`;
    grid.appendChild(col);
  });
}

// Enhanced pagination
function renderPagination(currentPage, totalPages, onPageChange) {
  const paginationContainer = document.getElementById('pagination');
  if (!paginationContainer || totalPages <= 1) {
    if (paginationContainer) paginationContainer.innerHTML = '';
    return;
  }

  let paginationHTML = '<nav aria-label="Series pagination"><ul class="pagination justify-content-center">';
  
  // Previous button
  paginationHTML += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
    <a class="page-link" href="#" onclick="changePage(${currentPage - 1})" aria-label="Previous">
      <span aria-hidden="true">&laquo;</span>
    </a>
  </li>`;

  // Page numbers
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, startPage + 4);

  for (let i = startPage; i <= endPage; i++) {
    paginationHTML += `<li class="page-item ${i === currentPage ? 'active' : ''}">
      <a class="page-link" href="#" onclick="changePage(${i})">${i}</a>
    </li>`;
  }

  // Next button
  paginationHTML += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
    <a class="page-link" href="#" onclick="changePage(${currentPage + 1})" aria-label="Next">
      <span aria-hidden="true">&raquo;</span>
    </a>
  </li>`;

  paginationHTML += '</ul></nav>';
  paginationContainer.innerHTML = paginationHTML;
}

// Search and filter functionality
let currentPage = 1;
let currentFilters = { q: '', genre: '', type: '', status: '' };

async function applyFilters() {
  const searchInput = document.getElementById('searchInput');
  const genreSelect = document.getElementById('genreFilter');
  const typeSelect = document.getElementById('typeFilter'); 
  const statusSelect = document.getElementById('statusFilter');

  currentFilters = {
    q: searchInput ? searchInput.value.trim() : '',
    genre: genreSelect ? genreSelect.value : '',
    type: typeSelect ? typeSelect.value : '',
    status: statusSelect ? statusSelect.value : ''
  };

  currentPage = 1; // Reset to first page when filtering
  await loadSeriesWithFilters();
}

async function loadSeriesWithFilters() {
  try {
    document.getElementById('loadingSpinner')?.classList.remove('d-none');
    
    const response = await fetchSeries(
      currentPage, 
      currentFilters.q, 
      currentFilters.genre,
      currentFilters.type,
      currentFilters.status
    );
    
    renderSeries(response.data);
    renderPagination(response.current_page, response.total_pages);
    
    // Update results count
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
      resultsCount.textContent = `Showing ${response.data.length} of ${response.total} results`;
    }
    
  } catch (error) {
    console.error('Error loading series:', error);
  } finally {
    document.getElementById('loadingSpinner')?.classList.add('d-none');
  }
}

async function changePage(page) {
  if (page < 1) return;
  currentPage = page;
  await loadSeriesWithFilters();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Enhanced home loading
async function loadHome() {
  // Initialize filters if they exist
  const searchInput = document.getElementById('searchInput');
  const genreSelect = document.getElementById('genreFilter');
  const typeSelect = document.getElementById('typeFilter');
  const statusSelect = document.getElementById('statusFilter');

  if (searchInput) {
    searchInput.addEventListener('input', debounce(applyFilters, 500));
  }
  
  if (genreSelect) {
    genreSelect.addEventListener('change', applyFilters);
  }
  
  if (typeSelect) {
    typeSelect.addEventListener('change', applyFilters);
  }
  
  if (statusSelect) {
    statusSelect.addEventListener('change', applyFilters);
  }

  await loadSeriesWithFilters();
}

// Utility functions
function getQuery(name) {
  return new URLSearchParams(location.search).get(name);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Favorites functionality
function addToFavorites(seriesId) {
  // In production, this would make an API call
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  if (!favorites.includes(seriesId)) {
    favorites.push(seriesId);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    showToast('Added to favorites!', 'success');
  } else {
    showToast('Already in favorites!', 'info');
  }
}

function showToast(message, type = 'info') {
  // Create a simple toast notification
  const toast = document.createElement('div');
  toast.className = `alert alert-${type} position-fixed top-0 end-0 m-3`;
  toast.style.zIndex = '9999';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

/* Enhanced Reader functions */
async function loadReader() {
  const chapterId = getQuery('chapter');
  const seriesId = getQuery('series');
  
  if (!chapterId) {
    document.getElementById('readerError')?.classList.remove('d-none');
    return;
  }

  try {
    // In production, replace with actual API call:
    // const response = await fetch(`${API_BASE}/get_chapter_images.php?chapter=${chapterId}&series=${seriesId}`);
    // const data = await response.json();
    
    // Enhanced mock images with better variety
    const mockImages = [
      'assets/covers/reader-page-1.jpg',
      'assets/covers/reader-page-2.jpg', 
      'assets/covers/reader-page-3.jpg',
      'assets/covers/reader-page-4.jpg',
      'assets/covers/reader-page-5.jpg'
    ];

    const pagesContainer = document.getElementById('pages');
    const loadingSpinner = document.getElementById('readerLoading');
    
    if (loadingSpinner) loadingSpinner.classList.add('d-none');
    if (!pagesContainer) return;

    pagesContainer.innerHTML = '';
    
    // Add progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'progress mb-3';
    progressBar.innerHTML = '<div class="progress-bar" role="progressbar" style="width: 0%"></div>';
    pagesContainer.appendChild(progressBar);

    mockImages.forEach((src, index) => {
      const pageContainer = document.createElement('div');
      pageContainer.className = 'page-container mb-3 text-center';
      
      const pageNumber = document.createElement('div');
      pageNumber.className = 'page-number text-muted mb-2';
      pageNumber.textContent = `Page ${index + 1} of ${mockImages.length}`;
      
      const img = document.createElement('img');
      img.src = src;
      img.loading = 'lazy';
      img.className = 'page-img img-fluid';
      img.alt = `Page ${index + 1}`;
      img.onerror = () => {
        img.src = 'assets/covers/page-error.jpg';
      };
      
      // Update progress as images load
      img.onload = () => {
        updateReadingProgress();
      };

      pageContainer.appendChild(pageNumber);
      pageContainer.appendChild(img);
      pagesContainer.appendChild(pageContainer);
    });

    setupReaderControls();
    setupKeyboardNavigation();
    
  } catch (error) {
    console.error('Error loading reader:', error);
    document.getElementById('readerError')?.classList.remove('d-none');
  }
}

function updateReadingProgress() {
  const pages = document.querySelectorAll('.page-img');
  const progressBar = document.querySelector('.progress-bar');
  
  if (!progressBar) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pageIndex = Array.from(pages).indexOf(entry.target);
        const progress = ((pageIndex + 1) / pages.length) * 100;
        progressBar.style.width = `${progress}%`;
      }
    });
  }, { threshold: 0.5 });

  pages.forEach(page => observer.observe(page));
}

function setupReaderControls() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const chapterSelect = document.getElementById('chapterSelect');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      // Navigate to previous chapter
      window.history.back();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      // Navigate to next chapter or scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (chapterSelect) {
    chapterSelect.addEventListener('change', (e) => {
      const newChapter = e.target.value;
      if (newChapter) {
        const seriesId = getQuery('series');
        window.location.href = `reader.html?series=${seriesId}&chapter=${newChapter}`;
      }
    });
  }
}

function setupKeyboardNavigation() {
  document.addEventListener('keydown', (e) => {
    switch(e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        document.getElementById('prevBtn')?.click();
        break;
      case 'ArrowRight':
        e.preventDefault();
        document.getElementById('nextBtn')?.click();
        break;
      case 'ArrowUp':
        e.preventDefault();
        window.scrollBy(0, -200);
        break;
      case 'ArrowDown':
        e.preventDefault();
        window.scrollBy(0, 200);
        break;
      case 'Home':
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'End':
        e.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        break;
    }
  });
}

/* Initialize based on current page */
document.addEventListener('DOMContentLoaded', () => {
  // Check which page we're on and initialize accordingly
  if (document.getElementById('seriesGrid')) {
    loadHome();
  } else if (document.getElementById('pages')) {
    loadReader();
  }

  // Add global error handling
  window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
  });

  // Add loading states
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', () => {
      img.classList.add('loaded');
    });
  });
});