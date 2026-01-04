// Random Book Recommender JavaScript

let currentRecommendation = null;

document.addEventListener('DOMContentLoaded', function() {
    setupRecommendForm();
    setupPickAgainButton();
    setupSaveToListButton();
    displayReadingList();
});

// Setup recommendation form
function setupRecommendForm() {
    const form = document.getElementById('recommendForm');
    const thinkingAnimation = document.getElementById('thinkingAnimation');
    const bookRecommendation = document.getElementById('bookRecommendation');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const genre = document.getElementById('genreSelect').value;
        const length = document.getElementById('lengthSelect').value;
        
        // Show thinking animation
        thinkingAnimation.classList.add('show');
        bookRecommendation.classList.remove('show');
        
        // Simulate thinking time
        setTimeout(() => {
            const book = getRandomBook(genre, length);
            displayRecommendation(book);
            
            thinkingAnimation.classList.remove('show');
            bookRecommendation.classList.add('show');
        }, 1500);
    });
}

// Get random book based on preferences
function getRandomBook(genre, length) {
    const filtered = booksData.filter(book => 
        book.genre === genre && book.length === length
    );
    
    if (filtered.length === 0) {
        // If no exact match, just filter by genre
        const genreBooks = booksData.filter(book => book.genre === genre);
        return genreBooks[Math.floor(Math.random() * genreBooks.length)];
    }
    
    return filtered[Math.floor(Math.random() * filtered.length)];
}

// Display book recommendation
function displayRecommendation(book) {
    currentRecommendation = book;
    
    document.getElementById('recommendedTitle').textContent = book.title;
    document.getElementById('recommendedAuthor').textContent = `by ${book.author}`;
    document.getElementById('recommendedGenre').textContent = book.genre;
    document.getElementById('recommendedPages').textContent = `${book.pages} pages`;
    document.getElementById('recommendedSynopsis').textContent = book.synopsis;
    
    // Set cover image - THIS IS THE FIX!
    const cover = document.getElementById('recommendedCover');
    if (book.image) {
        cover.innerHTML = `<img src="${book.image}" alt="${book.title} cover" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">`;
    } else {
        cover.innerHTML = '📖';
    }
    
    document.getElementById('saveListMessage').textContent = '';
}

// Setup "Pick Again" button
function setupPickAgainButton() {
    const pickAgainBtn = document.getElementById('pickAgain');
    const thinkingAnimation = document.getElementById('thinkingAnimation');
    const bookRecommendation = document.getElementById('bookRecommendation');
    
    pickAgainBtn.addEventListener('click', function() {
        const genre = document.getElementById('genreSelect').value;
        const length = document.getElementById('lengthSelect').value;
        
        if (!genre || !length) {
            alert('Please select genre and length first');
            return;
        }
        
        // Show thinking animation
        bookRecommendation.classList.remove('show');
        thinkingAnimation.classList.add('show');
        
        setTimeout(() => {
            const book = getRandomBook(genre, length);
            displayRecommendation(book);
            
            thinkingAnimation.classList.remove('show');
            bookRecommendation.classList.add('show');
        }, 1000);
    });
}

// Setup "Save to List" button
function setupSaveToListButton() {
    const saveBtn = document.getElementById('saveToList');
    const message = document.getElementById('saveListMessage');
    
    saveBtn.addEventListener('click', function() {
        if (!currentRecommendation) {
            message.textContent = 'No book to save';
            message.style.color = '#e74c3c';
            return;
        }
        
        let readingList = getFromLocalStorage('reading_list') || [];
        
        // Check if book already in list
        const exists = readingList.some(book => book.id === currentRecommendation.id);
        
        if (exists) {
            message.textContent = 'This book is already in your reading list!';
            message.style.color = '#f39c12';
        } else {
            readingList.push({
                ...currentRecommendation,
                addedDate: new Date()
            });
            saveToLocalStorage('reading_list', readingList);
            message.textContent = 'Added to your reading list!';
            message.style.color = '#27ae60';
            displayReadingList();
        }
        
        setTimeout(() => {
            message.textContent = '';
        }, 3000);
    });
}

// Display reading list - WITH IMAGES!
function displayReadingList() {
    const readingList = getFromLocalStorage('reading_list') || [];
    const readingListContainer = document.getElementById('readingList');
    const emptyMessage = document.getElementById('emptyListMessage');
    
    if (readingList.length === 0) {
        readingListContainer.innerHTML = '';
        emptyMessage.style.display = 'block';
        return;
    }
    
    emptyMessage.style.display = 'none';
    readingListContainer.innerHTML = readingList.map(book => {
        // Use image if available, otherwise emoji - THIS IS THE FIX!
        const coverContent = book.image 
            ? `<img src="${book.image}" alt="${book.title} cover" style="width: 100%; height: 100%; object-fit: cover;">` 
            : '📖';
            
        return `
            <div class="reading-list-item">
                <div class="reading-list-cover">${coverContent}</div>
                <div class="reading-list-info">
                    <h4>${book.title}</h4>
                    <p class="reading-list-author">${book.author}</p>
                    <button class="delete-btn" onclick="removeFromList(${book.id})">Remove</button>
                </div>
            </div>
        `;
    }).join('');
}

// Remove book from reading list
function removeFromList(bookId) {
    let readingList = getFromLocalStorage('reading_list') || [];
    readingList = readingList.filter(book => book.id !== bookId);
    saveToLocalStorage('reading_list', readingList);
    displayReadingList();
}