// content.js

// Function to extract the latest update title
function getLatestUpdateTitle() {
    const latestUpdateElement = document.querySelector('article.card h5.card__title');
    if (latestUpdateElement) {
        return latestUpdateElement.innerText.trim();
    } else {
        return 'No updates found.';
    }
}

// Listen for messages from the background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'fetchLatestUpdate') {
        const latestUpdateTitle = getLatestUpdateTitle();
        sendResponse({ latestUpdate: latestUpdateTitle });
    }
});
