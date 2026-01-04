// Reading Flow Page JavaScript

// Ambient sounds (using oscillators for demonstration)
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
let activeSounds = {};

document.addEventListener('DOMContentLoaded', function() {
    setupSoundButtons();
    setupVolumeControl();
    setupCompletedBooks();
});

// Setup sound buttons
function setupSoundButtons() {
    const soundButtons = document.querySelectorAll('.sound-btn');
    
    soundButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const soundType = this.getAttribute('data-sound');
            toggleSound(soundType, this);
        });
    });
}

// Toggle sound on/off
function toggleSound(soundType, button) {
    if (activeSounds[soundType]) {
        stopSound(soundType);
        button.classList.remove('active');
        button.querySelector('.sound-status').textContent = '';
    } else {
        // Stop other sounds first (only one at a time)
        Object.keys(activeSounds).forEach(sound => {
            stopSound(sound);
            document.querySelector(`[data-sound="${sound}"]`).classList.remove('active');
            document.querySelector(`[data-sound="${sound}"] .sound-status`).textContent = '';
        });
        
        playSound(soundType);
        button.classList.add('active');
        button.querySelector('.sound-status').textContent = 'Playing';
    }
}

// Play ambient sound
function playSound(soundType) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Different sound characteristics
    const soundConfigs = {
        rain: { type: 'white', freq: 200, gain: 0.1 },
        fireplace: { type: 'brown', freq: 100, gain: 0.15 },
        ocean: { type: 'sine', freq: 0.5, gain: 0.2 },
        forest: { type: 'triangle', freq: 300, gain: 0.1 },
        cafe: { type: 'pink', freq: 250, gain: 0.12 }
    };
    
    const config = soundConfigs[soundType] || soundConfigs.rain;
    
    if (config.type === 'white' || config.type === 'brown' || config.type === 'pink') {
        // Create noise
        const bufferSize = 2 * audioContext.sampleRate;
        const noiseBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const whiteNoise = audioContext.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;
        
        whiteNoise.connect(gainNode);
        gainNode.gain.value = config.gain * (document.getElementById('volumeSlider').value / 100);
        
        whiteNoise.start();
        activeSounds[soundType] = { source: whiteNoise, gain: gainNode };
    } else {
        oscillator.type = config.type;
        oscillator.frequency.setValueAtTime(config.freq, audioContext.currentTime);
        gainNode.gain.value = config.gain * (document.getElementById('volumeSlider').value / 100);
        
        oscillator.start();
        activeSounds[soundType] = { source: oscillator, gain: gainNode };
    }
}

// Stop sound
function stopSound(soundType) {
    if (activeSounds[soundType]) {
        activeSounds[soundType].source.stop();
        delete activeSounds[soundType];
    }
}

// Setup volume control
function setupVolumeControl() {
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeValue = document.getElementById('volumeValue');
    
    volumeSlider.addEventListener('input', function() {
        const volume = this.value;
        volumeValue.textContent = `${volume}%`;
        
        // Update volume of active sounds
        Object.keys(activeSounds).forEach(soundType => {
            const sound = activeSounds[soundType];
            sound.gain.gain.setValueAtTime(
                (volume / 100) * 0.15,
                audioContext.currentTime
            );
        });
    });
}

// Setup completed books functionality
function setupCompletedBooks() {
    const addBtn = document.getElementById('addCompletedBook');
    const modal = document.getElementById('addBookModal');
    const closeBtn = document.getElementById('closeAddModal');
    const form = document.getElementById('addBookForm');
    
    addBtn.addEventListener('click', () => {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        // Set today's date as default
        document.getElementById('completedDate').valueAsDate = new Date();
    });
    
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        form.reset();
    });
    
    modal.querySelector('.modal-overlay').addEventListener('click', () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        form.reset();
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const bookData = {
            id: generateUniqueId(),
            title: document.getElementById('completedTitle').value.trim(),
            author: document.getElementById('completedAuthor').value.trim(),
            dateCompleted: document.getElementById('completedDate').value
        };
        
        let completedBooks = getFromLocalStorage('completed_books') || [];
        completedBooks.push(bookData);
        saveToLocalStorage('completed_books', completedBooks);
        
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        form.reset();
        
        displayCompletedBooks();
    });
    
    displayCompletedBooks();
}

// Display completed books
function displayCompletedBooks() {
    const completedBooks = getFromLocalStorage('completed_books') || [];
    const listContainer = document.getElementById('completedBooksList');
    const noBooks = document.getElementById('noCompletedBooks');
    
    if (completedBooks.length === 0) {
        listContainer.innerHTML = '';
        noBooks.style.display = 'block';
        return;
    }
    
    noBooks.style.display = 'none';
    
    // Sort by date (most recent first)
    completedBooks.sort((a, b) => new Date(b.dateCompleted) - new Date(a.dateCompleted));
    
    listContainer.innerHTML = completedBooks.map(book => `
        <div class="completed-book-item">
            <div class="completed-book-info">
                <h4>${book.title}</h4>
                <p class="completed-book-author">by ${book.author}</p>
                <p class="completed-book-date">Completed: ${formatDate(book.dateCompleted)}</p>
            </div>
            <button class="delete-btn" onclick="deleteCompletedBook('${book.id}')">Remove</button>
        </div>
    `).join('');
}

// Delete completed book
function deleteCompletedBook(bookId) {
    if (confirm('Remove this book from your completed list?')) {
        let completedBooks = getFromLocalStorage('completed_books') || [];
        completedBooks = completedBooks.filter(book => book.id !== bookId);
        saveToLocalStorage('completed_books', completedBooks);
        displayCompletedBooks();
    }
}