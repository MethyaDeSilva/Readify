// Book Explorer Page JavaScript

let currentBooks = [...booksData];

document.addEventListener('DOMContentLoaded', function() {
    displayBooks(currentBooks);
    setupSearch();
    setupFilter();
    setupModal();
});

// Display books in grid
function displayBooks(books) {
    const booksGrid = document.getElementById('booksGrid');
    const noResults = document.getElementById('noResults');
    
    booksGrid.innerHTML = '';
    
    if (books.length === 0) {
        noResults.classList.add('show');
        booksGrid.style.display = 'none';
        return;
    }
    
    noResults.classList.remove('show');
    booksGrid.style.display = 'grid';
    
    books.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
}

function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';

    const cover = document.createElement('div');
    cover.className = 'book-cover';
    cover.style.backgroundImage = `url(${book.image})`;

    const info = document.createElement('div');
    info.className = 'book-info';
    info.innerHTML = `
        <h3>${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        <span class="book-genre">${book.genre}</span>
    `;

    card.appendChild(cover);
    card.appendChild(info);

    card.addEventListener('click', () => showBookModal(book));

    return card;
}


// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const genreFilter = document.getElementById('genreFilter').value;
        
        filterBooks(searchTerm, genreFilter);
    });
}

// Setup genre filter
function setupFilter() {
    const genreFilter = document.getElementById('genreFilter');
    
    genreFilter.addEventListener('change', function() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const genre = this.value;
        
        filterBooks(searchTerm, genre);
    });
}

// Filter books by search and genre
function filterBooks(searchTerm, genre) {
    let filtered = booksData.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) ||
                            book.author.toLowerCase().includes(searchTerm);
        const matchesGenre = genre === 'all' || book.genre === genre;
        
        return matchesSearch && matchesGenre;
    });
    
    displayBooks(filtered);
}

// Show book modal
function showBookModal(book) {
    const modal = document.getElementById('bookModal');
    
    document.getElementById('modalTitle').textContent = book.title;
    document.getElementById('modalAuthor').textContent = `by ${book.author}`;
    document.getElementById('modalGenre').textContent = book.genre;
    document.getElementById('modalSynopsis').textContent = book.synopsis;
    document.getElementById('modalCover').style.backgroundImage = `url(${book.image})`;
    
    // Show series information if available
    const seriesSection = document.getElementById('seriesSection');
    const seriesList = document.getElementById('modalSeries');
    
    if (book.series && book.series.length > 0) {
        seriesSection.style.display = 'block';
        seriesList.innerHTML = book.series.map(s => `<li>${s}</li>`).join('');
    } else {
        seriesSection.style.display = 'none';
    }
    
    // Display ratings table
    const ratingsTable = document.getElementById('modalRatings').querySelector('tbody');
    ratingsTable.innerHTML = book.ratings.map(rating => `
        <tr>
            <td>${rating.source}</td>
            <td>${rating.rating}</td>
            <td>${rating.reviews}</td>
        </tr>
    `).join('');
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Setup modal close functionality
function setupModal() {
    const modal = document.getElementById('bookModal');
    const closeBtn = document.getElementById('modalClose');
    const overlay = document.getElementById('modalOverlay');
    
    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
}