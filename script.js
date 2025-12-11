document.addEventListener('DOMContentLoaded', function () {
    const quoteInput = document.getElementById('quote-input');
    const authorInput = document.getElementById('author-input');
    const addBtn = document.getElementById('add-btn');
    const quotesList = document.getElementById('quotes-list');

    // Load quotes when page loads
    function loadQuotes() {
        quotesList.innerHTML = '';
        const keys = Object.keys(localStorage).sort(); // alphabetical order

        if (keys.length === 0) {
            quotesList.innerHTML = '<p style="text-align:center;color:#999;">No quotes yet. Add one above!</p>';
            return;
        }

        keys.forEach(key => {
            const quoteObj = JSON.parse(localStorage.getItem(key));
            displayQuote(quoteObj, key);
        });
    }

    // Display a single quote
    function displayQuote(quoteObj, key) {
        const div = document.createElement('div');
        div.className = 'quote-item';

        div.innerHTML = `
            <button class="remove-btn" data-key="${key}">×</button>
            <div class="quote-text">"${quoteObj.quote}"</div>
            <div class="quote-author">— ${quoteObj.author || 'Anonymous'}</div>
        `;

        // Remove quote
        div.querySelector('.remove-btn').addEventListener('click', function () {
            localStorage.removeItem(key);
            loadQuotes();
        });

        quotesList.appendChild(div);
    }

    // Add new quote
    addBtn.addEventListener('click', function () {
        const quote = quoteInput.value.trim();
        const author = authorInput.value.trim();

        if (!quote) {
            alert('Please enter a quote!');
            return;
        }

        const quoteObj = {
            quote: quote,
            author: author || 'Anonymous'
        };

        // Use timestamp as unique key
        const key = Date.now().toString();
        localStorage.setItem(key, JSON.stringify(quoteObj));

        quoteInput.value = '';
        authorInput.value = '';

        loadQuotes();
    });

    // Allow pressing Enter to add
    quoteInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') addBtn.click();
    });

    // Initial load
    loadQuotes();
});