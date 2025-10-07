const apiKey = 'db7c116a08034055b5850ec7b178fb50';

document.getElementById('search').addEventListener('click', function() {
    const query = 'Type 1 Diabetes';
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - 30);  // Set search to 30 days ago
    const formattedDate = fromDate.toISOString().split('T')[0];  // Format as YYYY-MM-DD
    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&from=${formattedDate}&language=en&sortBy=publishedAt&pageSize=10&apiKey=${apiKey}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            if (data.articles && Array.isArray(data.articles) && data.articles.length > 0) {
                // Filter results where the title or description includes the word "Diabetes"
                const filteredArticles = data.articles.filter(article => {
                    return article.title.includes('Diabetes') || (article.description && article.description.includes('Diabetes'));
                });

                if (filteredArticles.length > 0) {
                    displayResults({ articles: filteredArticles });
                } else {
                    document.getElementById('results').innerHTML = '<p>No diabetes-related articles found.</p>';
                }
            } else {
                document.getElementById('results').innerHTML = '<p>No articles found.</p>';
            }
        })
        .catch(error => {
            console.error('Error fetching news:', error);
            document.getElementById('results').innerHTML = 'Error fetching news.';
        });
});

// Function to display the top filtered articles
function displayResults(data) {
    const articles = data.articles;
    let resultsHTML = '<h4>Top Recent Articles About Type 1 Diabetes</h4>';
    if (articles.length === 0) {
        resultsHTML += '<p>No articles found.</p>';
    } else {
        articles.forEach((article, index) => {
            resultsHTML += `
                <div>
                    <h5>${index + 1}. <a href="${article.url}" target="_blank">${article.title}</a></h5>
                    <p>${article.description || 'No description available'}</p>
                    <p><em>Published on: ${new Date(article.publishedAt).toLocaleDateString()}</em></p>
                </div>
            `;
        });
    }
    document.getElementById('results').innerHTML = resultsHTML;
}
