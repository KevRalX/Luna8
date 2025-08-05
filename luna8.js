document.addEventListener('DOMContentLoaded', function() {
    // Default city
    fetchWeather('New York');
    
    // Search button event
    document.getElementById('search-btn').addEventListener('click', function() {
        const location = document.getElementById('location-input').value;
        if (location) {
            fetchWeather(location);
        }
    });
    
    // Enter key event
    document.getElementById('location-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const location = document.getElementById('location-input').value;
            if (location) {
                fetchWeather(location);
            }
        }
    });
});

function fetchWeather(city) {
    // In a real app, you would use a weather API here
    // For demo purposes, we'll use mock data
    
    const mockData = {
        city: city,
        date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        temp: Math.floor(Math.random() * 15) + 20, // Random temp between 20-35
        description: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 30) + 50, // 50-80%
        wind: Math.floor(Math.random() * 10) + 5, // 5-15 km/h
        pressure: Math.floor(Math.random() * 20) + 1000 // 1000-1020 hPa
    };
    
    updateUI(mockData);
}

function updateUI(data) {
    document.getElementById('city').textContent = data.city;
    document.getElementById('date').textContent = data.date;
    document.getElementById('temp').textContent = data.temp;
    document.getElementById('weather-desc').textContent = data.description;
    document.getElementById('humidity').textContent = data.humidity;
    document.getElementById('wind').textContent = data.wind;
    document.getElementById('pressure').textContent = data.pressure;
    
    // Update weather icon based on description
    const weatherIcon = document.getElementById('weather-icon');
    const description = data.description.toLowerCase();
    
    if (description.includes('sunny')) {
        weatherIcon.className = 'fas fa-sun neon-icon';
    } else if (description.includes('cloudy')) {
        weatherIcon.className = 'fas fa-cloud neon-icon';
    } else if (description.includes('rain')) {
        weatherIcon.className = 'fas fa-cloud-rain neon-icon';
    } else if (description.includes('partly')) {
        weatherIcon.className = 'fas fa-cloud-sun neon-icon';
    } else {
        weatherIcon.className = 'fas fa-smog neon-icon';
    }
    
    // Update forecast cards (mock)
    const forecastCards = document.querySelectorAll('.forecast-card');
    forecastCards.forEach((card, index) => {
        const days = ['Tue', 'Wed', 'Thu', 'Fri'];
        const temps = [data.temp - 2, data.temp + 1, data.temp + 3, data.temp];
        const icons = ['fa-cloud-sun', 'fa-cloud-rain', 'fa-sun', 'fa-cloud'];
        
        card.querySelector('p:first-child').textContent = days[index];
        card.querySelector('i').className = `fas ${icons[index]} neon-icon-secondary`;
        card.querySelector('p:last-child').textContent = `${temps[index]}°`;
    });
}