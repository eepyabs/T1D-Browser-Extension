chrome.alarms.create("diabetesUpdates", { delayInMinutes: 60, periodInMinutes: 60 });

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === "diabetesUpdates") {
        fetchUpdates();
    }
});

function fetchUpdates() {
    const url = 'https://www.bing.com/search?q=Type+1+Diabetes+updates&count=10';
    fetch(url)
        .then(response => response.text())
        .then(data => {
            console.log('Fetched updates:', data);
        })
        .catch(err => console.error('Error:', err));
}

