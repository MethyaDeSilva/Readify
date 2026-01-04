// Reading Progress Tracker JavaScript

document.addEventListener('DOMContentLoaded', function() {
    setupProgressForm();
    displaySavedBooks();
});

// Setup progress tracking form
function setupProgressForm() {
    const form = document.getElementById('progressForm');
    const resultsSection = document.getElementById('resultsSection');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const bookTitle = document.getElementById('bookTitle').value.trim();
        const totalPages = parseInt(document.getElementById('totalPages').value);
        const pagesRead = parseInt(document.getElementById('pagesRead').value);
        const dailySpeed = parseInt(document.getElementById('dailySpeed').value);
        
        // Validation
        if (pagesRead > totalPages) {
            alert('Pages read cannot be more than total pages');
            return;
        }
        
        // Calculate progress
        const percentComplete = Math.round((pagesRead / totalPages) * 100);
        const pagesRemaining = totalPages - pagesRead;
        const daysRemaining = Math.ceil(pagesRemaining / dailySpeed);
        
        // Calculate finish date
        const finishDate = new Date();
        finishDate.setDate(finishDate.getDate() + daysRemaining);
        
        // Display results
        displayResults(percentComplete, pagesRemaining, daysRemaining, finishDate);
        
        // Show results section
        resultsSection.classList.add('show');
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Setup save button
        setupSaveButton(bookTitle, totalPages, pagesRead, dailySpeed, percentComplete, finishDate);
    });
}

// Display calculation results
function displayResults(percentComplete, pagesRemaining, daysRemaining, finishDate) {
    document.getElementById('percentComplete').textContent = `${percentComplete}%`;
    document.getElementById('pagesRemaining').textContent = pagesRemaining;
    document.getElementById('daysRemaining').textContent = daysRemaining;
    
    const progressFill = document.getElementById('progressFill');
    setTimeout(() => {
        progressFill.style.width = `${percentComplete}%`;
    }, 100);
    
    document.getElementById('progressText').textContent = 
        `You've read ${percentComplete}% of your book!`;
    
    document.getElementById('finishDate').textContent = formatDate(finishDate);
}

// Setup save progress button
function setupSaveButton(bookTitle, totalPages, pagesRead, dailySpeed, percentComplete, finishDate) {
    const saveBtn = document.getElementById('saveProgress');
    const saveMessage = document.getElementById('saveMessage');
    
    saveBtn.onclick = function() {
        const progressData = {
            id: generateUniqueId(),
            title: bookTitle,
            totalPages: totalPages,
            pagesRead: pagesRead,
            dailySpeed: dailySpeed,
            percentComplete: percentComplete,
            finishDate: finishDate,
            savedDate: new Date()
        };
        
        // Get existing progress or initialize array
        let savedProgress = getFromLocalStorage('reading_progress') || [];
        
        // Check if book already exists and update it
        const existingIndex = savedProgress.findIndex(b => b.title.toLowerCase() === bookTitle.toLowerCase());
        if (existingIndex !== -1) {
            savedProgress[existingIndex] = progressData;
            saveMessage.textContent = 'Progress updated successfully!';
        } else {
            savedProgress.push(progressData);
            saveMessage.textContent = 'Progress saved successfully!';
        }
        
        saveToLocalStorage('reading_progress', savedProgress);
        
        setTimeout(() => {
            saveMessage.textContent = '';
        }, 3000);
        
        displaySavedBooks();
    };
}

// Display saved books
function displaySavedBooks() {
    const savedProgress = getFromLocalStorage('reading_progress') || [];
    const savedBooksList = document.getElementById('savedBooksList');
    const noBooksMessage = document.getElementById('noBooksMessage');
    
    if (savedProgress.length === 0) {
        savedBooksList.innerHTML = '';
        noBooksMessage.style.display = 'block';
        return;
    }
    
    noBooksMessage.style.display = 'none';
    savedBooksList.innerHTML = savedProgress.map(book => `
        <div class="saved-book-item">
            <div class="saved-book-info">
                <h3>${book.title}</h3>
                <p><strong>${book.pagesRead}</strong> of <strong>${book.totalPages}</strong> pages read</p>
                <p class="saved-book-progress">${book.percentComplete}% Complete</p>
                <p><small>Estimated finish: ${formatDate(book.finishDate)}</small></p>
            </div>
            <button class="delete-btn" onclick="deleteSavedBook('${book.id}')">Delete</button>
        </div>
    `).join('');
}

// Delete saved book
function deleteSavedBook(bookId) {
    if (confirm('Are you sure you want to delete this progress?')) {
        let savedProgress = getFromLocalStorage('reading_progress') || [];
        savedProgress = savedProgress.filter(book => book.id !== bookId);
        saveToLocalStorage('reading_progress', savedProgress);
        displaySavedBooks();
    }
}