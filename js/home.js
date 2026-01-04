// Home Page JavaScript

// Book quotes data
const quotes = [
    {
        text: "A reader lives a thousand lives before he dies. The man who never reads lives only one.",
        author: "George R.R. Martin"
    },
    {
        text: "Until I feared I would lose it, I never loved to read. One does not love breathing.",
        author: "Harper Lee"
    },
    {
        text: "There is no friend as loyal as a book.",
        author: "Ernest Hemingway"
    },
    {
        text: "Books are a uniquely portable magic.",
        author: "Stephen King"
    },
    {
        text: "The only thing that you absolutely have to know is the location of the library.",
        author: "Albert Einstein"
    }
];

// Authors data with daily rotation
const authors = [
    {
        name: "Celeste Ng",
        bio: "American author and novelist known for exploring themes of family dynamics, identity, and cultural heritage. Her debut novel 'Everything I Never Told You' became a New York Times bestseller.",
        book: "Little Fires Everywhere",
        image: "images/authors/celeste-ng.jpg"
    },

    {
        name: "Colson Whitehead",
        bio: "Two-time Pulitzer Prize winner celebrated for his innovative approach to historical fiction. His work examines race, identity, and American history through compelling narratives.",
        book: "The Underground Railroad",
        image: "images/authors/colson-whitehead.jpg"
    },
    {
        name: "Madeline Miller",
        bio: "Classicist and author who breathes new life into Greek mythology. Her novels reimagine ancient tales with psychological depth and contemporary sensibility.",
        book: "Circe",
        image: "images/authors/madeline-miller.jpg"
    },
    {
        name: "Brandon Sanderson",
        bio: "Master of epic fantasy known for intricate magic systems and expansive world-building. His Cosmere universe connects multiple series in a vast, interconnected story.",
        book: "The Way of Kings",
        image: "images/authors/brandon-sanderson.jpg"
    },
    {
        name: "N.K. Jemisin",
        bio: "Three-time consecutive Hugo Award winner for Best Novel. Her work challenges genre conventions while exploring themes of oppression, power, and societal change.",
        book: "The Fifth Season",
        image: "images/authors/nk-jemisin.jpg"
    },
    {
        name: "Ann Patchett",
        bio: "Award-winning novelist and co-owner of Parnassus Books. Her elegant prose explores human connection, family bonds, and the unexpected ways lives intersect.",
        book: "Bel Canto",
        image: "images/authors/ann-patchett.jpg"
    },
    {
        name: "Fredrik Backman",
        bio: "Swedish author whose heartwarming stories blend humor with profound insights about humanity. His characters are flawed, lovable, and unforgettably real.",
        book: "A Man Called Ove",
        image: "images/authors/fredrik-backman.jpg"
    }
];

function displayAuthorOfDay() {
    const today = new Date();

    const dayOfYear = Math.floor(
        (today - new Date(today.getFullYear(), 0, 0)) /
        1000 / 60 / 60 / 24
    );

    const authorIndex = dayOfYear % authors.length;
    const author = authors[authorIndex];

    document.getElementById('authorName').textContent = author.name;
    document.getElementById('authorBio').textContent = author.bio;
    document.getElementById('authorBook').textContent = author.book;

    document.querySelector('.author-image').style.backgroundImage =
        `url(${author.image})`;
}

let currentQuoteIndex = 0;
let quoteInterval;

// Initialize home page
document.addEventListener('DOMContentLoaded', function() {
    displayQuote();
    createQuoteIndicators();
    startQuoteRotation();
    displayAuthorOfDay();
    setupNewsletterForm();
    setupQuoteControls();
});

// Display current quote
function displayQuote() {
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    
    quoteText.style.animation = 'none';
    quoteAuthor.style.animation = 'none';
    
    setTimeout(() => {
        quoteText.textContent = `"${quotes[currentQuoteIndex].text}"`;
        quoteAuthor.textContent = `— ${quotes[currentQuoteIndex].author}`;
        quoteText.style.animation = 'fadeIn 0.8s ease';
        quoteAuthor.style.animation = 'fadeIn 0.8s ease 0.2s backwards';
        updateQuoteIndicators();
    }, 10);
}

// Create quote indicators
function createQuoteIndicators() {
    const indicatorsContainer = document.getElementById('quoteIndicators');
    quotes.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.className = 'quote-indicator';
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => {
            currentQuoteIndex = index;
            displayQuote();
            resetQuoteRotation();
        });
        indicatorsContainer.appendChild(indicator);
    });
}

// Update quote indicators
function updateQuoteIndicators() {
    const indicators = document.querySelectorAll('.quote-indicator');
    indicators.forEach((indicator, index) => {
        if (index === currentQuoteIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Start automatic quote rotation
function startQuoteRotation() {
    quoteInterval = setInterval(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        displayQuote();
    }, 5000);
}

// Reset quote rotation
function resetQuoteRotation() {
    clearInterval(quoteInterval);
    startQuoteRotation();
}

// Setup quote navigation controls
function setupQuoteControls() {
    const prevBtn = document.getElementById('prevQuote');
    const nextBtn = document.getElementById('nextQuote');
    
    prevBtn.addEventListener('click', () => {
        currentQuoteIndex = (currentQuoteIndex - 1 + quotes.length) % quotes.length;
        displayQuote();
        resetQuoteRotation();
    });
    
    nextBtn.addEventListener('click', () => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        displayQuote();
        resetQuoteRotation();
    });
}

// Setup newsletter form
function setupNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const message = document.getElementById('newsletterMessage');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        if (!validateEmail(email)) {
            message.textContent = 'Please enter a valid email address';
            message.style.color = '#e74c3c';
            return;
        }
        
        // Get existing subscribers or initialize array
        let subscribers = getFromLocalStorage('newsletter_subscribers') || [];
        
        // Check if email already exists
        if (subscribers.includes(email)) {
            message.textContent = 'You are already subscribed!';
            message.style.color = '#f39c12';
        } else {
            subscribers.push(email);
            saveToLocalStorage('newsletter_subscribers', subscribers);
            message.textContent = 'Thank you for subscribing!';
            message.style.color = '#27ae60';
            emailInput.value = '';
        }
        
        setTimeout(() => {
            message.textContent = '';
        }, 3000);
    });
}